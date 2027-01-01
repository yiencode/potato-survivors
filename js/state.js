'use strict';
const CV=document.getElementById('c'),CX=CV.getContext('2d');
const W=960,H=600,AR={w:1700,h:1200};
const CHARS=[
 {name:'普通土豆',emoji:'🥔',desc:'标准配置，无短板',hp:32,spd:175,dmg:0,as:0,rng:0,crit:5,luck:0,mat:0,start:'pistol'},
 {name:'疾风土豆',emoji:'💨',desc:'+30%移速 +10%伤害，脆皮',hp:24,spd:225,dmg:10,as:0,rng:0,crit:5,luck:0,mat:0,start:'smg'},
 {name:'铁壳土豆',emoji:'🛡️',desc:'+50%生命，慢但硬',hp:50,spd:145,dmg:0,as:-10,rng:0,crit:0,luck:0,mat:10,start:'pistol'},
 {name:'幸运土豆',emoji:'🍀',desc:'幸运+30，掉落更肥，血薄',hp:26,spd:175,dmg:0,as:0,rng:0,crit:5,luck:30,mat:0,start:'pistol',unlock:{k:'runs',v:5},utxt:'累计5局解锁'},
 {name:'神枪土豆',emoji:'🎯',desc:'射程+35 暴击+15，脆皮',hp:26,spd:160,dmg:0,as:0,rng:35,crit:15,luck:0,mat:0,start:'sniper',unlock:{k:'bestWave',v:4},utxt:'到达第4波解锁'},
 {name:'烈焰土豆',emoji:'🔥',desc:'+25%伤害 +10%攻速，脆皮',hp:22,spd:180,dmg:25,as:10,rng:0,crit:5,luck:0,mat:0,start:'flamer',unlock:{k:'totalKills',v:300},utxt:'累计300击杀解锁'},
 {name:'黄金土豆',emoji:'💰',desc:'开局+30材料，慢但富',hp:30,spd:150,dmg:0,as:0,rng:0,crit:5,luck:10,mat:30,start:'pistol',unlock:{k:'wins',v:1},utxt:'首次胜利解锁'},
 {name:'伯爵土豆',emoji:'🧛',desc:'每次击杀回1血',hp:26,spd:170,dmg:0,as:0,rng:0,crit:5,luck:0,mat:0,start:'pistol',leech:1,unlock:{k:'bestDiff',v:2},utxt:'困难难度获胜解锁'},
 {name:'雷鸣土豆',emoji:'⚡',desc:'+25%攻速，脆皮',hp:24,spd:190,dmg:0,as:25,rng:0,crit:5,luck:0,mat:0,start:'smg',unlock:{k:'bestKills',v:100},utxt:'单局100击杀解锁'},
 {name:'狂人土豆',emoji:'💣',desc:'20%命中爆炸',hp:28,spd:170,dmg:0,as:0,rng:0,crit:5,luck:0,mat:0,start:'rocket',bomb:.2,unlock:{k:'bestWave',v:6},utxt:'无尽到达第6波解锁'},
 {name:'岩石土豆',emoji:'🗿',desc:'减商20%，慢但硬',hp:44,spd:140,dmg:0,as:-5,rng:0,crit:0,luck:0,mat:5,start:'pistol',armor:20,unlock:{k:'totalKills',v:1000},utxt:'累计1000击杀解锁'},
 {name:'冰晶土豆',emoji:'🧊',desc:'强力击退敌人',hp:30,spd:165,dmg:0,as:0,rng:0,crit:5,luck:0,mat:0,start:'pistol',knock:2,unlock:{k:'bestDiff',v:3},utxt:'噩梦难度获胜解锁'},
 {name:'仙人掌土豆',emoji:'🌵',desc:'蒺棘+15 减商+10',hp:30,spd:160,dmg:0,as:0,rng:0,crit:5,luck:0,mat:0,start:'pistol',thorns:15,armor:10,unlock:{k:'totalKills',v:500},utxt:'累计500击杀解锁'},
 {name:'法师土豆',emoji:'🧙',desc:'+30%经验 +10%暴击',hp:24,spd:170,dmg:0,as:0,rng:0,crit:10,luck:0,mat:0,start:'pistol',xpBonus:.3,unlock:{k:'bestDiff',v:2},utxt:'困难难度获胜解锁'},
 {name:'幽灵土豆',emoji:'👻',desc:'+15%闪避 高速',hp:24,spd:200,dmg:0,as:0,rng:0,crit:5,luck:0,mat:0,start:'pistol',dodgeB:.15,unlock:{k:'bestDiff',v:3},utxt:'噩梦难度获胜解锁'},
 {name:'赌徒土豆',emoji:'🎲',desc:'30%暴击 20幸运 很脆',hp:20,spd:175,dmg:0,as:0,rng:0,crit:30,luck:20,mat:0,start:'pistol',unlock:{k:'runs',v:20},utxt:'累计20局解锁'},
 {name:'绅士土豆',emoji:'🎩',desc:'材料获取+50%',hp:28,spd:165,dmg:0,as:0,rng:0,crit:5,luck:5,mat:0,start:'pistol',matB:1.5,unlock:{k:'runs',v:15},utxt:'累计15局解锁'},
 {name:'龙土豆',emoji:'🐉',desc:'+15%伤害 +15减伤',hp:38,spd:150,dmg:15,as:0,rng:0,crit:5,luck:0,mat:0,start:'pistol',armor:15,unlock:{k:'totalKills',v:2000},utxt:'累计2000击杀解锁'},
];
function isUnlocked(ci){
 const c=CHARS[ci];
 if(!c||!c.unlock)return true;
 const r=REC.load();
 return (r[c.unlock.k]||0)>=c.unlock.v;
}
const WEAPONS={
 pistol:{name:'土豆手枪',emoji:'🔫',cost:10,cd:.55,dmg:9,bs:430,count:1,spread:0,range:340,color:'#ffd54a',kind:'gun',desc:'稳定的单发手枪'},
 smg:{name:'豌豆冲锋枪',emoji:'🔫',cost:28,cd:.15,dmg:4,bs:470,count:1,spread:.22,range:300,color:'#4fc3f7',kind:'gun',desc:'射速快，精度差'},
 shotgun:{name:'烧烤架',emoji:'💥',cost:40,cd:.9,dmg:6,bs:400,count:5,spread:.55,range:260,color:'#ff8a65',kind:'gun',desc:'一次喷出5颗弹丸'},
 orb:{name:'环绕土豆',emoji:'🌀',cost:34,dmg:12,range:95,color:'#ba68c8',kind:'orb',desc:'近身环绕弹幕'},
 sniper:{name:'土豆狙击枪',emoji:'🎯',cost:45,cd:1.4,dmg:40,bs:720,count:1,spread:0,range:520,color:'#eceff1',kind:'gun',desc:'高伤害远程慢射速'},
 laser:{name:'激光笔',emoji:'🔦',cost:42,cd:.5,dmg:7,bs:640,count:1,spread:0,range:420,pierce:2,color:'#00e5ff',kind:'gun',desc:'穿透2个敌人'},
 rocket:{name:'土豆火箭筒',emoji:'🚀',cost:50,cd:1.25,dmg:25,bs:300,count:1,spread:.05,range:380,aoe:70,color:'#ff7043',kind:'gun',desc:'命中爆炸范围伤害'},
 flamer:{name:'喷火土豆',emoji:'🔥',cost:30,cd:.09,dmg:3,bs:330,count:1,spread:.5,range:170,color:'#ffa726',kind:'gun',desc:'近距离高射速喷射'},
 minigun:{name:'迷你机枪',emoji:'🤖',cost:46,cd:.07,dmg:3,bs:520,count:1,spread:.3,range:340,color:'#90caf9',kind:'gun',desc:'疯狂射速'},
 crossbow:{name:'弩炮',emoji:'🏹',cost:38,cd:.75,dmg:16,bs:620,count:1,spread:0,range:460,pierce:4,color:'#a1887f',kind:'gun',desc:'穿透4个敌人'},
 mortar:{name:'迫击炮',emoji:'💣',cost:52,cd:1.9,dmg:38,bs:230,count:1,spread:.02,range:420,aoe:95,color:'#8d6e63',kind:'gun',desc:'超大范围爆炸'},
 guitar:{name:'吉他',emoji:'🎸',cost:40,cd:.8,dmg:5,bs:450,count:7,spread:.8,range:320,color:'#f06292',kind:'gun',desc:'七音符扇形弹幕'},
 thunder:{name:'雷霆法杖',emoji:'⚡',cost:44,cd:.35,dmg:8,bs:700,count:1,spread:0,range:440,pierce:2,color:'#fff59d',kind:'gun',desc:'高速闪电穿透弹'},
 burst:{name:'螺栓步枪',emoji:'🔩',cost:36,cd:.6,dmg:5,bs:480,count:3,spread:.14,range:360,color:'#b0bec5',kind:'gun',desc:'三连发步枪'},
};
const ITEMS=[
 {name:'辣椒粉',emoji:'🌶️',desc:'+15% 伤害',cost:22,apply:p=>p.dmg+=15},
 {name:'浓缩咖啡',emoji:'☕',desc:'+15% 攻速',cost:22,apply:p=>p.as+=15},
 {name:'跑鞋',emoji:'👟',desc:'+12% 移速',cost:20,apply:p=>p.msp*=1.12},
 {name:'厚土豆皮',emoji:'🥔',desc:'+12 最大生命',cost:24,apply:p=>{p.maxhp+=12;p.hp+=12;}},
 {name:'瞄准镜',emoji:'🔭',desc:'+20% 射程',cost:20,apply:p=>p.rng+=20},
 {name:'幸运硬币',emoji:'🪙',desc:'+2 幸运(拾取与掉落)',cost:26,apply:p=>p.luck+=2},
 {name:'再生芽',emoji:'🌱',desc:'每秒回复1生命',cost:28,apply:p=>p.regen+=1},
 {name:'磨刀石',emoji:'🪨',desc:'+10% 暴击率',cost:24,apply:p=>p.crit+=10},
 {name:'铁板甲',emoji:'🛡️',desc:'+15% 伤害减免',cost:26,apply:p=>p.armor+=15},
 {name:'吸血鬼土豆',emoji:'🧛',desc:'每次击杀回复1点生命',cost:28,apply:p=>p.leech+=1},
 {name:'穿透弹',emoji:'🏹',desc:'子弹多穿透1个敌人',cost:30,apply:p=>p.pierce+=1},
 {name:'大磁铁',emoji:'🧲',desc:'拾取范围+50',cost:20,apply:p=>p.magnet+=50},
 {name:'贪婪钱包',emoji:'👛',desc:'材料获取+30%',cost:26,apply:p=>p.matMul+=.3},
 {name:'荆棘冠',emoji:'🌵',desc:'受击时反弹8点伤害',cost:24,apply:p=>p.thorns+=8},
 {name:'炸弹土豆',emoji:'💣',desc:'15% 几率子弹命中爆炸',cost:30,apply:p=>p.bomb+=.15},
 {name:'处决之刃',emoji:'🗡️',desc:'斩杀低生命敌人(可叠加)',cost:32,apply:p=>p.exec+=.05},
 {name:'智慧书',emoji:'📖',desc:'+30% 经验获取',cost:24,apply:p=>p.xpMul+=.3},
 {name:'玻璃大炮',emoji:'🔮',desc:'+40%伤害 -20%最大生命',cost:34,apply:p=>{p.dmg+=40;p.maxhp=Math.max(10,p.maxhp*.8);p.hp=Math.min(p.hp,p.maxhp);}},
 {name:'暴击手册',emoji:'💥',desc:'暴击伤害+50%',cost:28,apply:p=>p.critMul+=.5},
 {name:'重拳',emoji:'🥊',desc:'命中时击退敌人',cost:22,apply:p=>p.knock+=1},
 {name:'大师磨刀石',emoji:'📜',desc:'所有武器+1级',cost:45,apply:p=>p.weapons.forEach(w=>w.lv=Math.min(3,w.lv+1))},
 {name:'神秘武器盒',emoji:'🎁',desc:'随机获得一把新武器',cost:38,apply:p=>{const owned=new Set(p.weapons.map(w=>w.key));const pool=Object.keys(WEAPONS).filter(k=>!owned.has(k));if(pool.length&&p.weapons.length<6)p.weapons.push({key:pool[Math.floor(Math.random()*pool.length)],cd:0,lv:1});}},
 {name:'山之心',emoji:'❤️',desc:'+25 最大生命',cost:30,apply:p=>{p.maxhp+=25;p.hp+=25;}},
 {name:'肾上腺素',emoji:'💉',desc:'+25%攻速 -8%移速',cost:28,apply:p=>{p.as+=25;p.msp*=.92;}},
 {name:'诅咒面具',emoji:'🎭',desc:'+25%伤害 -10%减商',cost:30,apply:p=>{p.dmg+=25;p.armor=Math.max(0,p.armor-10);}},
 {name:'贤者之石',emoji:'💎',desc:'+1回血/秒 +2幸运',cost:32,apply:p=>{p.regen+=1;p.luck+=2;}},
 {name:'幽灵鞋',emoji:'👻',desc:'+20%移速 +30拾取范围',cost:26,apply:p=>{p.msp*=1.2;p.magnet+=30;}},
 {name:'猎人印记',emoji:'🦅',desc:'+8%暴击 +20%暴伤',cost:30,apply:p=>{p.crit+=8;p.critMul+=.2;}},
 {name:'金元宝',emoji:'💰',desc:'立即获得25材料',cost:15,apply:p=>p.mat+=25},
 {name:'邪眼护符',emoji:'🧿',desc:'+10% 闪避',cost:32,apply:p=>p.dodge=(p.dodge||0)+.1},
 {name:'蜗牛壳',emoji:'🐌',desc:'+20%减伤 -10%移速',cost:26,apply:p=>{p.armor+=20;p.msp*=.9;}},
 {name:'魔法蘑菇',emoji:'🍄',desc:'+20%经验 +8生命',cost:28,apply:p=>{p.xpMul+=.2;p.maxhp+=8;p.hp+=8;}},
 {name:'狂人徽记',emoji:'⚔️',desc:'+20%伤害 -5减伤',cost:28,apply:p=>{p.dmg+=20;p.armor=Math.max(0,p.armor-5);}},
 {name:'冰霜之牙',emoji:'❄️',desc:'+1穿透 +10%伤害',cost:34,apply:p=>{p.pierce+=1;p.dmg+=10;}},
 {name:'月光护符',emoji:'🌙',desc:'+1回血/秒 +10%移速',cost:30,apply:p=>{p.regen+=1;p.msp*=1.1;}},
 {name:'烤鸡',emoji:'🍖',desc:'回满血 +15最大生命',cost:30,apply:p=>{p.maxhp+=15;p.hp=p.maxhp;}},
 {name:'陷阱工具包',emoji:'🧨',desc:'蒺棘+15',cost:24,apply:p=>p.thorns+=15},
 {name:'王者之冠',emoji:'👑',desc:'材料+50% 幸运+10',cost:40,apply:p=>{p.matMul+=.5;p.luck+=10;}},
];
const ETYPES={
 grunt:{r:12,hp:14,spd:72,dmg:5,color:'#e57373',mat:1,xp:1},
 runner:{r:9,hp:9,spd:135,dmg:4,color:'#fff176',mat:1,xp:1},
 tank:{r:19,hp:70,spd:44,dmg:11,color:'#90a4ae',mat:3,xp:3},
 shooter:{r:12,hp:22,spd:55,dmg:6,color:'#81c784',mat:2,xp:2,ranged:true},
 splitter:{r:14,hp:26,spd:60,dmg:6,color:'#4dd0e1',mat:2,xp:2,split:true},
 bomber:{r:11,hp:10,spd:115,dmg:4,color:'#ffb74d',mat:2,xp:2,bomb:true},
 sniper:{r:11,hp:16,spd:40,dmg:12,color:'#f06292',mat:2,xp:2,ranged:true,sniper:true},
 charger:{r:13,hp:30,spd:60,dmg:9,color:'#ff8a65',mat:2,xp:2},
 healer:{r:13,hp:38,spd:48,dmg:3,color:'#aed581',mat:3,xp:3},
 ghost:{r:11,hp:18,spd:115,dmg:5,color:'#b0bec5',mat:2,xp:2},
 boss:{r:36,hp:950,spd:52,dmg:15,color:'#7e57c2',mat:30,xp:25,boss:true},
};
const WAVES=[35,40,45,50,0];
const MAPS=[
 {name:'石砖地牢',tile:['#2e2b4e','#2a2746','#26233e','#322f56','#221f36'],wall:'#4a4468',patch:['#20301f','#33271a','#1e2440']},
 {name:'幽绿草原',tile:['#243a2a','#203525','#1d3024','#28402c','#1a2c1e'],wall:'#4a7a52',patch:['#2c4a30','#3a4a20','#1e3a2c']},
 {name:'熔岩洞窟',tile:['#3a2426','#332022','#2c1b1d','#40282a','#261618'],wall:'#8a4a3a',patch:['#4a2a1a','#5a3020','#3a1e14']},
 {name:'黄金沙漠',tile:['#c9a86a','#c2a163','#bb9a5c','#d0af71','#b59456'],wall:'#8a6d3f',patch:['#b08d52','#d8bc82','#a5824a']},
 {name:'宁静农村',tile:['#5a7a3a','#54733a','#4e6d34','#608040','#486630'],wall:'#7a5c3a',patch:['#8a7a3a','#4a6a2e','#6a5a30']},
 {name:'繁华城市',tile:['#4a4a56','#454550','#40404a','#50505c','#3b3b45'],wall:'#5c5c6e',patch:['#3a3a46','#55555f','#42424e']},
 {name:'霓虹街道',tile:['#3a3a44','#35353e','#303038','#40404a','#2b2b33'],wall:'#4a4a5c',patch:['#8e24aa','#00838f','#c62828']},
 {name:'秘林森林',tile:['#2c4a2e','#274328','#223c22','#315234','#1e361e'],wall:'#3a5c34',patch:['#3a5c2e','#4a6a20','#2a4a34']}
];
const DIFFS=[
 {name:'轻松',emoji:'🌱',desc:'敌人更弱，刷新更慢，材料+25%',hp:.75,dmg:.7,spawn:1.25,mat:1.25,color:'#69f0ae'},
 {name:'普通',emoji:'⚔️',desc:'标准体验，不增不减',hp:1,dmg:1,spawn:1,mat:1,color:'#ffd54a'},
 {name:'困难',emoji:'🔥',desc:'敌人+35%血/伤，刷新更快',hp:1.35,dmg:1.3,spawn:.8,mat:1,color:'#ff8a65'},
 {name:'噩梦',emoji:'💀',desc:'敌人+80%血/伤，海量刷新',hp:1.8,dmg:1.7,spawn:.6,mat:1.1,color:'#b39ddb'},
];
function isBossWave(){return G.endless?G.wave%5===0:G.wave>=5;}
function waveDuration(){return G.endless?Math.min(75,32+G.wave*3):(WAVES[G.wave-1]||40);}
const REC={
 load(){try{const s=(typeof localStorage!=='undefined')?localStorage.getItem('potato-rec'):null;return s?JSON.parse(s):{};}catch(e){return{};}},
 save(r){try{if(typeof localStorage!=='undefined')localStorage.setItem('potato-rec',JSON.stringify(r));}catch(e){}},
 board(){try{const s=(typeof localStorage!=='undefined')?localStorage.getItem('potato-board'):null;return s?JSON.parse(s):[];}catch(e){return[];}},
 clearBoard(){try{if(typeof localStorage!=='undefined')localStorage.removeItem('potato-board');}catch(e){}},
 addEntry(e){
  const b=this.board();b.push(e);
  b.sort((x,y)=>(y.score||0)-(x.score||0));
  try{if(typeof localStorage!=='undefined')localStorage.setItem('potato-board',JSON.stringify(b.slice(0,10)));}catch(err){}
 },
 bump(win,wave,kills){
  const r=this.load();
  r.runs=(r.runs||0)+1;
  if(win)r.wins=(r.wins||0)+1;
  r.bestWave=Math.max(r.bestWave||0,wave);
  r.bestKills=Math.max(r.bestKills||0,kills);
  r.totalKills=(r.totalKills||0)+kills;
  if(win)r.bestDiff=Math.max(r.bestDiff||0,G.diff?DIFFS.indexOf(G.diff):0);
  this.save(r);
  this.addEntry({score:kills*10+wave*100+(win?5000:0),wave,kills,
   diff:G.diff?G.diff.name:'',char:(CHARS[G.charIdx]||{}).name||'',
   endless:!!G.endless,date:new Date().toISOString().slice(0,10)});
 }
};
const SAVE={
 key:'potato-save',
 has(){try{return !!(typeof localStorage!=='undefined'&&localStorage.getItem(this.key));}catch(e){return false;}},
 clear(){try{if(typeof localStorage!=='undefined')localStorage.removeItem(this.key);}catch(e){}},
 snapshot(){
  const s={v:1,mode:G.mode,wave:G.wave,waveT:G.waveT,kills:G.kills,endless:!!G.endless,
   charIdx:G.charIdx,diffIdx:Math.max(0,DIFFS.indexOf(G.diff)),pcount:G.pcount||1,mapTheme:G.mapTheme||0,
   player:JSON.parse(JSON.stringify(G.player)),
   player2:G.player2?JSON.parse(JSON.stringify(G.player2)):null,
   player3:G.player3?JSON.parse(JSON.stringify(G.player3)):null,
   player4:G.player4?JSON.parse(JSON.stringify(G.player4)):null,
   enemies:JSON.parse(JSON.stringify(G.enemies)),
   gems:JSON.parse(JSON.stringify(G.gems)),
   mats:JSON.parse(JSON.stringify(G.mats)),
   bullets:JSON.parse(JSON.stringify(G.bullets)),
   ebullets:JSON.parse(JSON.stringify(G.ebullets)),
   spawnT:G.spawnT,bossSpawned:G.bossSpawned};
  if(G.shop){
   s.shop={reroll:G.shop.reroll,offers:G.shop.offers.map(o=>
    o.kind==='w'?{kind:'w',key:o.key,cost:o.cost}
    :{kind:'i',defName:o.def.name,cost:o.cost})};
  }
  return s;
 },
 save(){try{if(typeof localStorage!=='undefined')localStorage.setItem(this.key,JSON.stringify(this.snapshot()));}catch(e){}},
 load(){
  let s;
  try{s=JSON.parse((typeof localStorage!=='undefined'?localStorage.getItem(this.key):null)||'null');}catch(e){return false;}
  if(!s||s.v!==1)return false;
  G.mode=s.mode;G.wave=s.wave;G.waveT=s.waveT;G.kills=s.kills;G.endless=!!s.endless;
  G.pcount=s.pcount||1;G.mapTheme=s.mapTheme||0;
  G.charIdx=s.charIdx;G.diff=DIFFS[s.diffIdx]||DIFFS[1];
  G.player=s.player;G.player2=s.player2||null;G.player3=s.player3||null;G.player4=s.player4||null;G.enemies=s.enemies;G.gems=s.gems;G.mats=s.mats;
  G.bullets=s.bullets||[];G.ebullets=s.ebullets||[];
  G.spawnT=s.spawnT||1;G.bossSpawned=!!s.bossSpawned;
  G.texts=[];G.booms=[];G.cards=null;G.shake=0;
  if(s.shop){
   G.shop={reroll:s.shop.reroll,offers:s.shop.offers.map(o=>
    o.kind==='w'?{kind:'w',key:o.key,cost:o.cost}
    :{kind:'i',def:ITEMS.find(x=>x.name===o.defName)||ITEMS[0],cost:o.cost})};
  }else G.shop=null;
  return true;
 }
};
const G={mode:'menu',charIdx:0,kills:0,paused:false,buttons:[]};
function mkPlayer(ci2,x,y,main){
 const c2=CHARS[ci2];
 return {x,y,r:14,hp:c2.hp,maxhp:c2.hp,msp:c2.spd,dmg:c2.dmg,as:c2.as,rng:c2.rng,crit:c2.crit,luck:c2.luck,regen:0,
  armor:c2.armor||0,leech:c2.leech||0,pierce:0,magnet:0,matMul:main?(c2.matB||1):1,thorns:c2.thorns||0,bomb:c2.bomb||0,exec:0,xpMul:main?(c2.xpBonus||1):1,critMul:2,knock:c2.knock||0,dodge:c2.dodgeB||0,
  level:1,xp:0,xpNext:6,mat:main?c2.mat:0,weapons:[{key:c2.start,cd:0,lv:1}],items:[],iframe:0,charIdx:ci2};
}
function newRun(ci,di,endless){
 const c=CHARS[ci];
 G.charIdx=ci;G.diff=DIFFS[di===undefined?1:di];G.endless=!!endless;
 G.pcount=G.pcount||1;
 G.mapTheme=Math.floor(Math.random()*MAPS.length);
 G.mode='play';G.paused=false;G.wave=1;G.waveT=waveDuration();G.kills=0;G.bossSpawned=false;
 const chars=[ci,(ci+1)%CHARS.length,(ci+2)%CHARS.length,(ci+3)%CHARS.length];
 G.player=mkPlayer(chars[0],AR.w/2,AR.h/2,true);
 G.player2=G.pcount>=2?mkPlayer(chars[1],AR.w/2+44,AR.h/2+30):null;
 G.player3=G.pcount>=3?mkPlayer(chars[2],AR.w/2-44,AR.h/2+30):null;
 G.player4=G.pcount>=4?mkPlayer(chars[3],AR.w/2,AR.h/2+62):null;
 G.enemies=[];G.bullets=[];G.ebullets=[];G.gems=[];G.mats=[];G.texts=[];G.booms=[];G.spawnT=1;G.shake=0;G.cards=null;G.shop=null;G.banner={txt:'第 1 波 · '+MAPS[G.mapTheme].name,t:2.5};
}
function addBtn(id,x,y,w,h){G.buttons.push({id,x,y,w,h});}
