class Fighter {
 constructor(index,x){Object.assign(this,ROSTER[index]);this.index=index;this.x=x;this.y=0;this.vy=0;this.face=index===0?1:-1;this.hp=100;this.energy=100;this.wins=0;this.attack=null;this.stun=0;this.cooldown=0;this.guard=false;this.crouch=false;this.walk=0;this.combo=0;this.comboTime=0;this.pose='idle';}
 update(dt,keys,opponent){
  this.face=opponent.x>=this.x?1:-1;this.cooldown=Math.max(0,this.cooldown-dt);this.stun=Math.max(0,this.stun-dt);this.comboTime=Math.max(0,this.comboTime-dt);if(!this.comboTime)this.combo=0;this.energy=Math.min(100,this.energy+dt*10);
  if(this.y>0||this.vy>0){this.vy-=1500*dt;this.y=Math.max(0,this.y+this.vy*dt);if(!this.y)this.vy=0;}
  if(this.attack){this.attack.time+=dt;const a=this.attack,m=a.move;if(!a.fired&&a.time>=m.startup){a.fired=true;if(a.kind==='special')Combat.projectile(this);}
   if(a.kind!=='special'&&!a.hit&&a.time>=m.startup&&a.time<m.startup+m.active){if(Combat.inRange(this,opponent,m)){a.hit=true;Combat.hit(this,opponent,m,false);}}
   if(a.time>=m.startup+m.active+m.recovery)this.attack=null;
  }
  this.walk=0;this.guard=false;this.crouch=false;
  if(this.hp<=0)return;
  if(this.stun>0){this.pose='hurt';return;}
  if(this.attack){this.pose='attack';return;}
  this.crouch=!!keys.crouch&&this.y===0;
  const horizontal=(keys.right?1:0)-(keys.left?1:0);
  this.guard=!!keys.guard||horizontal===-this.face;
  if(keys.jump&&this.y===0){this.vy=650;AudioFX.play('jump');}
  if(horizontal&&!this.crouch){this.walk=horizontal;this.x=Math.max(115,Math.min(1165,this.x+horizontal*this.speed*dt*(this.guard?.65:1)));}
  for(const kind of ['special','heavy','light'])if(keys[kind]&&!this.crouch){this.begin(kind);break;}
  this.pose=this.attack?'attack':this.crouch?'crouch':this.y>0?'jump':this.guard?'guard':this.walk?'walk':'idle';
 }
 begin(kind){const move=MOVE_TABLE[this.id][kind];if(this.attack||this.stun>0||this.hp<=0||this.energy<move.energy||(kind==='special'&&this.cooldown>0))return false;this.energy-=move.energy;this.attack={kind,move,time:0,hit:false,fired:false};if(kind==='special')this.cooldown=move.cooldown;AudioFX.play(kind);return true;}
}
function drawFighter(ctx,f,time,options={}){
 const scale=options.scale||1,ground=options.ground||660;ctx.save();ctx.translate(options.x??f.x,ground-f.y);ctx.scale(f.face*scale,scale);
 const dead=f.hp<=0,win=options.victory; if(dead){ctx.translate(20,-22);ctx.rotate(-1.35);}
 const squat=f.crouch?80:0, bob=Math.sin(time*2.8+f.index)*4;ctx.translate(0,bob);
 const h=f.height,neck=-h+73+squat,hip=-155+squat*.6;let lean=f.stun>0?-25:0;let stride=f.walk?Math.sin(time*11)*38:10;
 const a=f.attack;const strike=a?Math.sin(Math.min(1,a.time/a.move.startup)*Math.PI/2):0;const recover=a?Math.max(0,(a.time-a.move.startup-a.move.active)/a.move.recovery):0;const extension=strike*(1-recover);
 if(a)lean=extension*(a.kind==='heavy'?32:20);
 const shoulder=[lean,neck+55];
 function path(points,color='#171714'){ctx.fillStyle=color;ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();ctx.fill();}
 function limb(a,b,width){const ang=Math.atan2(b[1]-a[1],b[0]-a[0]),nx=Math.sin(ang)*width/2,ny=-Math.cos(ang)*width/2;path([[a[0]+nx,a[1]+ny],[b[0]+nx*.68,b[1]+ny*.68],[b[0]-nx*.68,b[1]-ny*.68],[a[0]-nx,a[1]-ny]]);joint(a[0],a[1],width*.21);}
 function joint(x,y,r=5){ctx.fillStyle='#b48345';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.fillStyle='#24201a';ctx.beginPath();ctx.arc(x,y,r*.42,0,7);ctx.fill();}
 const knee1=[-42+stride, -76],knee2=[43-stride,-74];limb([-20,hip],knee1,36);limb(knee1,[-72+stride,0],25);limb([20,hip],knee2,38);limb(knee2,[65-stride,0],26);
 path([[-83+stride,-10],[-47+stride,-10],[-38+stride,7],[-105+stride,7]]);path([[47-stride,-10],[77-stride,-8],[102-stride,7],[43-stride,7]]);
 // A perforated paper coat swings from the waist.
 path([[lean-(f.id==='blade'?44:27),neck+35],[lean+(f.id==='blade'?45:31),neck+39],[32,hip+5],[68,hip+60],[14,hip+47],[-3,hip+66],[-69,hip+48],[-36,hip]]);
 ctx.strokeStyle='#bb8c50';ctx.lineWidth=2;for(let j=0;j<4;j++){ctx.beginPath();ctx.moveTo(-25+j*17,hip+6);ctx.lineTo(-42+j*25,hip+43);ctx.stroke();}
 path([[-36,hip-13],[36,hip-13],[38,hip+1],[-38,hip+1]],f.color);
 ctx.strokeStyle='#bc9257';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(lean-18,neck+50);ctx.lineTo(lean+15,hip-20);ctx.stroke();
 for(let i=0;i<3;i++){ctx.save();ctx.translate(lean+(i-1)*12,neck+72+i*19);ctx.rotate(Math.PI/4);ctx.fillStyle='#c39b5e';ctx.fillRect(-3,-3,6,6);ctx.restore();}
 if(f.id==='blade')path([[24,hip-8],[68,hip+12+Math.sin(time*5)*10],[114,hip+2],[76,hip+37],[30,hip+9]],f.color);
 limb([lean,neck+16],[lean,neck+52],22);
 // Distinct heads: a tall folded hat versus a broad wrapped brow.
 ctx.save();ctx.translate(lean,neck);path([[-23,-37],[17,-38],[27,-20],[39,-11],[26,-4],[22,19],[4,28],[-22,13]]);
 if(f.id==='spear'){path([[-33,-35],[-24,-68],[4,-86],[17,-65],[25,-33]]);path([[-23,-53],[-13,-57],[-10,-34],[-20,-34]],f.color);path([[-20,-62],[-62,-43],[-87,-51],[-65,-32],[-21,-42]],f.color);}else{path([[-34,-32],[-26,-51],[9,-58],[30,-43],[28,-27]]);path([[-33,-31],[26,-31],[28,-20],[-33,-21]],f.color);}
 ctx.fillStyle='#f3cf87';ctx.beginPath();ctx.ellipse(20,-15,4,2.5,0,0,7);ctx.fill();ctx.restore();
 let front=[85+extension*(f.id==='spear'?100:72),neck+104-extension*28],rear=[-48,neck+128];
 if(f.guard){front=[64,neck+10];rear=[35,neck+89];}
 if(win){front=[38,neck+87];rear=[35,neck+95];}
 const elbow=[38+extension*48,neck+105];limb([shoulder[0]-14,shoulder[1]+8],[-42,neck+94],29);limb([-42,neck+94],rear,23);limb(shoulder,elbow,f.id==='blade'?36:29);limb(elbow,front,25);
 if(f.id==='spear'&&!win){
  const tip=front[0]+148,wy=front[1]-6;ctx.strokeStyle='#171714';ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(front[0]-230,wy+18);ctx.lineTo(tip,wy-9);ctx.stroke();path([[tip-12,wy-18],[tip+53,wy-14],[tip+13,wy+3],[tip-12,wy-1]]);
  const flutter=a?45:Math.sin(time*4)*13;path([[tip-7,wy-14],[tip-19,wy+18],[tip-48-flutter,wy+40],[tip-24-flutter,wy+51],[tip-49-flutter,wy+77],[tip-2,wy+42]],f.color);
 }else if(!win){
  for(const hand of [rear,front]){ctx.save();ctx.translate(...hand);ctx.rotate(f.guard?-.8:extension*-.6);path([[-5,5],[1,-82],[26,-111],[20,-49],[12,5]]);path([[4,-69],[18,-91],[12,-48]],'#e8c583');ctx.fillStyle=f.color;ctx.fillRect(-15,0,35,8);ctx.restore();}
 }
 joint(...shoulder,6);joint(...elbow,5);joint(0,hip,6);
 if(f.guard&&f.stun<=0){ctx.strokeStyle='#e9b949';ctx.lineWidth=5;ctx.beginPath();ctx.arc(40,neck+105,113,-1.15,1.15);ctx.stroke();}
 ctx.restore();
}
