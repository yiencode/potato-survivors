'use strict';
function updatePlayer(dt){
 const p=G.player;
 p.iframe-=dt;
 if(p.regen>0)p.hp=Math.min(p.maxhp,p.hp+p.regen*dt);
 let dx=0,dy=0;
 if(keys['w']||keys['arrowup'])dy--;
 if(keys['s']||keys['arrowdown'])dy++;
 if(keys['a']||keys['arrowleft'])dx--;
 if(keys['d']||keys['arrowright'])dx++;
 if(dx||dy){const m=Math.hypot(dx,dy);p.x+=dx/m*p.msp*dt;p.y+=dy/m*p.msp*dt;}
 p.moving=!!(dx||dy);
 p.x=clamp(p.x,p.r,AR.w-p.r);p.y=clamp(p.y,p.r,AR.h-p.r);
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
 G.cards=null;
 G.mode='play';
}
