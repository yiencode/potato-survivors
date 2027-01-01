'use strict';
function padVec(gp){
 let x=(gp.axes&&gp.axes[0])||0,y=(gp.axes&&gp.axes[1])||0;
 const b=i=>gp.buttons&&gp.buttons[i]&&gp.buttons[i].pressed;
 if(b(14))x=-1;if(b(15))x=1;if(b(12))y=-1;if(b(13))y=1;
 if(Math.hypot(x,y)<.25){x=0;y=0;}
 return{x,y};
}
function activePads(){
 try{
  const gs=(typeof navigator!=='undefined'&&navigator.getGamepads)?navigator.getGamepads():[];
  return Array.from(gs).filter(g=>g&&g.connected);
 }catch(e){return[];}
}
function updatePlayer(dt){
 const ps=players(),pads=activePads();
 ps.forEach((pl,idx)=>{
  pl.iframe-=dt;
  if(pl.regen>0)pl.hp=Math.min(pl.maxhp,pl.hp+pl.regen*dt);
  let dx=0,dy=0;
  if(idx===0){
   if(keys['w'])dy--;if(keys['s'])dy++;if(keys['a'])dx--;if(keys['d'])dx++;
   if(ps.length===1){if(keys['arrowup'])dy--;if(keys['arrowdown'])dy++;if(keys['arrowleft'])dx--;if(keys['arrowright'])dx++;}
  }else if(idx===1){
   if(keys['arrowup'])dy--;if(keys['arrowdown'])dy++;if(keys['arrowleft'])dx--;if(keys['arrowright'])dx++;
  }else if(idx===2){
   if(keys['i'])dy--;if(keys['k'])dy++;if(keys['j'])dx--;if(keys['l'])dx++;
  }else{
   if(keys['8'])dy--;if(keys['5'])dy++;if(keys['4'])dx--;if(keys['6'])dx++;
  }
  const pad=pads[idx];
  if(pad){const v=padVec(pad);dx+=v.x;dy+=v.y;}
  if(dx||dy){const m=Math.hypot(dx,dy);pl.x+=dx/m*pl.msp*dt;pl.y+=dy/m*pl.msp*dt;}
  pl.moving=!!(dx||dy);
  pl.x=clamp(pl.x,pl.r,AR.w-pl.r);pl.y=clamp(pl.y,pl.r,AR.h-pl.r);
 });
 const p=G.player;
 const mag=70+p.luck*15+p.magnet;
 for(const g of G.gems){
  const d=dist(g.x,g.y,p.x,p.y)||1;
  if(d<mag){g.x+=(p.x-g.x)/d*340*dt;g.y+=(p.y-g.y)/d*340*dt;}
  if(d<18){g.dead=true;S.gem();gainXP(g.v);}
 }
 for(const m of G.mats){
  const d=dist(m.x,m.y,p.x,p.y)||1;
  if(d<mag){m.x+=(p.x-m.x)/d*340*dt;m.y+=(p.y-m.y)/d*340*dt;}
  if(d<18){m.dead=true;p.mat+=m.v;S.mat();}
 }
 G.gems=G.gems.filter(g=>!g.dead);
 G.mats=G.mats.filter(m=>!m.dead);
 for(const t of G.texts)t.t-=dt;
 G.texts=G.texts.filter(t=>t.t>0);
 G.shake=Math.max(0,G.shake-dt*20);
}
function gainXP(v){
 const p=G.player;p.xp+=v*(p.xpMul||1);
 while(p.xp>=p.xpNext){
  p.xp-=p.xpNext;p.level++;p.xpNext=4+p.level*5;
  G.cards=[pick(ITEMS)];
  while(G.cards.length<3){const it=pick(ITEMS);if(!G.cards.includes(it))G.cards.push(it);}
  G.mode='levelup';S.levelup();
 }
}
function applyCard(i){
 if(!G.cards||!G.cards[i])return;
 G.cards[i].apply(G.player);
 for(const pl of players())if(pl!==G.player)G.cards[i].apply(pl);
 G.cards=null;
 G.mode='play';
}
