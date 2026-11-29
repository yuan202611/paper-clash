const Stage = {
 cache:null,
 build(){const c=document.createElement('canvas');c.width=1280;c.height=800;const x=c.getContext('2d');const g=x.createRadialGradient(640,410,50,640,410,780);g.addColorStop(0,'#f9e6aa');g.addColorStop(.55,'#e4bb72');g.addColorStop(1,'#9d6339');x.fillStyle=g;x.fillRect(0,0,1280,800);
  // Sparse fibers are generated deterministically, never loaded as an image.
  let seed=91;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};x.strokeStyle='#684a28';x.globalAlpha=.07;x.lineWidth=.6;for(let i=0;i<4800;i++){const a=rand()*1280,b=rand()*800;x.beginPath();x.moveTo(a,b);x.lineTo(a+rand()*5+1,b+rand()*2);x.stroke();}x.globalAlpha=1;
  x.fillStyle='#c89d60';x.beginPath();x.moveTo(0,510);for(let i=0;i<=16;i++)x.lineTo(i*85,440+Math.sin(i*1.7)*45);x.lineTo(1280,680);x.lineTo(0,680);x.fill();x.fillStyle='#b98e53';x.beginPath();x.moveTo(0,580);for(let i=0;i<=12;i++)x.lineTo(i*110,535+Math.sin(i*1.4)*35);x.lineTo(1280,690);x.lineTo(0,690);x.fill();
  // Side scenery frames a deliberately empty, luminous fighting space.
  this.pavilion(x,1060,545,.9);this.pavilion(x,105,540,.55);
  x.strokeStyle='#987844';x.lineWidth=15;x.beginPath();x.moveTo(25,660);x.quadraticCurveTo(110,330,24,160);x.stroke();x.lineWidth=5;for(let j=0;j<6;j++){x.beginPath();x.moveTo(45,225+j*10);x.quadraticCurveTo(160+j*17,210,143+j*16,405+j*12);x.stroke();x.lineWidth=2;for(let i=0;i<8;i++){x.beginPath();x.ellipse(143+j*16,280+i*16+j*9,4,12,-.5,0,7);x.fillStyle='#987844';x.fill();}}
  x.strokeStyle='#ba8d51';x.lineWidth=2;for(const [a,b] of [[285,219],[960,255],[813,192]]){x.beginPath();x.moveTo(a-65,b+12);x.bezierCurveTo(a-15,b+12,a-48,b-20,a-10,b-14);x.bezierCurveTo(a+18,b-52,a+50,b-11,a+35,b);x.lineTo(a+83,b);x.stroke();}
  x.fillStyle='#a87540';x.fillRect(0,668,1280,132);x.fillStyle='#bf9358';x.fillRect(0,671,1280,3);x.strokeStyle='#704c2e';x.lineWidth=2;for(let i=0;i<14;i++){x.beginPath();x.moveTo(i*110-60,800);x.lineTo(640+(i*110-700)*.8,677);x.stroke();}
  x.fillStyle='#281e16';x.fillRect(0,0,1280,16);x.fillRect(0,0,17,800);x.fillRect(1263,0,17,800);x.fillRect(0,784,1280,16);x.strokeStyle='#8f633c';x.strokeRect(26,25,1228,750);x.strokeRect(32,31,1216,738);
  for(const a of [48,1232]){x.save();x.translate(a,55);x.rotate(Math.PI/4);x.fillStyle='#553825';x.fillRect(-13,-13,26,26);x.strokeStyle='#cf9e5b';x.strokeRect(-8,-8,16,16);x.restore();}
  this.cache=c;
 },
 pavilion(x,cx,ground,s){x.save();x.translate(cx,ground);x.scale(s,s);x.fillStyle='#a37b46';x.fillRect(-68,-102,12,103);x.fillRect(57,-102,12,103);x.fillRect(-85,-8,170,8);for(let i=-60;i<65;i+=20)x.fillRect(i,-32,5,32);x.beginPath();x.moveTo(-110,-105);x.quadraticCurveTo(-60,-107,0,-155);x.quadraticCurveTo(60,-107,110,-105);x.lineTo(76,-90);x.lineTo(-77,-90);x.fill();x.fillRect(-92,4,184,7);x.restore();},
 draw(ctx){if(!this.cache)this.build();ctx.drawImage(this.cache,0,0);}
};
