const UI = {
 text(ctx,text,x,y,size=20,color='#251d17',align='left',font='Georgia'){ctx.fillStyle=color;ctx.textAlign=align;ctx.font='bold '+size+'px '+font;ctx.fillText(text,x,y);},
 small(ctx,text,x,y,align='left',color='#60472d'){ctx.fillStyle=color;ctx.textAlign=align;ctx.font='bold 13px Arial';ctx.letterSpacing='2px';ctx.fillText(text,x,y);ctx.letterSpacing='0px';},
 seal(ctx,text,x,y,size=66){ctx.save();ctx.translate(x,y);ctx.rotate(-.09);ctx.fillStyle='#ae3327';ctx.fillRect(-size/2,-size/2,size,size);ctx.strokeStyle='#e8b77c';ctx.lineWidth=2;ctx.strokeRect(-size/2+5,-size/2+5,size-10,size-10);this.text(ctx,text,0,size*.27,size*.65,'#f0d298','center','serif');ctx.restore();},
 hud(ctx){const fs=Game.fighters;for(let i=0;i<2;i++){const f=fs[i],x=i?757:64,w=459;this.small(ctx,'PLAYER 0'+(i+1)+' / '+f.style,x,54);this.text(ctx,f.name,x,87,32);ctx.fillStyle='#211e18';ctx.fillRect(x-4,101,w+8,37);ctx.fillStyle='#a33b2b';ctx.fillRect(x,106,w,27);ctx.fillStyle='#eac775';const hp=w*f.hp/100;ctx.fillRect(i?x+w-hp:x,106,hp,27);ctx.strokeStyle='#f2da99';ctx.lineWidth=1;ctx.strokeRect(x,106,w,27);for(let n=1;n<5;n++){ctx.fillStyle='#31271b';ctx.fillRect(x+w*n/5,106,2,27);}ctx.fillStyle='#493c2b';ctx.fillRect(x,146,w*.7,7);ctx.fillStyle=f.color;ctx.fillRect(x,146,w*.7*f.energy/100,7);this.small(ctx,'SPIRIT '+Math.floor(f.energy),x,173);for(let n=0;n<2;n++){ctx.fillStyle=n<f.wins?f.color:'#7c6546';ctx.beginPath();ctx.arc(x+w-12-n*25,158,7,0,7);ctx.fill();}}
  this.text(ctx,String(Math.ceil(Game.timer)).padStart(2,'0'),640,112,60,'#251d17','center');this.small(ctx,'ROUND '+Game.round,640,144,'center');this.small(ctx,Game.mode==='practice'?'PRACTICE / VS CPU':Game.mode==='attract'?'SHADOW THEATRE / EXHIBITION':'LOCAL DUEL / BEST OF THREE',640,198,'center');
 },
 fight(ctx){this.hud(ctx);const [a,b]=Game.fighters;
  for(const f of [a,b])if(f.combo>1&&f.comboTime>0&&Game.phase==='active'){this.text(ctx,f.combo+' HITS!',f.index?1100:180,273,36,f.color,f.index?'right':'left');}
  if(Game.callout?.life>0&&Game.phase==='active'){this.text(ctx,Game.callout.text,1060,240,25,Game.callout.color,'center');this.small(ctx,Game.callout.detail,1060,266,'center');}
  this.small(ctx,'P1  WASD + F G H  /  R GUARD',66,706);this.small(ctx,'P2  ARROWS + , . /  /  R-SHIFT GUARD',1214,706,'right');
  if(Game.phase==='intro'){this.text(ctx,Game.phaseTime>1?'ROUND '+Game.round:'FIGHT',640,420,89,'#241e17','center');this.small(ctx,'LONG REACH. SHORT TEMPER.',640,455,'center');}
  if(Game.phase==='roundEnd'||Game.phase==='matchEnd')this.result(ctx);
  if(Game.paused){ctx.fillStyle='#211b16b8';ctx.fillRect(250,282,780,215);this.text(ctx,'INTERMISSION',640,371,60,'#f4d99f','center');this.text(ctx,'Click Resume or press Esc',640,423,23,'#edc88b','center');}
 },
 title(ctx){
  this.small(ctx,'AN ORIGINAL SHADOW-PUPPET DUEL',640,65,'center');this.text(ctx,'PAPER CLASH',640,154,91,'#231e16','center');this.small(ctx,'TWO FIGHTERS. ONE LANTERN. NO SECOND SHADOW.',640,188,'center');
  this.text(ctx,'01',79,270,25,'#9c6b3d');this.text(ctx,'02',1200,270,25,'#9c6b3d','right');
  this.text(ctx,'VERMILION',80,316,34);this.small(ctx,'THE BANNER KEEPER',82,340);this.text(ctx,'REACH',82,381,20,'#b03426');this.text(ctx,'Long spear. Patient strikes.',82,411,13);
  this.text(ctx,'JADE',1200,316,38,'#251d17','right');this.small(ctx,'THE SILK REBEL',1200,340,'right');this.text(ctx,'RUSH',1200,381,20,'#167f76','right');this.text(ctx,'Twin blades. Swift counters.',1200,411,13,'#251d17','right');
  this.seal(ctx,'影',640,375,75);this.text(ctx,'VS',640,460,34,'#6e4a2d','center');this.small(ctx,'LIVE SHADOW PLAY',640,682,'center');this.small(ctx,'Choose two players, or rehearse against the theatre AI',640,710,'center');
 },
 moves(ctx){ctx.fillStyle='#efdaa6ed';ctx.fillRect(44,39,1192,686);this.small(ctx,'THE DUELLIST’S SCROLL',640,79,'center');this.text(ctx,'DISTANCE IS A WEAPON.',640,134,47,'#251d17','center');
  for(let i=0;i<2;i++){const f=ROSTER[i],x=79+i*622;this.text(ctx,f.name,x,199,34,f.color);this.small(ctx,f.style+' / '+(i?'FAST START. SHORT RECOVERY.':'CONTROL SPACE. COMMIT WISELY.'),x,226);
   ['light','heavy','special'].forEach((kind,j)=>{const m=MOVE_TABLE[f.id][kind],y=285+j*111;this.text(ctx,m.name.toUpperCase(),x,y,29);this.small(ctx,(i?[' , ',' . ',' / ']:['F','G','H'])[j],x+495,y,'right');this.text(ctx,m.damage+' DMG  /  '+Math.round(m.startup*1000)+' START  /  '+Math.round(m.recovery*1000)+' REC',x,y+35,24);ctx.fillStyle='#c7a36b';ctx.fillRect(x,y+52,330,9);ctx.fillStyle=f.color;ctx.fillRect(x,y+52,330*Math.min(m.reach/820,1),9);this.text(ctx,m.reach+' REACH',x+355,y+63,19);});
  }
  ctx.strokeStyle='#9a7849';ctx.beginPath();ctx.moveTo(640,174);ctx.lineTo(640,585);ctx.stroke();this.text(ctx,'HOLD BACK TO GUARD · DOWN TO DUCK SPIRIT ARTS · UP TO JUMP',640,653,20,'#402d1e','center');this.small(ctx,'TIMING IN MILLISECONDS  •  SPIRIT ARTS COST 35 ENERGY  •  FIRST TO TWO ROUNDS WINS',640,690,'center');
 },
 result(ctx){const w=Game.winner,match=Game.phase==='matchEnd';ctx.save();ctx.fillStyle='#f0d395dc';ctx.fillRect(425,287,430,235);this.text(ctx,'K.O.',640,417,126,'#211c16','center');this.text(ctx,w===null?'DRAW — REPLAY ROUND':ROSTER[w].name+' WINS',640,468,30,'#251d17','center');this.small(ctx,match?'MATCH COMPLETE / '+Game.fighters[0].wins+' — '+Game.fighters[1].wins:'ROUND '+Game.round+' / NEXT ACT IN A MOMENT',640,500,'center');ctx.restore();if(w!==null)this.seal(ctx,'胜',w===0?225:1055,315,88);},
 buttons(){const fight=Game.screen==='fight';document.querySelector('#duel-button').textContent=Game.phase==='matchEnd'?'Play again':'Two players';document.querySelector('#pause-button').hidden=!fight||Game.phase==='matchEnd';document.querySelector('#pause-button').textContent=Game.paused?'Resume':'Pause';document.querySelector('#home-button').hidden=Game.screen==='title';document.querySelector('#sound-button').textContent=AudioFX.enabled?'Sound on':'Sound off';}
};
