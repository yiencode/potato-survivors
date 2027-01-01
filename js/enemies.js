'use strict';
function spawnEnemy(type,fx,fy){
 const d=ETYPES[type],p=G.player;
 let x,y;
 if(fx!==undefined){x=fx;y=fy;}
 else{let tries=0;do{x=rnd(40,AR.w-40);y=rnd(40,AR.h-40);tries++;}
 while(dist(x,y,p.x,p.y)<260&&tries<30);}
 const s=(1+0.35*(G.wave-1))*G.diff.hp;
 const elite=!d.boss&&G.wave>=3&&Math.random()<.1;
 G.enemies.push({type,x,y,r:elite?d.r*1.25:d.r,hp:d.hp*s*(elite?2.2:1),maxhp:d.hp*s*(elite?2.2:1),
  spd:d.spd+rnd(-8,8),
  dmg:d.dmg*(1+0.18*(G.wave-1))*G.diff.dmg*(elite?1.4:1),color:d.color,mat:d.mat*(elite?3:1),xp:d.xp*(elite?2:1),
  ranged:!!d.ranged,boss:!!d.boss,split:!!d.split,bomb:!!d.bomb,sniper:!!d.sniper,elite:!!elite,
  hitCd:0,shootCd:rnd(1,2.5),flash:0});
}
function wavePool(){
 const w=G.wave;
 if(w<=1)return['grunt'];
 if(w===2)return['grunt','grunt','runner'];
 if(w===3)return['grunt','runner','tank','shooter','splitter'];
 return['grunt','runner','runner','tank','shooter','shooter','splitter','bomber','sniper','charger','healer','ghost'];
}
function updateWave(dt){
 G.spawnT-=dt;
 if(isBossWave()){
  if(!G.bossSpawned){G.bossSpawned=true;spawnEnemy('boss');S.bossHorn();}
  if(G.spawnT<=0){G.spawnT=2.2*G.diff.spawn;spawnEnemy(pick(wavePool()));}
  return;
 }
 G.waveT-=dt;
 const rush=G.endless?Math.max(.5,1-G.wave*.02):1;
 const iv=Math.max(.3,1.4-0.18*G.wave)*G.diff.spawn*rush;
 if(G.spawnT<=0){G.spawnT=iv;const n=1+(G.wave>=3?1:0)+(G.endless&&G.wave>=8?1:0);
  for(let i=0;i<n;i++)spawnEnemy(pick(wavePool()));}
 if(G.waveT<=0){endWave();return;}
}
function endWave(){
 if(!G.endless&&G.wave>=5){G.mode='win';S.win();SAVE.save();return;}
 genShop();G.mode='shop';SAVE.save();
}
function updateEnemies(dt){
 for(const e of G.enemies){
  const p=nearestP(e.x,e.y);
  e.hitCd-=dt;e.flash-=dt;
  if(e.type==='charger'){
   e.dashT=(e.dashT===undefined?rnd(1,2.5):e.dashT)-dt;
   if(e.dashT<=0&&!e.dashing){e.dashing=true;e.dashUntil=.35;e.dashT=rnd(2,3.5);}
   if(e.dashing){e.dashUntil-=dt;if(e.dashUntil<=0)e.dashing=false;}
  }
  if(e.type==='healer'){
   e.healT=(e.healT===undefined?2:e.healT)-dt;
   if(e.healT<=0){e.healT=2;
    for(const o of G.enemies)if(o!==e&&!o.dead&&dist(e.x,e.y,o.x,o.y)<130)o.hp=Math.min(o.maxhp,o.hp+4);
   }
  }
  if(e.type==='ghost'){
   e.phaseT=(e.phaseT===undefined?3:e.phaseT)-dt;
   if(e.phaseT<=0){e.phasing=!e.phasing;e.phaseT=e.phasing?1:2.5;}
  }
  const d=dist(e.x,e.y,p.x,p.y)||1;
  const rr=e.sniper?620:380;
  const spd=e.spd*(e.dashing?4:1);
  if(e.ranged&&d<rr){
   e.shootCd-=dt;
   if(e.shootCd<=0){e.shootCd=e.sniper?3.2:2.2;
    const bsp=e.sniper?380:220;
    G.ebullets.push({x:e.x,y:e.y,vx:(p.x-e.x)/d*bsp,vy:(p.y-e.y)/d*bsp,dmg:e.dmg,life:3});
    S.eshot();}
   if(d>200){e.x+=(p.x-e.x)/d*spd*dt;e.y+=(p.y-e.y)/d*spd*dt;}
  }else{
   e.x+=(p.x-e.x)/d*spd*dt;e.y+=(p.y-e.y)/d*spd*dt;
  }
  for(const o of G.enemies){
   if(o===e)continue;
   const dd=dist(e.x,e.y,o.x,o.y),m=e.r+o.r;
   if(dd<m&&dd>0){e.x+=(e.x-o.x)/dd*(m-dd)*.5;e.y+=(e.y-o.y)/dd*(m-dd)*.5;}
  }
  e.x=clamp(e.x,e.r,AR.w-e.r);e.y=clamp(e.y,e.r,AR.h-e.r);
  const dp=dist(e.x,e.y,p.x,p.y);
  if(dp<e.r+p.r&&e.hitCd<=0){e.hitCd=.6;hurtP(p,e.dmg,e);}
 }
 for(const pl of players()){
 for(const w of pl.weapons){
  const def=WEAPONS[w.key];
  if(def.kind!=='orb')continue;
  w.cd-=dt;
  if(w.cd<=0){w.cd=.35;
   const rng=def.range*(1+pl.rng/100);
   for(const e of G.enemies){
    if(dist(e.x,e.y,pl.x,pl.y)<rng+e.r)hurtEnemy(e,def.dmg*(1+pl.dmg/100)*(1+0.3*((w.lv||1)-1)));
   }
   S.orb();
  }
 }
 }
}
