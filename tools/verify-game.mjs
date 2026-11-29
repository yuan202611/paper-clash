// Browser checks use actual keyboard and mouse events; simulation advances deterministically.
import assert from 'node:assert/strict';
const tabs=await (await fetch('http://127.0.0.1:9333/json/list')).json();
const ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);
await new Promise(r=>ws.addEventListener('open',r,{once:true}));
let serial=0;const pending=new Map(),errors=[];
ws.addEventListener('message',event=>{const r=JSON.parse(event.data);if(r.id){pending.get(r.id)?.(r);pending.delete(r.id);}else if(r.method==='Runtime.exceptionThrown')errors.push(r.params);});
const send=(method,params={})=>new Promise(resolve=>{const id=++serial;pending.set(id,resolve);ws.send(JSON.stringify({id,method,params}));});
const evaluate=async expression=>{const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.result?.exceptionDetails)throw Error(JSON.stringify(r.result.exceptionDetails));return r.result.result.value;};
const key=(code,down=true)=>send('Input.dispatchKeyEvent',{type:down?'keyDown':'keyUp',code,key:code});
const step=seconds=>evaluate('for(let n=0;n<'+Math.ceil(seconds*120)+';n++){Game.update(1/120);Input.clear();}Game.render();');
const click=async id=>{const p=await evaluate('(()=>{const r=document.getElementById('+JSON.stringify(id)+').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2};})()');await send('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',clickCount:1,...p});await send('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',clickCount:1,...p});};
const setup=()=>evaluate("Game.start('duel');Game.captureFrozen=true;Game.phase='active';Game.fighters[0].x=500;Game.fighters[1].x=620;Input.reset();");
await send('Runtime.enable');await send('Page.navigate',{url:'http://127.0.0.1:8080/'});
for(let n=0;n<100;n++){if(await evaluate("typeof Game!=='undefined'"))break;await new Promise(r=>setTimeout(r,30));}
await click('duel-button');assert.equal(await evaluate('Game.mode'),'duel');await evaluate('Game.captureFrozen=true');await step(2.2);assert.equal(await evaluate('Game.phase'),'active');
const checked=[];
for(const [index,codes] of [[0,['KeyF','KeyG','KeyH']],[1,['Comma','Period','Slash']]]){
 for(let n=0;n<3;n++){await setup();await key(codes[n]);await step(.01);assert.equal(await evaluate('Combat.events.length'),0,'startup must delay damage');await key(codes[n],false);await step(.65);const result=await evaluate('({hp:Game.fighters['+(1-index)+'].hp,event:Combat.events.at(-1),energy:Game.fighters['+index+'].energy})');assert.ok(result.hp<100,codes[n]+' must hit');assert.equal(result.event.attacker,index);if(n===2)assert.ok(result.energy<90);checked.push(codes[n]);}
}
for(const code of ['KeyA','KeyD','ArrowLeft','ArrowRight']){await setup();const index=code.startsWith('Arrow')?1:0;const before=await evaluate('Game.fighters['+index+'].x');await key(code);await step(.1);await key(code,false);assert.notEqual(await evaluate('Game.fighters['+index+'].x'),before);checked.push(code);}
for(const [i,jump,duck,guard] of [[0,'KeyW','KeyS','KeyR'],[1,'ArrowUp','ArrowDown','ShiftRight']]){await setup();await key(jump);await step(.1);await key(jump,false);assert.ok(await evaluate('Game.fighters['+i+'].y>0'));await step(1);await key(duck);await step(.1);assert.ok(await evaluate('Game.fighters['+i+'].crouch'));await key(duck,false);await key(guard);await step(.02);assert.ok(await evaluate('Game.fighters['+i+'].guard'));await key(guard,false);checked.push(jump,duck,guard);}
await setup();await key('ShiftRight');await step(.02);await key('KeyF');await step(.3);await key('KeyF',false);assert.equal(await evaluate('Combat.events.at(-1).type'),'block');assert.equal(await evaluate('Game.fighters[1].hp'),98);await key('ShiftRight',false);
await setup();await key('ArrowDown');await step(.02);await key('KeyH');await step(.8);assert.equal(await evaluate('Game.fighters[1].hp'),100);await key('KeyH',false);await key('ArrowDown',false);
await setup();await click('pause-button');const t=await evaluate('Game.timer');await step(.5);assert.equal(await evaluate('Game.timer'),t);await click('pause-button');assert.equal(await evaluate('Game.paused'),false);
await click('moves-button');assert.equal(await evaluate('Game.screen'),'moves');await click('moves-button');assert.equal(await evaluate('Game.screen'),'fight');
await click('practice-button');await evaluate('Game.captureFrozen=true');await step(6);assert.ok(await evaluate('Game.fighters[1].x<925'));assert.equal(await evaluate('Game.mode'),'practice');
await click('home-button');await evaluate('Game.captureFrozen=true');await step(12);assert.ok(await evaluate('Combat.events.length>0'),'attract mode fights');
// A complete best-of-three match via P1 movement and heavy-attack keyboard events.
await click('duel-button');await evaluate('Game.captureFrozen=true');let turns=0;
while((await evaluate('Game.phase'))!=='matchEnd'&&turns++<70){const state=await evaluate('({phase:Game.phase,gap:Math.abs(Game.fighters[0].x-Game.fighters[1].x)})');if(state.phase!=='active'){await step(2.2);continue;}if(state.gap>280){await key('KeyD');await step(.3);await key('KeyD',false);}else{await key('KeyG');await step(.01);await key('KeyG',false);await step(1.15);}}
const match=await evaluate('({phase:Game.phase,wins:Game.fighters.map(f=>f.wins),round:Game.round})');assert.equal(match.phase,'matchEnd');assert.deepEqual(match.wins,[2,0]);
await click('duel-button');assert.equal(await evaluate('Game.round'),1);assert.equal(await evaluate('Game.fighters[0].wins'),0);
// Timeout awards the round by actual damage dealt, never by a forged winner.
await setup();await key('KeyF');await step(.4);await key('KeyF',false);await evaluate('Game.fighters[0].x=150;Game.fighters[1].x=1100');await step(59.7);assert.equal(await evaluate('Game.winner'),0);
assert.equal(errors.length,0,'no browser runtime exceptions');
console.log(JSON.stringify({passed:true,keyboardBindings:checked,match,checks:['all six attacks and startup','movement/jump/crouch/guard','blocked chip damage','ducked projectile','mouse menus and pause','practice AI','attract AI','full keyboard match','rematch reset','60-second timeout','no browser exceptions']},null,2));ws.close();
