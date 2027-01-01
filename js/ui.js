'use strict';
function drawCoin(x,y,r){
 const g=CX.createRadialGradient(x-r*.3,y-r*.35,r*.1,x,y,r);
 g.addColorStop(0,'#ffe082');g.addColorStop(.65,'#ffc107');g.addColorStop(1,'#b8860b');
 CX.fillStyle=g;CX.beginPath();CX.arc(x,y,r,0,TAU);CX.fill();
 CX.strokeStyle='#8d6e00';CX.lineWidth=1.5;CX.beginPath();CX.arc(x,y,r-1,0,TAU);CX.stroke();CX.lineWidth=1;
 CX.fillStyle='#7a5c00';CX.font='bold '+Math.round(r*1.1)+'px sans-serif';CX.textAlign='center';
 CX.fillText('材',x,y+r*.4);CX.textAlign='left';
}
function bar(x,y,w,h,v,m,c1){
 const f=clamp(v/m,0,1),rr=Math.min(4,h/2);
 rrect(x,y,w,h,rr);CX.fillStyle='rgba(0,0,0,.6)';CX.fill();
 if(f>0){
  rrect(x+1,y+1,Math.max(2,(w-2)*f),h-2,Math.min(3,(h-2)/2));
  CX.fillStyle=c1||'#e5534b';CX.fill();
  const g=CX.createLinearGradient(0,y,0,y+h);
  g.addColorStop(0,'rgba(255,255,255,.35)');g.addColorStop(.5,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(0,0,0,.3)');
  CX.fillStyle=g;CX.fill();
 }
 rrect(x+.5,y+.5,w-1,h-1,rr);CX.strokeStyle='rgba(255,255,255,.25)';CX.stroke();
}
function rrect(x,y,w,h,r){CX.beginPath();CX.moveTo(x+r,y);CX.arcTo(x+w,y,x+w,y+h,r);CX.arcTo(x+w,y+h,x,y+h,r);CX.arcTo(x,y+h,x,y,r);CX.arcTo(x,y,x+w,y,r);CX.closePath();}
const STARS=(()=>{
 let s=424242;const r2=()=>{s=(s*16807)%2147483647;return s/2147483647;};
 const a=[];
 for(let i=0;i<90;i++)a.push({x:r2()*W,y:r2()*H,s:.5+r2()*1.6,ph:r2()*6});
 return a;})();
function drawStars(){
 const t=performance.now()/1000;
 CX.fillStyle='#cfd8ff';
 for(const st of STARS){
  CX.globalAlpha=.2+.35*Math.abs(Math.sin(t*1.2+st.ph));
  CX.fillRect(st.x,st.y,st.s,st.s);
 }
 CX.globalAlpha=1;
}
function btn(id,x,y,w,h,label,col){
 rrect(x,y+2,w,h,8);CX.fillStyle='rgba(0,0,0,.35)';CX.fill();
 rrect(x,y,w,h,8);CX.fillStyle=col||'#5b54a0';CX.fill();
 rrect(x+1.5,y+1.5,w-3,h-3,7);CX.strokeStyle='#ffffff25';CX.stroke();
 CX.fillStyle='#fff';CX.font='bold 15px sans-serif';CX.textAlign='center';
 CX.fillText(label,x+w/2,y+h/2+5);CX.textAlign='left';
 addBtn(id,x,y,w,h);
}
function drawEnemy(e,t,p){
 const r=e.r,fl=e.flash>0;
 CX.save();CX.translate(e.x,e.y);
 if(e.phasing)CX.globalAlpha=.45;
 CX.fillStyle='rgba(0,0,0,.28)';
 CX.beginPath();CX.ellipse(0,r+3,r*.75,r*.25,0,0,TAU);CX.fill();
 const sq=1+Math.sin(t*7+e.x*.07)*.05;
 CX.scale(1/sq,sq);
 CX.fillStyle=fl?'#fff':e.color;
 CX.beginPath();CX.arc(0,0,r,0,TAU);CX.fill();
 const g=CX.createRadialGradient(-r*.35,-r*.4,r*.05,-r*.35,-r*.4,r*1.4);
 g.addColorStop(0,'rgba(255,255,255,.45)');g.addColorStop(.5,'rgba(255,255,255,.08)');g.addColorStop(1,'rgba(0,0,0,.22)');
 CX.fillStyle=g;CX.beginPath();CX.arc(0,0,r,0,TAU);CX.fill();
 CX.strokeStyle='rgba(0,0,0,.35)';CX.stroke();
 if(e.elite){CX.strokeStyle='#ffd54a';CX.lineWidth=2.5;CX.beginPath();CX.arc(0,0,r+3,0,TAU);CX.stroke();CX.lineWidth=1;}
 const a=Math.atan2(p.y-e.y,p.x-e.x),ex=Math.cos(a)*r*.14,ey=Math.sin(a)*r*.14;
 const eye=(dx,s2)=>{
  CX.fillStyle='#fff';CX.beginPath();CX.arc(dx,-r*.12,s2,0,TAU);CX.fill();
  CX.fillStyle='#222';CX.beginPath();CX.arc(dx+ex*.6,-r*.12+ey*.6,s2*.45,0,TAU);CX.fill();
 };
 const ty=e.type;
 if(ty==='grunt'){
  eye(-r*.32,r*.2);eye(r*.32,r*.2);
  CX.strokeStyle='rgba(0,0,0,.55)';CX.lineWidth=2;
  CX.beginPath();CX.moveTo(-r*.5,-r*.42);CX.lineTo(-r*.14,-r*.3);CX.moveTo(r*.5,-r*.42);CX.lineTo(r*.14,-r*.3);CX.stroke();CX.lineWidth=1;
 }else if(ty==='runner'){
  eye(-r*.3,r*.18);eye(r*.3,r*.18);
  CX.strokeStyle='rgba(255,255,255,.5)';
  CX.beginPath();CX.moveTo(-r*1.5,0);CX.lineTo(-r*1.1,0);CX.moveTo(-r*1.6,r*.3);CX.lineTo(-r*1.15,r*.3);CX.stroke();
 }else if(ty==='tank'){
  eye(-r*.3,r*.22);eye(r*.3,r*.22);
  CX.fillStyle='#546e7a';CX.beginPath();CX.arc(0,-r*.25,r*.85,Math.PI,0);CX.fill();
  CX.fillStyle='#37474f';
  CX.beginPath();CX.arc(-r*.5,-r*.5,2,0,TAU);CX.arc(r*.5,-r*.5,2,0,TAU);CX.fill();
 }else if(ty==='shooter'){
  eye(-r*.3,r*.2);eye(r*.3,r*.2);
  CX.fillStyle='#1b5e20';CX.beginPath();CX.ellipse(0,r*.45,r*.35,r*.2,0,0,TAU);CX.fill();
 }else if(ty==='splitter'){
  eye(-r*.35,r*.15);eye(r*.35,r*.15);
  CX.strokeStyle='rgba(0,0,0,.4)';CX.beginPath();CX.moveTo(0,-r);CX.lineTo(0,r);CX.stroke();
 }else if(ty==='bomber'){
  eye(-r*.3,r*.2);eye(r*.3,r*.2);
  CX.strokeStyle='#5d4037';CX.lineWidth=2;
  CX.beginPath();CX.moveTo(0,-r);CX.quadraticCurveTo(r*.3,-r*1.4,r*.1,-r*1.6);CX.stroke();CX.lineWidth=1;
  CX.fillStyle=Math.sin(t*12)>0?'#ffd54a':'#ff7043';
  CX.beginPath();CX.arc(r*.1,-r*1.6,3,0,TAU);CX.fill();
 }else if(ty==='sniper'){
  CX.fillStyle='#fff';CX.beginPath();CX.arc(ex*.4,ey*.4,r*.42,0,TAU);CX.fill();
  CX.strokeStyle='#880e4f';CX.lineWidth=2;CX.beginPath();CX.arc(ex*.4,ey*.4,r*.42,0,TAU);CX.stroke();CX.lineWidth=1;
  CX.fillStyle='#880e4f';CX.beginPath();CX.arc(ex*.6,ey*.6,r*.16,0,TAU);CX.fill();
 }else if(ty==='charger'){
  eye(-r*.3,r*.2);eye(r*.3,r*.2);
  CX.fillStyle='#d84315';
  CX.beginPath();CX.moveTo(-r*.5,-r*.55);CX.lineTo(-r*.75,-r*1.05);CX.lineTo(-r*.15,-r*.7);CX.closePath();CX.fill();
  CX.beginPath();CX.moveTo(r*.5,-r*.55);CX.lineTo(r*.75,-r*1.05);CX.lineTo(r*.15,-r*.7);CX.closePath();CX.fill();
 }else if(ty==='healer'){
  eye(-r*.3,r*.2);eye(r*.3,r*.2);
  CX.fillStyle='#fff';CX.fillRect(-2.5,r*.15,5,12);CX.fillRect(-6,r*.15+3.5,12,5);
 }else if(ty==='ghost'){
  eye(-r*.3,r*.15);eye(r*.3,r*.15);
  CX.fillStyle='rgba(255,255,255,.7)';CX.beginPath();CX.arc(0,r*.45,r*.25,0,Math.PI);CX.fill();
 }else if(e.boss){
  eye(-r*.35,r*.2);eye(r*.35,r*.2);
  CX.fillStyle='#ffd54a';
  CX.beginPath();CX.moveTo(-r*.6,-r*.75);CX.lineTo(-r*.6,-r*1.1);CX.lineTo(-r*.3,-r*.85);CX.lineTo(0,-r*1.2);CX.lineTo(r*.3,-r*.85);CX.lineTo(r*.6,-r*1.1);CX.lineTo(r*.6,-r*.75);CX.closePath();CX.fill();
  CX.fillStyle='#e53935';CX.beginPath();CX.arc(0,-r*.95,3,0,TAU);CX.fill();
  CX.strokeStyle='#311b92';CX.lineWidth=3;
  CX.beginPath();CX.arc(0,r*.55,r*.35,Math.PI*1.15,Math.PI*1.85);CX.stroke();CX.lineWidth=1;
 }
 CX.restore();
}
function dim(){CX.fillStyle='rgba(12,10,20,.82)';CX.fillRect(0,0,W,H);}
function ct(s,x,y,size,col){
 CX.fillStyle=col||'#fff';
 CX.font=(size>=18?'bold ':'')+size+'px sans-serif';
 CX.textAlign='center';CX.fillText(s,x,y);CX.textAlign='left';
}
function drawHUD(){
 const p=G.player;
 bar(16,14,220,18,p.hp,p.maxhp);
 CX.fillStyle='#fff';CX.font='12px sans-serif';
 CX.fillText(Math.ceil(p.hp)+' / '+p.maxhp,22,27);
 bar(16,38,220,7,p.xp,p.xpNext,'#69f0ae');
 rrect(14,52,84,22,11);CX.fillStyle='rgba(0,0,0,.5)';CX.fill();
 rrect(14.5,52.5,83,21,10);CX.strokeStyle='rgba(255,255,255,.2)';CX.stroke();
 CX.fillStyle='#fff';CX.font='bold 12px sans-serif';CX.textAlign='center';
 CX.fillText('Lv.'+p.level,56,67);CX.textAlign='left';
 rrect(106,52,92,22,11);CX.fillStyle='rgba(0,0,0,.5)';CX.fill();
 rrect(106.5,52.5,91,21,10);CX.strokeStyle='rgba(255,213,74,.4)';CX.stroke();
 drawCoin(120,63,8);
 CX.fillStyle='#ffd54a';CX.font='bold 12px sans-serif';
 CX.fillText(String(p.mat),134,67);
 ct(isBossWave()?(G.endless?'Boss 波 · 击杀Boss!':'最终波 · 击杀Boss!'):('第 '+G.wave+(G.endless?' 波':' / 5 波')+'   '+fmt(G.waveT)),W/2,26,18,'#ffd54a');
 ct(G.diff.emoji+' '+G.diff.name+'难度',W/2,46,12,'#8f89b0');
 ct('☠ '+G.kills,W-56,26,16,'#ef9a9a');
 if(G.endless)ct('♾ 无尽',W-60,46,12,'#b39ddb');
 const PC=['#4fc3f7','#ffb74d','#aed581'];
 players().forEach((pl,i)=>{
  if(i===0)return;
  const yy=H-44-(i-1)*18;
  bar(16,yy,180,12,Math.max(0,pl.hp),pl.maxhp,PC[i-1]);
  CX.fillStyle='#fff';CX.font='bold 10px sans-serif';
  CX.fillText('P'+(i+1)+' '+(pl.hp>0?Math.ceil(pl.hp):'倒地(下波复活)'),22,yy+9);
 });
 drawWeaponBar();
 if(isBossWave()){
  const b=G.enemies.find(e=>e.boss);
  if(b)bar(W/2-160,H-26,320,14,b.hp,b.maxhp,'#b39ddb');
 }
}
function drawWeaponBar(){
 const p=G.player,n=6,size=44,gap=8;
 const x0=(W-(n*size+(n-1)*gap))/2,y0=H-size-26;
 for(let i=0;i<n;i++){
  const x=x0+i*(size+gap),w=p.weapons[i];
  if(w){
   const def=WEAPONS[w.key];
   CX.fillStyle='#2a2740';CX.fillRect(x,y0,size,size);
   CX.strokeStyle=def.color;CX.lineWidth=2;CX.strokeRect(x+1,y0+1,size-2,size-2);CX.lineWidth=1;
   ct(def.emoji,x+size/2,y0+size/2+8,22);
   const cdMax=def.kind==='orb'?0.35:def.cd/(1+p.as/100)/(1+0.1*((w.lv||1)-1));
   const frac=clamp(w.cd/cdMax,0,1);
   if(frac>0.02){CX.fillStyle='rgba(0,0,0,.55)';CX.fillRect(x+1,y0+1,(size-2)*frac,size-2);}
   if(w.lv>1){for(let k=0;k<w.lv;k++){CX.fillStyle='#ffd54a';CX.fillRect(x+size-9-k*7,y0+size-9,5,5);}}
   ct(def.name,x+size/2,y0+size+13,10,'#8f89b0');
  }else{
   rrect(x+.5,y0+.5,size-1,size-1,6);CX.strokeStyle='rgba(255,255,255,.12)';CX.stroke();
   ct('+',x+size/2,y0+size/2+6,16,'rgba(255,255,255,.18)');
  }
 }
}
function drawDiff(){
 CX.fillStyle='#17141f';CX.fillRect(0,0,W,H);
 drawStars();
 ct('选择难度',W/2,100,32,'#ffd54a');
 const c=CHARS[G.charIdx]||CHARS[0];
 ct('角色：'+c.emoji+' '+c.name,W/2,138,15,'#c9c4e8');
 DIFFS.forEach((d,i)=>{
  const x=70+i*215,y=190,w=195,h=240;
  rrect(x,y,w,h,12);CX.fillStyle='#262239';CX.fill();
  CX.strokeStyle=d.color;CX.lineWidth=2;rrect(x+1,y+1,w-2,h-2,11);CX.stroke();CX.lineWidth=1;
  ct(d.emoji,x+w/2,y+66,40);
  ct(d.name,x+w/2,y+106,20,d.color);
  ct(d.desc,x+w/2,y+142,12,'#c9c4e8');
  btn('diff'+i,x+45,y+h-52,105,38,'开始');
 });
 btn('backd',W/2-90,470,180,38,'返回','#333');
 ct('© 洲李子 · 版权所有',W/2,560,12,'#5b5470');
}
function drawPause(){
 dim();
 rrect(W/2-250,140,500,250,14);CX.fillStyle='rgba(20,17,32,.94)';CX.fill();
 CX.strokeStyle='#4a4468';CX.strokeRect(W/2-249.5,140.5,499,249);
 ct('⏸ 已暂停',W/2,200,36,'#ffd54a');
 ct('按 Esc / P 继续',W/2,246,15,'#c9c4e8');
 btn('resume',W/2-190,300,170,48,'继续','#5b54a0');
 btn('savequit',W/2+20,300,170,48,'保存并退出','#8d6e63');
 ct('© 洲李子 · 版权所有',W/2,366,11,'#5b5470');
}
function drawMenu(){
 CX.fillStyle='#17141f';CX.fillRect(0,0,W,H);
 drawStars();
 ct('🥔 土豆幸存者',W/2,150,46,'#ffd54a');
 const mt=performance.now()/1000;
 ct('🥔',W/2,100+Math.sin(mt*2)*6,50);
 ct('一款受《土豆兄弟》启发的轻量 Roguelite 割草生存',W/2,196,16,'#c9c4e8');
 ct('WASD / 方向键移动 · 武器自动开火 · 清完波次进商店购物',W/2,224,14,'#8f89b0');
 ct('经典: 撑过5波击杀Boss获胜 · 无尽: Boss每5波一次，看你能撑多久',W/2,246,14,'#8f89b0');
 if(SAVE.has())btn('cont',W/2-90,272,180,42,'继续上局','#2e7d32');
 btn('start',W/2-190,330,180,50,'开始游戏');
 btn('board',W/2+10,330,180,50,'🏆 排行榜','#4a4468');
 btn('codex',W/2-90,396,180,42,'📖 图鉴','#37474f');
 const rec=REC.load();
 if(rec.runs)ct('战绩: '+rec.runs+' 局 · 胜'+(rec.wins||0)+' · 最佳波次 '+(rec.bestWave||1)+' · 击杀纪录 '+(rec.bestKills||0),W/2,462,14,'#8f89b0');
 ct('© 洲李子 · 版权所有',W/2,566,12,'#5b5470');
}
function drawCharSelect(){
 CX.fillStyle='#17141f';CX.fillRect(0,0,W,H);
 ct('选择你的土豆',W/2,34,26,'#ffd54a');
 CHARS.forEach((c,i)=>{
  const x=6+(i%6)*158,y=52+Math.floor(i/6)*176,w=150,h=162;
  const un=isUnlocked(i);
  CX.fillStyle='#262239';CX.fillRect(x,y,w,h);
  CX.strokeStyle=un?'#5b54a0':'#3a3550';CX.strokeRect(x+.5,y+.5,w-1,h-1);
  ct(c.emoji,x+w/2,y+44,32);
  ct(c.name,x+w/2,y+74,14,'#ffd54a');
  ct(c.desc,x+w/2,y+96,10,'#c9c4e8');
  ct('生命'+c.hp+' 移速'+c.spd,x+w/2,y+114,10,'#8f89b0');
  if(un){
   btn('char'+i,x+25,y+h-34,100,26,'选择');
  }else{
   CX.fillStyle='rgba(12,10,20,.78)';CX.fillRect(x+1,y+1,w-2,h-2);
   ct('🔒',x+w/2,y+60,26);
   ct(c.utxt,x+w/2,y+100,11,'#ffd54a');
  }
 });
}
