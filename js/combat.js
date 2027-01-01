'use strict';
function players(){
 const a=[G.player];
 if(G.player2)a.push(G.player2);
 if(G.player3)a.push(G.player3);
 if(G.player4)a.push(G.player4);
 return a;
}
function nearestP(x,y){
 let best=G.player,bd=1e9;
 for(const p of players()){if(p.hp<=0)continue;const d=dist(x,y,p.x,p.y);if(d<bd){bd=d;best=p;}}
 return best;
}
function hurtEnemy(e,dmg){
 const p=G.player;
 const crit=Math.random()*100<p.crit;
 if(crit)dmg*=(p.critMul||2);
 e.hp-=dmg;e.flash=.1;S.hit();
 if(e.hp>0&&p.exec>0&&e.hp<e.maxhp*Math.min(.4,.2+p.exec)){e.hp=0;}
 else if(e.hp>0&&p.knock>0){const a=Math.atan2(e.y-p.y,e.x-p.x);e.x+=Math.cos(a)*16*p.knock;e.y+=Math.sin(a)*16*p.knock;}
 G.texts.push({x:e.x+rnd(-8,8),y:e.y-e.r,dmg:Math.round(dmg),t:.7,crit});
 if(e.hp<=0)killEnemy(e);
}
function killEnemy(e){
 e.dead=true;G.kills++;
 const p=G.player;
 if(p.leech>0)p.hp=Math.min(p.maxhp,p.hp+p.leech);
 if(e.split){
  spawnEnemy('runner',e.x+rnd(-16,16),e.y+rnd(-16,16));
  spawnEnemy('runner',e.x+rnd(-16,16),e.y+rnd(-16,16));
 }
 if(e.bomb){
  G.booms.push({x:e.x,y:e.y,r:85,t:.35});
  const bp=nearestP(e.x,e.y);
  if(dist(e.x,e.y,bp.x,bp.y)<85)hurtP(bp,e.dmg*2);
 }
 G.gems.push({x:e.x,y:e.y,v:e.xp});
 const n=e.boss?6:ri(1,2);
 for(let i=0;i<n;i++)G.mats.push({x:e.x+rnd(-14,14),y:e.y+rnd(-14,14),
  v:Math.max(1,Math.round(e.mat/n*(1+p.luck*.1)*p.matMul*G.diff.mat))});
 G.shake=Math.min(8,G.shake+(e.boss?8:2));
 e.boss?S.bossKill():S.kill();
 if(e.boss){if(G.endless)endWave();else G.mode='win';}
}
function hurtPlayer(dmg,src){hurtP(G.player,dmg,src);}
function hurtP(p,dmg,src){
 if(p.iframe>0)return;
 if(p.dodge>0&&Math.random()<p.dodge){
  G.texts.push({x:p.x,y:p.y-20,dmg:'闪避!',t:.7});
  return;
 }
 dmg*=Math.max(.2,1-p.armor/100);
 p.iframe=.5;p.hp-=dmg;G.shake=6;
 G.texts.push({x:p.x,y:p.y-20,dmg:Math.round(dmg),t:.7,hurt:true});
 S.hurt();
 if(p.thorns>0&&src&&!src.dead)hurtEnemy(src,p.thorns);
 if(p.hp<=0){
  p.hp=0;
  if(G.player2&&players().some(q=>q!==p&&q.hp>0))G.texts.push({x:p.x,y:p.y-36,dmg:'倒地! 下一波复活',t:1.2});
  else{G.mode='dead';S.lose();}
 }
}
function updateWeapons(dt){
 for(const p of players()){
 for(const w of p.weapons){
  const def=WEAPONS[w.key];
  if(def.kind!=='gun')continue;
  w.cd-=dt;
  if(w.cd>0)continue;
  const rng=def.range*(1+p.rng/100);
  let best=null,bd=rng;
  for(const e of G.enemies){const d=dist(e.x,e.y,p.x,p.y);if(d<bd){bd=d;best=e;}}
  if(!best)continue;
  w.cd=def.cd/(1+p.as/100)/(1+0.1*((w.lv||1)-1));
  const base=Math.atan2(best.y-p.y,best.x-p.x);
  const bAOE=(def.aoe||0)+((p.bomb>0&&Math.random()<p.bomb)?50:0);
  for(let i=0;i<def.count;i++){
   const a=base+(def.count>1?rnd(-def.spread,def.spread):rnd(-def.spread,def.spread)*.5);
   G.bullets.push({x:p.x,y:p.y,vx:Math.cos(a)*def.bs,vy:Math.sin(a)*def.bs,
    dmg:def.dmg*(1+p.dmg/100)*(1+0.3*((w.lv||1)-1)),life:rng/def.bs,color:def.color,
    pierce:(def.pierce||0)+p.pierce,hit:[],aoe:bAOE,r:bAOE?6:4});
  }
  S.shot(def.key);
 }
 }
}
function updateBullets(dt){
 const p=G.player;
 for(const b of G.bullets){
  b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;
  for(const e of G.enemies){
   if(e.phasing)continue;
   if(!e.dead&&!b.hit.includes(e)&&dist(b.x,b.y,e.x,e.y)<e.r+4){
    b.hit.push(e);
    if(b.aoe>0){
     G.booms.push({x:b.x,y:b.y,r:b.aoe,t:.3});S.explode();
     for(const o of G.enemies){if(!o.dead&&dist(o.x,o.y,b.x,b.y)<b.aoe+o.r)hurtEnemy(o,b.dmg);}
     b.life=0;break;
    }
    hurtEnemy(e,b.dmg);
    if(b.pierce>0){b.pierce--;}
    else{b.life=0;break;}
   }
  }
 }
 G.bullets=G.bullets.filter(b=>b.life>0);
 for(const b of G.ebullets){
  b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;
  const tp=nearestP(b.x,b.y);
  if(dist(b.x,b.y,tp.x,tp.y)<tp.r+4&&tp.iframe<=0){b.life=0;hurtP(tp,b.dmg);}
 }
 G.ebullets=G.ebullets.filter(b=>b.life>0);
 for(const b of G.booms)b.t-=dt;
 G.booms=G.booms.filter(b=>b.t>0);
 G.enemies=G.enemies.filter(e=>!e.dead);
}
