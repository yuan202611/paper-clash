const Game = {
 screen:'title',mode:'attract',fighters:[],phase:'intro',phaseTime:2.2,round:1,timer:60,elapsed:0,hitstop:0,shake:0,paused:false,winner:null,callout:null,
 start(mode='duel'){this.screen='fight';this.mode=mode;this.round=1;this.fighters=[new Fighter(0,355),new Fighter(1,925)];this.paused=false;this.elapsed=0;Combat.events=[];AI.seed=1637;AI.clocks=[0,0];this.newRound();Input.reset();AudioFX.unlock();UI.buttons();},
 newRound(){const wins=this.fighters.map(f=>f.wins);this.fighters=[new Fighter(0,355),new Fighter(1,925)];this.fighters.forEach((f,i)=>f.wins=wins[i]||0);this.timer=60;this.phase='intro';this.phaseTime=2.1;this.winner=null;this.callout=null;Combat.projectiles=[];Particles.list=[];Particles.rings=[];this.hitstop=0;},
 title(){this.start('attract');this.screen='title';UI.buttons();},
 togglePause(){if(this.screen==='fight'&&this.phase!=='matchEnd'){this.paused=!this.paused;Input.reset();UI.buttons();}},
 endRound(){Combat.projectiles=[];const [a,b]=this.fighters;this.winner=a.hp===b.hp?null:a.hp>b.hp?0:1;if(this.winner!==null)this.fighters[this.winner].wins++;this.phase=this.fighters.some(f=>f.wins===2)?'matchEnd':'roundEnd';this.phaseTime=3;AudioFX.play('round');UI.buttons();},
 update(dt,override){if(this.paused||this.screen==='moves')return;this.elapsed+=dt;
  if(this.hitstop>0){this.hitstop-=dt;return;}
  Particles.update(dt);this.shake=Math.max(0,this.shake-dt*35);if(this.callout)this.callout.life-=dt;
  if(this.phase==='intro'){this.phaseTime-=dt;if(this.phaseTime<=0)this.phase='active';return;}
  if(this.phase==='roundEnd'||this.phase==='matchEnd'){this.phaseTime-=dt;if(this.phaseTime<=0){if(this.phase==='matchEnd'){if(this.mode==='attract')this.title();}else{this.round++;this.newRound();}}return;}
  this.timer=Math.max(0,this.timer-dt);const [a,b]=this.fighters;
  const keys=override||[this.mode==='attract'?AI.decide(a,b,dt):Input.read(0),this.mode==='duel'?Input.read(1):AI.decide(b,a,dt)];
  a.update(dt,keys[0],b);b.update(dt,keys[1],a);Combat.update(dt);if(a.hp<=0||b.hp<=0||this.timer<=0)this.endRound();
 },
 render(){const ctx=this.context;ctx.save();ctx.clearRect(0,0,1280,800);if(this.shake>0&&this.phase==='active')ctx.translate(Math.sin(this.elapsed*120)*this.shake,Math.cos(this.elapsed*99)*this.shake*.4);Stage.draw(ctx);
  if(this.screen==='moves')UI.moves(ctx);else{for(const f of this.fighters){const ended=this.phase==='matchEnd'||this.phase==='roundEnd';const displayX=ended&&this.winner!==null?(this.winner===f.index?(f.index===0?330:950):(f.index===0?430:850)):f.x;ctx.fillStyle='#52391d30';ctx.beginPath();ctx.ellipse(displayX,673,95,13,0,0,7);ctx.fill();drawFighter(ctx,f,this.elapsed,{x:displayX,ground:f.hp<=0?630:660,scale:1.08,victory:(this.phase==='matchEnd'||this.phase==='roundEnd')&&this.winner===f.index});}Combat.draw(ctx);Particles.draw(ctx);if(this.screen==='title')UI.title(ctx);else UI.fight(ctx);}ctx.restore();},
 // Rehearsal runs the same collision and round logic with recorded input cues.
 // It pauses only after a real projectile hit or a completed best-of-three match.
 rehearse(kind){this.start('duel');let frames=0,hit=false;while(frames++<36000){const a=this.fighters[0],b=this.fighters[1],gap=Math.abs(a.x-b.x);let ka={},kb={};
   if(this.phase==='active'){if(kind==='impact'){const hits=Combat.events.filter(e=>e.attacker===0&&e.type==='hit').length;if(hits<2){if(gap>210){ka.right=true;kb.left=true;}else ka.light=true;}else if(gap<335){kb.right=true;}else{ka.special=true;kb.heavy=true;}}
    else{if(gap>210)ka.right=true;else ka.heavy=true;if(a.energy>=35&&gap>230)ka.special=true;}}
   const before=Combat.events.length;this.update(1/120,[ka,kb]);if(kind==='impact'&&Combat.events.slice(before).some(e=>e.projectile&&e.type==='hit')){hit=true;break;}if(kind==='victory'&&this.phase==='matchEnd')break;
  }
  if(kind==='victory')for(let n=0;n<65;n++)this.update(1/120,[{},{}]);this.paused=false;this.captureFrozen=true;this.render();return {frames,hit,phase:this.phase,wins:this.fighters.map(f=>f.wins)};
 }
};
Game.context=document.querySelector('#fight-stage').getContext('2d');
document.querySelector('#duel-button').onclick=()=>{Game.captureFrozen=false;Game.start('duel');};
document.querySelector('#practice-button').onclick=()=>{Game.captureFrozen=false;Game.start('practice');};
document.querySelector('#moves-button').onclick=()=>{if(Game.screen==='moves')Game.screen=Game.previousScreen||'title';else{Game.previousScreen=Game.screen;Game.screen='moves';}Input.reset();UI.buttons();Game.render();};
document.querySelector('#pause-button').onclick=()=>Game.togglePause();
document.querySelector('#home-button').onclick=()=>{Game.captureFrozen=false;Game.title();};
document.querySelector('#sound-button').onclick=()=>{AudioFX.unlock();AudioFX.enabled=!AudioFX.enabled;UI.buttons();};
Game.title();const query=new URLSearchParams(location.search);if(query.get('page')==='moves')Game.screen='moves';if(query.get('replay'))Game.rehearse(query.get('replay'));if(query.get('page')==='versus')Game.captureFrozen=true;UI.buttons();
let previous=performance.now();function frame(now){const dt=Math.min((now-previous)/1000,.033);previous=now;if(!Game.captureFrozen){Game.update(dt);Input.clear();}Game.render();requestAnimationFrame(frame);}requestAnimationFrame(frame);
