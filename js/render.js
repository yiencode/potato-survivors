'use strict';
const BGPATCH=(()=>{
 let s=5551212;const r2=()=>{s=(s*16807)%2147483647;return s/2147483647;};
 const a=[];
 for(let i=0;i<26;i++)a.push({x:r2()*AR.w,y:r2()*AR.h,rx:60+r2()*140,ry:40+r2()*90,t:r2()});
 return a;})();
function drawPatches(){
 const MP2=MAPS[G.mapTheme||0]||MAPS[0];
 for(const d of BGPATCH){
  CX.save();CX.globalAlpha=.45;
  CX.fillStyle=d.t<.4?MP2.patch[0]:(d.t<.7?MP2.patch[1]:MP2.patch[2]);
  CX.beginPath();CX.ellipse(d.x,d.y,d.rx,d.ry,d.t*6,0,TAU);CX.fill();
  CX.restore();
 }
}
const BGDECOR=(()=>{
 let s=987654321;const r2=()=>{s=(s*16807)%2147483647;return s/2147483647;};
 const a=[];
 for(let i=0;i<150;i++)a.push({x:r2()*AR.w,y:r2()*AR.h,t:Math.floor(r2()*5),r:5+r2()*16,s:r2()});
 return a;})();
function drawDecor(){
 for(const d of BGDECOR){
  if(d.t===0){CX.fillStyle='rgba(0,0,0,.18)';CX.beginPath();CX.ellipse(d.x,d.y,d.r,d.r*.5,d.s*3,0,TAU);CX.fill();}
  else if(d.t===1){
   CX.fillStyle='#2e2b3d';CX.beginPath();CX.moveTo(d.x-d.r*.4,d.y);CX.lineTo(d.x,d.y-d.r*.35);CX.lineTo(d.x+d.r*.4,d.y);CX.closePath();CX.fill();
   CX.fillStyle='#38344a';CX.beginPath();CX.moveTo(d.x-d.r*.15,d.y);CX.lineTo(d.x,d.y-d.r*.3);CX.lineTo(d.x+d.r*.15,d.y);CX.closePath();CX.fill();
  }else if(d.t===2){
   CX.strokeStyle='rgba(102,187,106,.35)';CX.lineWidth=1.5;
   CX.beginPath();CX.moveTo(d.x,d.y);CX.lineTo(d.x-3,d.y-6);CX.moveTo(d.x,d.y);CX.lineTo(d.x,d.y-8);CX.moveTo(d.x,d.y);CX.lineTo(d.x+3,d.y-6);CX.stroke();CX.lineWidth=1;
  }else if(d.t===3){
   CX.strokeStyle='rgba(0,0,0,.25)';
   CX.beginPath();CX.moveTo(d.x,d.y);CX.lineTo(d.x+d.r*.6,d.y+d.r*.25);CX.lineTo(d.x+d.r,d.y+d.r*.1);CX.stroke();
  }else{
   CX.strokeStyle='rgba(129,199,132,.5)';
   CX.beginPath();CX.moveTo(d.x,d.y);CX.lineTo(d.x,d.y-7);CX.stroke();
   CX.fillStyle=d.s>.5?'#f48fb1':'#fff176';
   CX.beginPath();CX.arc(d.x,d.y-9,2.5,0,TAU);CX.fill();
  }
 }
}
function cam(){
 const p=G.player;
 return{x:clamp(p.x-W/2,0,AR.w-W),y:clamp(p.y-H/2,0,AR.h-H)};
}
function drawWorld3D(){
 for(const e of G.enemies){
  if(e.hp<e.maxhp){const s=R3.project(e.x,e.y,e.r*2+12);if(s)bar(s.x-14,s.y-5,28,4,e.hp,e.maxhp);}
 }
 CX.font='bold 13px sans-serif';CX.textAlign='center';
 for(const tx of G.texts){
  const s=R3.project(tx.x,tx.y-(0.7-tx.t)*30,30);
  if(s){CX.fillStyle=tx.hurt?'#ff5252':tx.crit?'#ffd54a':'#fff';CX.globalAlpha=clamp(tx.t/.7,0,1);
   CX.font='bold 14px sans-serif';
   CX.strokeStyle='rgba(20,14,8,.9)';CX.lineWidth=3;
   CX.strokeText((tx.crit?'暴击!':'')+tx.dmg,s.x,s.y);
   CX.fillText((tx.crit?'暴击!':'')+tx.dmg,s.x,s.y);CX.globalAlpha=1;}
 }
 players().forEach((pl,i)=>{
  if(i===0)return;
  const s=R3.project(pl.x,pl.y,pl.r*2+30);
  if(s)ct('P'+(i+1),s.x,s.y,13,['','#4fc3f7','#ffb74d','#aed581'][i]);
 });
 CX.textAlign='left';
}
function drawWorld(){
 const p=G.player,c=cam();
 CX.save();
 if(G.shake>0)CX.translate(rnd(-G.shake,G.shake),rnd(-G.shake,G.shake));
 if(R3.active){drawWorld3D();CX.restore();return;}
 CX.translate(-c.x,-c.y);
 CX.fillStyle='#221f2e';CX.fillRect(c.x,c.y,W,H);
 const MP=MAPS[G.mapTheme||0]||MAPS[0];
 for(let tx=Math.floor(c.x/64);tx*64<=c.x+W;tx++){
  for(let ty=Math.floor(c.y/64);ty*64<=c.y+H;ty++){
   const hv=((tx*73856093)^(ty*19349663))>>>0;
   CX.fillStyle=MP.tile[hv%5];CX.fillRect(tx*64,ty*64,64,64);
   CX.fillStyle='rgba(255,255,255,.045)';CX.fillRect(tx*64,ty*64,64,2);CX.fillRect(tx*64,ty*64,2,64);
   CX.fillStyle='rgba(0,0,0,.22)';CX.fillRect(tx*64,ty*64+62,64,2);CX.fillRect(tx*64+62,ty*64,2,64);
  }
 }
 drawPatches();
 CX.strokeStyle='#14121f';CX.lineWidth=10;CX.strokeRect(5,5,AR.w-10,AR.h-10);
 CX.strokeStyle=MP.wall;CX.lineWidth=3;CX.strokeRect(11,11,AR.w-22,AR.h-22);
 CX.strokeStyle='rgba(150,138,230,.28)';CX.lineWidth=1;CX.strokeRect(14,14,AR.w-28,AR.h-28);CX.lineWidth=1;
 drawDecor();
 for(const g of G.gems){CX.fillStyle='#69f0ae';CX.save();CX.translate(g.x,g.y);CX.rotate(Math.PI/4);CX.fillRect(-4,-4,8,8);CX.restore();}
 for(const m of G.mats){CX.fillStyle='#ffd54a';CX.beginPath();CX.arc(m.x,m.y,5,0,TAU);CX.fill();}
 const t=performance.now()/1000;
 for(const e of G.enemies){
  drawEnemy(e,t,p);
  if(e.hp<e.maxhp)bar(e.x-14,e.y-e.r-10,28,4,e.hp,e.maxhp);
 }
 for(const b of G.bullets){CX.fillStyle=b.color;CX.beginPath();CX.arc(b.x,b.y,b.r||4,0,TAU);CX.fill();}
 for(const b of G.ebullets){
  CX.save();
  CX.shadowColor='#ff1744';CX.shadowBlur=14;
  CX.fillStyle='#ff5252';CX.beginPath();CX.arc(b.x,b.y,6,0,TAU);CX.fill();
  CX.shadowBlur=0;
  CX.fillStyle='#fff';CX.beginPath();CX.arc(b.x,b.y,2.5,0,TAU);CX.fill();
  CX.restore();
 }
 for(const bo of G.booms){
  CX.globalAlpha=clamp(bo.t/.35,0,1)*.6;
  CX.fillStyle='#ff7043';
  CX.beginPath();CX.arc(bo.x,bo.y,bo.r*(1-bo.t/.35)+20,0,TAU);CX.fill();
  CX.globalAlpha=1;
 }
 for(const pl of players()){
  const p=pl;
  for(const w of p.weapons){
  const def=WEAPONS[w.key];
  if(def.kind!=='orb')continue;
  const rng=def.range*(1+p.rng/100);
  for(let i=0;i<3;i++){
   const a=t*4+i*TAU/3;
   CX.fillStyle=def.color;CX.beginPath();
   CX.arc(p.x+Math.cos(a)*rng,p.y+Math.sin(a)*rng,7,0,TAU);CX.fill();
  }
  }
  if(p.iframe<=0||Math.floor(t*20)%2===0){
  const ci=clamp(pl.charIdx||0,0,15);
  const skin=[['#d7a86e','#a97e48','#8a6538'],['#e9c96f','#c5a24a','#9a7c33'],['#c3c8d1','#9299a3','#6e747d'],['#a8d78a','#7eab58','#5f8a3d'],['#d78a6e','#ab6448','#8a4a38'],['#e07a5f','#b3543e','#8a3d2c'],['#ffe08a','#d4b452','#a98a33'],['#c98a92','#a05860','#7a3d44'],['#f9e576','#d4c14e','#a89a33'],['#9e9e78','#7a7a58','#5c5c40'],['#a89a8a','#8a7a6a','#6a5c4e'],['#a8d8e8','#7ab0c8','#5588a0'],['#8fce6e','#6aa84f','#4f8a38'],['#b39ddb','#8a6fb0','#654f8a'],['#cfd8dc','#aab6bc','#8a969c'],['#ef9a9a','#c96a6a','#a04848'],['#8d7a6a','#6a5a4c','#4c4038'],['#d76a5a','#b04838','#8a3328']][clamp(ci,0,17)];
  const mv=p.moving?1:0;
  const sq=mv?Math.sin(t*16)*.06:0;
  CX.save();
  CX.translate(p.x,p.y);
  CX.fillStyle='rgba(0,0,0,.3)';
  CX.beginPath();CX.ellipse(0,p.r+4,p.r*.8,p.r*.3,0,0,TAU);CX.fill();
  if(ci===1&&mv){
   CX.strokeStyle='#ffffff55';CX.lineWidth=2;
   for(let i=0;i<3;i++){CX.beginPath();CX.moveTo(-p.r-6-i*5,-6+i*6);CX.lineTo(-p.r-16-i*5,-6+i*6);CX.stroke();}
  }
  CX.scale(1+sq,1-sq);
  const gr=CX.createRadialGradient(-4,-6,3,0,0,p.r*1.2);
  gr.addColorStop(0,skin[0]);gr.addColorStop(.7,skin[1]);gr.addColorStop(1,skin[2]);
  CX.fillStyle=gr;
  CX.beginPath();CX.ellipse(0,0,p.r*.92,p.r,0,0,TAU);CX.fill();
  CX.fillStyle=skin[2];
  CX.beginPath();CX.ellipse(-7,6,2.6,1.8,.5,0,TAU);CX.fill();
  CX.beginPath();CX.ellipse(8,-8,2.2,1.6,-.4,0,TAU);CX.fill();
  CX.beginPath();CX.ellipse(6,9,1.8,1.3,.3,0,TAU);CX.fill();
  CX.strokeStyle='#66bb6a';CX.lineWidth=2.5;
  CX.beginPath();CX.moveTo(0,-p.r+2);CX.quadraticCurveTo(2,-p.r-6,6,-p.r-8);CX.stroke();
  CX.fillStyle='#81c784';
  CX.beginPath();CX.ellipse(7,-p.r-9,4,2.5,.6,0,TAU);CX.fill();
  if(ci===2){
   CX.fillStyle='#78909c';
   CX.beginPath();CX.ellipse(0,-p.r*.55,p.r*.85,p.r*.5,0,Math.PI,TAU);CX.fill();
   CX.fillStyle='#b0bec5';CX.fillRect(-p.r*.85,-p.r*.58,p.r*1.7,3);
  }
  if(ci===3){
   CX.fillStyle='#43a047';
   CX.beginPath();CX.arc(-3,-p.r-8,3,0,TAU);CX.arc(3,-p.r-8,3,0,TAU);CX.arc(0,-p.r-12,3,0,TAU);CX.fill();
   CX.strokeStyle='#2e7d32';CX.beginPath();CX.moveTo(0,-p.r-4);CX.lineTo(0,-p.r+2);CX.stroke();
  }
  if(ci===4){
   CX.fillStyle='#e53935';CX.fillRect(-p.r*.8,-p.r*.72,p.r*1.6,4);
   CX.fillStyle='#b71c1c';CX.beginPath();CX.moveTo(p.r*.8,-p.r*.72);CX.lineTo(p.r*1.15,-p.r*.5);CX.lineTo(p.r*.8,-p.r*.45);CX.fill();
  }
  if(ci===5){
   CX.fillStyle='#ff7043';
   CX.beginPath();CX.moveTo(-4,-p.r-2);CX.quadraticCurveTo(-2,-p.r-12,0,-p.r-14);CX.quadraticCurveTo(2,-p.r-10,4,-p.r-2);CX.closePath();CX.fill();
   CX.fillStyle='#ffd54a';
   CX.beginPath();CX.moveTo(-2,-p.r-2);CX.quadraticCurveTo(0,-p.r-8,2,-p.r-2);CX.closePath();CX.fill();
  }
  if(ci===6){
   CX.fillStyle='#ffd54a';
   CX.save();CX.translate(0,-p.r-9);CX.rotate(Math.PI/4);CX.fillRect(-4,-4,8,8);CX.restore();
   CX.fillStyle='#fff8e1';
   CX.beginPath();CX.arc(1,-p.r-10,1.4,0,TAU);CX.fill();
  }
  if(ci===7){
   CX.fillStyle='#fff';
   CX.beginPath();CX.moveTo(-3,6);CX.lineTo(-1.5,11);CX.lineTo(0,6);CX.closePath();CX.fill();
   CX.beginPath();CX.moveTo(1,6);CX.lineTo(2.5,11);CX.lineTo(4,6);CX.closePath();CX.fill();
  }
  if(ci===8){
   CX.fillStyle='#ffee58';
   CX.beginPath();CX.moveTo(2,-p.r-14);CX.lineTo(-3,-p.r-6);CX.lineTo(0,-p.r-6);CX.lineTo(-2,-p.r);CX.lineTo(4,-p.r-9);CX.lineTo(1,-p.r-9);CX.closePath();CX.fill();
  }
  if(ci===9){
   CX.strokeStyle='#5d4037';CX.lineWidth=2;
   CX.beginPath();CX.moveTo(0,-p.r+2);CX.quadraticCurveTo(5,-p.r-6,3,-p.r-11);CX.stroke();CX.lineWidth=1;
   CX.fillStyle=Math.sin(t*12)>0?'#ffd54a':'#ff7043';
   CX.beginPath();CX.arc(3,-p.r-11,2.5,0,TAU);CX.fill();
  }
  if(ci===10){
   CX.strokeStyle='rgba(0,0,0,.4)';
   CX.beginPath();CX.moveTo(-8,-2);CX.lineTo(-4,2);CX.lineTo(-7,7);CX.moveTo(6,-6);CX.lineTo(9,-1);CX.stroke();
  }
  if(ci===11){
   CX.strokeStyle='#e1f5fe';CX.lineWidth=1.5;
   CX.beginPath();
   for(let i=0;i<3;i++){const a2=i*Math.PI/3;CX.moveTo(-Math.cos(a2)*5,-p.r-8-Math.sin(a2)*5);CX.lineTo(Math.cos(a2)*5,-p.r-8+Math.sin(a2)*5);}
   CX.stroke();CX.lineWidth=1;
  }
  if(ci===12){
   CX.strokeStyle='#33691e';CX.lineWidth=1.5;
   CX.beginPath();
   for(let i=0;i<5;i++){const a2=i*TAU/5+.3;CX.moveTo(Math.cos(a2)*p.r*.85,Math.sin(a2)*p.r*.9);CX.lineTo(Math.cos(a2)*(p.r+5),Math.sin(a2)*(p.r+5));}
   CX.stroke();CX.lineWidth=1;
  }
  if(ci===13){
   CX.fillStyle='#4527a0';
   CX.beginPath();CX.moveTo(-p.r*.7,-p.r*.55);CX.lineTo(0,-p.r-12);CX.lineTo(p.r*.7,-p.r*.55);CX.closePath();CX.fill();
   CX.fillStyle='#ffd54a';CX.beginPath();CX.arc(0,-p.r-12,2.5,0,TAU);CX.fill();
  }
  if(ci===14){
   CX.save();CX.globalAlpha=.3;CX.fillStyle='#e0f7fa';
   CX.beginPath();CX.ellipse(0,0,p.r*1.3,p.r*1.4,0,0,TAU);CX.fill();CX.restore();
  }
  if(ci===15){
   CX.save();CX.translate(0,-p.r-10);CX.rotate(.3);
   CX.fillStyle='#fff';CX.fillRect(-5,-5,10,10);
   CX.fillStyle='#c62828';
   CX.beginPath();CX.arc(-2,-2,1.3,0,TAU);CX.arc(2,2,1.3,0,TAU);CX.arc(0,0,1.3,0,TAU);CX.fill();
   CX.restore();
  }
  if(ci===16){
   CX.fillStyle='#212121';
   CX.fillRect(-p.r*.55,-p.r-8,p.r*1.1,7);
   CX.fillRect(-p.r*.35,-p.r-16,p.r*.7,9);
   CX.fillStyle='#ffd54a';CX.fillRect(-p.r*.35,-p.r-9,p.r*.7,2);
  }
  if(ci===17){
   CX.fillStyle='#ffb300';
   CX.beginPath();CX.moveTo(-p.r*.55,-p.r*.6);CX.lineTo(-p.r*.75,-p.r-9);CX.lineTo(-p.r*.25,-p.r*.7);CX.closePath();CX.fill();
   CX.beginPath();CX.moveTo(p.r*.55,-p.r*.6);CX.lineTo(p.r*.75,-p.r-9);CX.lineTo(p.r*.25,-p.r*.7);CX.closePath();CX.fill();
  }
  let lx=0,ly=0,best=null,bd=1e9;
  for(const e of G.enemies){const d=dist(e.x,e.y,p.x,p.y);if(d<bd){bd=d;best=e;}}
  if(best){const a=Math.atan2(best.y-p.y,best.x-p.x);lx=Math.cos(a)*1.6;ly=Math.sin(a)*1.6;}
  CX.fillStyle='#fff';
  CX.beginPath();CX.arc(-5,-3,3.6,0,TAU);CX.arc(5,-3,3.6,0,TAU);CX.fill();
  CX.fillStyle='#263238';
  CX.beginPath();CX.arc(-5+lx,-3+ly,1.9,0,TAU);CX.arc(5+lx,-3+ly,1.9,0,TAU);CX.fill();
  CX.fillStyle='#fff';
  CX.beginPath();CX.arc(-5.7+lx,-3.7+ly,.8,0,TAU);CX.arc(4.3+lx,-3.7+ly,.8,0,TAU);CX.fill();
  CX.strokeStyle='#4e342e';CX.lineWidth=1.6;
  CX.beginPath();CX.arc(0,3,4,.15*Math.PI,.85*Math.PI);CX.stroke();
  CX.restore();
  const pi=players().indexOf(pl);
  if(pi>0)ct('P'+(pi+1),pl.x,pl.y-pl.r-18,12,['','#4fc3f7','#ffb74d','#aed581'][pi]);
  }
 }
 CX.font='bold 13px sans-serif';CX.textAlign='center';
 for(const tx of G.texts){
  CX.fillStyle=tx.hurt?'#ff5252':tx.crit?'#ffd54a':'#fff';
  CX.globalAlpha=clamp(tx.t/.7,0,1);
  CX.font='bold 14px sans-serif';
  CX.strokeStyle='rgba(20,14,8,.9)';CX.lineWidth=3;
  CX.strokeText((tx.crit?'暴击!':'')+tx.dmg,tx.x,tx.y-(0.7-tx.t)*30);
  CX.fillText((tx.crit?'暴击!':'')+tx.dmg,tx.x,tx.y-(0.7-tx.t)*30);
  CX.globalAlpha=1;
 }
 CX.textAlign='left';
 CX.restore();
}
function drawVignette(){
 const p=G.player,c=cam();
 let sx=p.x-c.x,sy=p.y-c.y;
 if(R3.active){const s=R3.project(p.x,p.y,14);if(s){sx=s.x;sy=s.y;}}
 const vg=CX.createRadialGradient(sx,sy,140,sx,sy,Math.max(W,H)*.72);
 vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(.6,'rgba(8,6,16,.14)');vg.addColorStop(1,'rgba(8,6,16,.52)');
 CX.fillStyle=vg;CX.fillRect(0,0,W,H);
 const hpF=p.hp/p.maxhp;
 if(hpF<.3&&hpF>0){
  CX.globalAlpha=(0.3-hpF)*1.1*(0.6+0.4*Math.sin(performance.now()/170));
  const rv=CX.createRadialGradient(sx,sy,Math.max(W,H)*.28,sx,sy,Math.max(W,H)*.72);
  rv.addColorStop(0,'rgba(200,20,30,0)');rv.addColorStop(1,'rgba(200,20,30,.6)');
  CX.fillStyle=rv;CX.fillRect(0,0,W,H);
  CX.globalAlpha=1;
 }
}
function draw(){
 G.buttons=[];
 const k=(typeof window!=='undefined'&&window.__SCALE)||1;
 CX.setTransform(k,0,0,k,0,0);
 if(R3.active)CX.clearRect(0,0,W,H);
 if(G.mode==='menu')return drawMenu();
 if(G.mode==='mode')return drawModeSel();
 if(G.mode==='board')return drawBoard();
 if(G.mode==='codex')return drawCodex();
 if(G.mode==='char')return drawCharSelect();
 if(G.mode==='diff')return drawDiff();
 drawWorld();drawVignette();
 if(G.mode==='play'&&G.banner&&G.banner.t>0){
  CX.globalAlpha=clamp(G.banner.t,0,1);
  const pop=clamp((2.5-G.banner.t)/.3,0,1),sc2=1.3-.3*pop;
  CX.save();CX.translate(W/2,H/2-90);CX.scale(sc2,sc2);
  CX.font='bold 46px sans-serif';CX.textAlign='center';
  CX.strokeStyle='rgba(20,14,8,.85)';CX.lineWidth=7;CX.strokeText(G.banner.txt,0,0);
  CX.fillStyle='#ffd54a';CX.fillText(G.banner.txt,0,0);
  CX.restore();CX.textAlign='left';
  CX.globalAlpha=1;
 }
 drawHUD();
 if(G.mode==='play'&&G.paused)drawPause();
 else if(G.mode==='levelup')drawLevelUp();
 else if(G.mode==='shop')drawShop();
 else if(G.mode==='dead')drawEnd(false);
 else if(G.mode==='win')drawEnd(true);
}
