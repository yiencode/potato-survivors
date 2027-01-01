'use strict';
const keys={};
addEventListener('keydown',e=>{
 const k=e.key.toLowerCase();
 keys[k]=true;
 AU.resume();
 if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault();
 if(G.paused){
  if(k==='escape'||k==='p'||k==='enter'||k===' '){G.paused=false;AU.resume();S.click();}
  return;
 }
 if(k==='escape'||k==='p'){
  if(G.mode==='play'){G.paused=true;AU.suspend();S.click();}
  return;
 }
 if(G.mode==='menu'&&(k==='enter'||k===' '))G.mode='mode';
 else if((G.mode==='mode'||G.mode==='board'||G.mode==='diff'||G.mode==='codex')&&k==='escape')G.mode=G.mode==='diff'?'mode':'menu';
 else if(G.mode==='codex'&&k==='arrowleft')CODEX.page=Math.max(0,CODEX.page-1);
 else if(G.mode==='codex'&&k==='arrowright')CODEX.page=Math.min(codexPages()-1,CODEX.page+1);
 else if(G.mode==='char'){
  const col=(G.charIdx||0)%6,row=Math.floor((G.charIdx||0)/6);
  if(k==='arrowleft')G.charIdx=row*6+Math.max(0,col-1);
  else if(k==='arrowright')G.charIdx=row*6+Math.min(5,col+1);
  else if(k==='arrowup')G.charIdx=Math.max(0,row-1)*6+col;
  else if(k==='arrowdown')G.charIdx=Math.min(2,row+1)*6+col;
  else if(k==='enter'){if(isUnlocked(G.charIdx))G.mode='diff';}
  else if(k==='escape')G.mode='mode';
 }
 else if(G.mode==='levelup'&&['1','2','3'].includes(k))applyCard(+k-1);
 else if(G.mode==='shop'&&k==='enter')nextWave();
 else if((G.mode==='dead'||G.mode==='win')&&k==='enter')G.mode='menu';
 else if(k==='m'){AU.mute(!AU.muted);}
 else if(k==='f'){
  if(document.fullscreenElement)document.exitFullscreen();
  else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>{});
 }
});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false;});
CV.addEventListener('click',e=>{
 AU.resume();
 const r=CV.getBoundingClientRect();
 const mx=(e.clientX-r.left)*W/r.width,my=(e.clientY-r.top)*H/r.height;
 for(const b of G.buttons){
  if(mx>=b.x&&mx<=b.x+b.w&&my>=b.y&&my<=b.y+b.h){handleBtn(b.id);break;}
 }
});
CV.addEventListener('mousemove',e=>{
 const r=CV.getBoundingClientRect();
 G.mx=(e.clientX-r.left)*W/r.width;G.my=(e.clientY-r.top)*H/r.height;
});
function handleBtn(id){
 S.click();
 if(id==='start')G.mode='mode';
 else if(id==='mode0'){G.endless=false;G.mode='char';}
 else if(id==='mode1'){G.endless=true;G.mode='char';}
 else if(id==='board')G.mode='board';
 else if(id==='codex')G.mode='codex';
 else if(id.startsWith('codexT')){CODEX.tab=+id.slice(6);CODEX.page=0;}
 else if(id==='codexPrev')CODEX.page=Math.max(0,CODEX.page-1);
 else if(id==='codexNext')CODEX.page=Math.min(codexPages()-1,CODEX.page+1);
 else if(id==='backx')G.mode='menu';
 else if(id==='backm'||id==='backb')G.mode='menu';
 else if(id==='pcount'){G.pcount=(G.pcount||1)%4+1;}
 else if(id==='backd')G.mode='mode';
 else if(id==='clearb'){REC.clearBoard();S.click();}
 else if(id==='cont'){if(SAVE.load())G.paused=false;else G.mode='menu';}
 else if(id==='resume')G.paused=false;
 else if(id==='savequit'){SAVE.save();G.paused=false;G.mode='menu';}
 else if(id.startsWith('char')){const ci=+id.slice(4);if(isUnlocked(ci)){G.charIdx=ci;G.mode='diff';}}
 else if(id.startsWith('diff'))newRun(G.charIdx,+id.slice(4),G.endless);
 else if(id.startsWith('card'))applyCard(+id.slice(4));
 else if(id.startsWith('buy'))buyOffer(+id.slice(3));
 else if(id==='reroll')rerollShop();
 else if(id==='next')nextWave();
 else if(id==='menu')G.mode='menu';
}
function padConfirm(){
 if(G.paused){G.paused=false;AU.resume();return;}
 if(G.mode==='menu')G.mode='mode';
 else if(G.mode==='shop')nextWave();
 else if(G.mode==='levelup')applyCard(0);
 else if(G.mode==='dead'||G.mode==='win')G.mode='menu';
}
function pollPads(){
 G.padPrev=G.padPrev||[];
 const pads=activePads();
 pads.forEach((gp,i)=>{
  const a=!!(gp.buttons[0]&&gp.buttons[0].pressed),st=!!(gp.buttons[9]&&gp.buttons[9].pressed);
  const pv=G.padPrev[i]||{};
  if(a&&!pv.a)padConfirm();
  if(st&&!pv.st&&G.mode==='play'){G.paused=!G.paused;G.paused?AU.suspend():AU.resume();S.click();}
  G.padPrev[i]={a,st};
 });
}
let last=performance.now();
let prevMode=G.mode;
function fitCanvas(){
 const iw=(typeof innerWidth!=='undefined')?innerWidth:960;
 const ih=(typeof innerHeight!=='undefined')?innerHeight:600;
 const dpr=(typeof devicePixelRatio!=='undefined'&&devicePixelRatio)||1;
 const kk=Math.min(Math.min(iw/W,ih/H)*dpr,3);
 CV.width=Math.round(W*kk);CV.height=Math.round(H*kk);
 if(typeof window!=='undefined')window.__SCALE=kk;
}
fitCanvas();
if(typeof window!=='undefined'){
 window.addEventListener('resize',fitCanvas);
 window.addEventListener('blur',()=>{
  if(G.mode==='play'&&!G.paused){G.paused=true;AU.suspend();}
 });
}
function loop(now){
 const dt=Math.min(.05,(now-last)/1000);
 last=now;
 MUSIC.set(G.mode==='play'?(G.wave>=5?'boss':'battle')
  :(G.mode==='shop'||G.mode==='levelup')?'shop'
  :(G.mode==='menu'||G.mode==='mode'||G.mode==='board'||G.mode==='codex'||G.mode==='char'||G.mode==='diff')?'menu':null);
 if(G.mode!==prevMode){
  if(prevMode==='play'&&(G.mode==='win'||G.mode==='dead')){REC.bump(G.mode==='win',G.wave,G.kills);SAVE.clear();}
  prevMode=G.mode;
 }
 if(G.mode==='play'&&!G.paused){
  if(G.banner&&G.banner.t>0)G.banner.t-=dt;
  updateWave(dt);updatePlayer(dt);updateWeapons(dt);updateEnemies(dt);updateBullets(dt);
  R3.frame(dt);
 }else if(G.mode==='menu'&&R3.active)R3.menuFrame(now/1000);
 pollPads();
 draw();
 requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
