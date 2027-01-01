'use strict';
function spawnEnemy(type,fx,fy){
 const d=ETYPES[type],p=G.player;
 let x,y;
 if(fx!==undefined){x=fx;y=fy;}
 else{let tries=0;do{x=rnd(40,AR.w-40);y=rnd(40,AR.h-40);tries++;}
 while(dist(x,y,p.x,p.y)<260&&tries<30);}
 const s=(1+0.35*(G.wave-1))*G.diff.hp;
 G.enemies.push({type,x,y,r:d.r,hp:d.hp*s,maxhp:d.hp*s,spd:d.spd+rnd(-8,8),
  dmg:d.dmg*(1+0.18*(G.wave-1))*G.diff.dmg,color:d.color,mat:d.mat,xp:d.xp,
  ranged:!!d.ranged,boss:!!d.boss,split:!!d.split,bomb:!!d.bomb,sniper:!!d.sniper,
  hitCd:0,shootCd:rnd(1,2.5),flash:0});
}
function wavePool(){
 const w=G.wave;
 if(w<=1)return['grunt'];
 if(w===2)return['grunt','grunt','runner'];
 if(w===3)return['grunt','runner','tank','shooter','splitter'];
 return['grunt','runner','runner','tank','shooter','shooter','splitter','bomber','sniper'];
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
 const p=G.player;
 for(const e of G.enemies){
  e.hitCd-=dt;e.flash-=dt;
  const d=dist(e.x,e.y,p.x,p.y)||1;
  const rr=e.sniper?620:380;
  if(e.ranged&&d<rr){
   e.shootCd-=dt;
   if(e.shootCd<=0){e.shootCd=e.sniper?3.2:2.2;
    const bsp=e.sniper?380:220;
    G.ebullets.push({x:e.x,y:e.y,vx:(p.x-e.x)/d*bsp,vy:(p.y-e.y)/d*bsp,dmg:e.dmg,life:3});
    S.eshot();}
   if(d>200){e.x+=(p.x-e.x)/d*e.spd*dt;e.y+=(p.y-e.y)/d*e.spd*dt;}
  }else{
   e.x+=(p.x-e.x)/d*e.spd*dt;e.y+=(p.y-e.y)/d*e.spd*dt;
  }
  for(const o of G.enemies){
   if(o===e)continue;
   const dd=dist(e.x,e.y,o.x,o.y),m=e.r+o.r;
   if(dd<m&&dd>0){e.x+=(e.x-o.x)/dd*(m-dd)*.5;e.y+=(e.y-o.y)/dd*(m-dd)*.5;}
  }
  if(d<e.r+p.r&&e.hitCd<=0){e.hitCd=.6;hurtPlayer(e.dmg,e);}
 }
 for(const w of p.weapons){
  const def=WEAPONS[w.key];
  if(def.kind!=='orb')continue;
  w.cd-=dt;
  if(w.cd<=0){w.cd=.35;
   const rng=def.range*(1+p.rng/100);
   for(const e of G.enemies){
    if(dist(e.x,e.y,p.x,p.y)<rng+e.r)hurtEnemy(e,def.dmg*(1+p.dmg/100)*(1+0.3*((w.lv||1)-1)));
   }
   S.orb();
  }
 }
}
