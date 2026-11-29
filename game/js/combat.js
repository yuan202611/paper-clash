const Combat = {
 projectiles: [], events: [],
 inRange(a,b,move){return Math.abs(a.x-b.x)<=move.reach&&Math.abs(a.y-b.y)<115&&(!b.crouch||a.attack.kind==='heavy');},
 projectile(f){this.projectiles.push({owner:f,x:f.x+f.face*80,y:660-f.y-f.height+178,dir:f.face,life:(MOVE_TABLE[f.id].special.reach-80)/670,color:f.color,move:MOVE_TABLE[f.id].special});},
 hit(a,b,move,projectile){
  if(b.hp<=0)return;const blocked=b.guard&&!b.attack&&b.stun<=0&&b.y===0;
  const damage=blocked?Math.ceil(move.damage*.12):move.damage;
  b.hp=Math.max(0,b.hp-damage);b.stun=blocked?.13:.27;b.x=Math.max(110,Math.min(1170,b.x+a.face*(blocked?12:25)));if(!blocked)b.attack=null;
  a.combo=a.comboTime>0?a.combo+1:1;a.comboTime=1.8;a.energy=Math.min(100,a.energy+5);
  Game.hitstop=blocked?.06:.08;Game.shake=blocked?3:9;
  const x=b.x-a.face*32,y=660-b.y-b.height+170;
  Particles.impact(x,y,blocked?'#eec962':a.color,blocked);AudioFX.play(blocked?'block':'hit');
  const event={type:blocked?'block':'hit',attacker:a.index,damage,projectile,x,y,at:Game.elapsed};this.events.push(event);if(this.events.length>100)this.events.shift();Game.callout={text:blocked?'GUARD':'PAPER BREAK',detail:blocked?'READ. HOLD. COUNTER.':damage+' DAMAGE'+(projectile?' / SPIRIT ART':' / CLEAN HIT'),life:1,color:a.color};
 },
 update(dt){
  for(const p of this.projectiles){if(!p.impacted)p.x+=p.dir*670*dt;p.life-=dt;const target=Game.fighters[1-p.owner.index];const centre=660-target.y-target.height+170;
   if(Math.abs(p.x-target.x)<55&&Math.abs(p.y-centre)<110&&!target.crouch&&p.life>0&&!p.impacted){this.hit(p.owner,target,p.move,true);p.impacted=true;p.life=.10;}
  }
  this.projectiles=this.projectiles.filter(p=>p.life>0&&p.x>-100&&p.x<1380);
  const [a,b]=Game.fighters;if(Math.abs(a.x-b.x)<85&&Math.abs(a.y-b.y)<100){const mid=(a.x+b.x)/2;const sign=a.x<b.x?1:-1;a.x=mid-sign*43;b.x=mid+sign*43;}
 },
 draw(ctx){for(const p of this.projectiles){ctx.save();ctx.translate(p.x,p.y);ctx.scale(p.dir,1);ctx.strokeStyle=p.color;ctx.fillStyle=p.color;ctx.lineWidth=15;ctx.beginPath();ctx.moveTo(-88,-62);ctx.quadraticCurveTo(68,0,-88,62);ctx.stroke();ctx.globalAlpha=.25;ctx.beginPath();ctx.moveTo(-155,-48);ctx.lineTo(15,0);ctx.lineTo(-155,48);ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle='#fff0b6';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-75,-58);ctx.quadraticCurveTo(52,0,-75,58);ctx.stroke();ctx.restore();}}
};
