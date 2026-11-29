const AI = {
 seed: 1637, clocks:[0,0],
 random(){this.seed=(Math.imul(1664525,this.seed)+1013904223)>>>0;return this.seed/4294967296;},
 decide(f,op,dt){const k={};this.clocks[f.index]-=dt;const gap=Math.abs(op.x-f.x);if(gap>(f.id==='spear'?225:115))k[op.x>f.x?'right':'left']=true;else if(gap<110&&f.id==='spear')k[op.x>f.x?'left':'right']=true;
  if(op.attack&&gap<op.attack.move.reach+35&&this.random()<.7)k.guard=true;
  if(this.clocks[f.index]<=0){this.clocks[f.index]=.18+this.random()*.48;const r=this.random();if(gap>250&&f.energy>=35&&r>.35)k.special=true;else if(gap<MOVE_TABLE[f.id].heavy.reach)k[r>.5?'heavy':'light']=true;if(r<.08)k.jump=true;}return k;
 }
};
