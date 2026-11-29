const Input = {
 held: new Set(), pressed: new Set(),
 bindings: [
  {left:'KeyA',right:'KeyD',jump:'KeyW',crouch:'KeyS',light:'KeyF',heavy:'KeyG',special:'KeyH',guard:'KeyR'},
  {left:'ArrowLeft',right:'ArrowRight',jump:'ArrowUp',crouch:'ArrowDown',light:'Comma',heavy:'Period',special:'Slash',guard:'ShiftRight'}
 ],
 read(index) { const b=this.bindings[index], result={}; for(const action in b) result[action]=(action==='jump'||['light','heavy','special'].includes(action)?this.pressed:this.held).has(b[action]); return result; },
 clear(){this.pressed.clear();},
 reset(){this.held.clear();this.pressed.clear();}
};
addEventListener('keydown',e=>{if(Object.values(Input.bindings[0]).includes(e.code)||Object.values(Input.bindings[1]).includes(e.code)||['Space','Escape','Enter'].includes(e.code))e.preventDefault(); if(!Input.held.has(e.code))Input.pressed.add(e.code);Input.held.add(e.code);if(e.code==='Escape'&&!e.repeat)Game.togglePause();if(e.code==='Enter'&&!e.repeat)Game.start('duel');AudioFX.unlock();});
addEventListener('keyup',e=>Input.held.delete(e.code));
addEventListener('blur',()=>{Input.reset();if(typeof Game!=='undefined'&&Game.screen==='fight')Game.paused=true;});
