'use strict';
function genShop(){
 G.shop={offers:[],reroll:2};
 rollOffers();
}
function rollOffers(){
 const s=G.shop;
 s.offers=[];
 const wk=Object.keys(WEAPONS);
 for(let i=0;i<3;i++){
  const k=pick(wk);
  s.offers.push({kind:'w',key:k,cost:Math.round(WEAPONS[k].cost*(1+0.15*(G.wave-1)))});
 }
 const it=pick(ITEMS);
 let it2=pick(ITEMS);
 while(it2===it)it2=pick(ITEMS);
 s.offers.push({kind:'i',def:it,cost:it.cost});
 s.offers.push({kind:'i',def:it2,cost:it2.cost});
}
function buyOffer(i){
 const p=G.player,o=G.shop.offers[i];
 if(!o||p.mat<o.cost){S.deny();return;}
 if(o.kind==='w'){
  const owned=p.weapons.find(v=>v.key===o.key);
  if(owned){
   if(owned.lv>=3){G.texts.push({x:p.x,y:p.y-24,dmg:'已满级',t:1,hurt:true});S.deny();return;}
   p.mat-=o.cost;owned.lv++;
   G.texts.push({x:p.x,y:p.y-24,dmg:WEAPONS[o.key].name+'→Lv'+owned.lv,t:1});
  }else{
   if(p.weapons.length>=6){G.texts.push({x:p.x,y:p.y-24,dmg:'武器栏已满',t:1,hurt:true});S.deny();return;}
   p.mat-=o.cost;p.weapons.push({key:o.key,cd:0,lv:1});
  }
 }else{
  p.mat-=o.cost;o.def.apply(p);p.items.push(o.def.name);
 }
 G.shop.offers.splice(i,1);
 S.buy();
}
function rerollShop(){
 if(G.player.mat<G.shop.reroll)return;
 G.player.mat-=G.shop.reroll;G.shop.reroll+=1;
 rollOffers();S.click();
}
function nextWave(){
 G.wave++;G.waveT=isBossWave()?0:waveDuration();G.bossSpawned=false;
 G.banner={txt:isBossWave()?'⚔ Boss 波!':'第 '+G.wave+' 波',t:2};
 G.enemies=[];G.bullets=[];G.ebullets=[];G.spawnT=1;
 for(const pl of players()){
  if(pl.hp<=0){pl.hp=Math.ceil(pl.maxhp*.5);G.texts.push({x:pl.x,y:pl.y-24,dmg:'复活!',t:1});}
  else if(pl.hp<pl.maxhp){pl.hp=pl.maxhp;}
 }
 const p=G.player;
 if(p.hp<p.maxhp){
  G.texts.push({x:p.x,y:p.y-24,dmg:'回满血!',t:1});
  S.heal();
 }
 S.wave();
 G.mode='play';
 SAVE.save();
}
