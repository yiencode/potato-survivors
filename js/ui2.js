'use strict';
function drawLevelUp(){
 dim();
 ct('升级! 选择一项强化（按 1 / 2 / 3）',W/2,140,26,'#69f0ae');
 G.cards.forEach((it,i)=>{
  const x=130+i*240,y=190,w=210,h=170;
  const rc=it.cost>=32?'#ffd54a':(it.cost>=24?'#ba68c8':'#69f0ae');
  const gp=.5+.5*Math.sin(performance.now()/280+i*1.1);
  CX.save();CX.shadowColor=rc;CX.shadowBlur=8+gp*16;
  CX.fillStyle='#262239';CX.fillRect(x,y,w,h);
  CX.restore();
  CX.strokeStyle=rc;CX.lineWidth=2;CX.strokeRect(x+1,y+1,w-2,h-2);CX.lineWidth=1;
  CX.fillStyle='rgba(255,255,255,'+(0.04+gp*0.05)+')';CX.fillRect(x+3,y+3,w-6,26);
  ct(rc===('#ffd54a')?'★ 稀有':(rc==='#ba68c8'?'◆ 精良':'● 普通'),x+w/2,y+24,11,rc);
  ct(it.emoji+' '+it.name,x+w/2,y+55,20,'#ffd54a');
  ct(it.desc,x+w/2,y+100,15,'#c9c4e8');
  ct('['+(i+1)+']',x+w/2,y+140,14,'#8f89b0');
  addBtn('card'+i,x,y,w,h);
 });
}
function drawShop(){
 const p=G.player;
 dim();
 ct('商店 — 第 '+G.wave+' 波完成!',W/2,80,26,'#ffd54a');
 rrect(W/2-160,96,140,28,14);CX.fillStyle='rgba(0,0,0,.5)';CX.fill();
 rrect(W/2-159.5,96.5,139,27,13);CX.strokeStyle='rgba(255,213,74,.4)';CX.stroke();
 drawCoin(W/2-142,110,9);
 CX.fillStyle='#ffd54a';CX.font='bold 14px sans-serif';CX.textAlign='left';
 CX.fillText(String(p.mat),W/2-126,115);
 ct('生命 '+Math.ceil(p.hp)+'/'+p.maxhp,W/2+70,115,14,'#c9c4e8');
 G.shop.offers.forEach((o,i)=>{
  const x=60+i*175,y=160,w=160,h=220;
  const wd=o.kind==='w'?WEAPONS[o.key]:null;
  const owned=wd?p.weapons.find(v=>v.key===o.key):null;
  const name=wd?wd.name:o.def.name;
  const emoji=wd?wd.emoji:o.def.emoji;
  const desc=wd?wd.desc:o.def.desc;
  CX.fillStyle='#262239';CX.fillRect(x,y,w,h);
  CX.strokeStyle=owned?'#ffd54a':(o.cost>=38?'#ffd54a':(o.cost>=26?'#ba68c8':'#5b54a0'));CX.strokeRect(x+.5,y+.5,w-1,h-1);
  if(!owned)ct(o.cost>=38?'★ 稀有':(o.cost>=26?'◆ 精良':'● 普通'),x+w/2,y+22,10,o.cost>=38?'#ffd54a':(o.cost>=26?'#ba68c8':'#8f89b0'));
  ct(emoji+' '+name,x+w/2,y+44,15,'#fff');
  ct(desc,x+w/2,y+84,12,'#c9c4e8');
  if(wd)ct(owned?'等级 '+owned.lv+'/3':'武器栏 '+p.weapons.length+'/6',x+w/2,y+110,11,owned?'#ffd54a':'#8f89b0');
  let label,can;
  if(wd&&owned){
   if(owned.lv>=3){label='已满级';can=false;}
   else{label='升级 Lv'+(owned.lv+1)+' 材'+o.cost;can=p.mat>=o.cost;}
  }else{label='购买 材'+o.cost;can=p.mat>=o.cost;}
  btn('buy'+i,x+15,y+h-46,130,34,label,can?'#5b54a0':'#3a3752');
 });
 btn('reroll',60,430,170,40,'刷新 材'+G.shop.reroll);
 ct('每波开始时自动回满血',W/2,516,13,'#8f89b0');
 btn('next',W-270,430,210,48,'下一波 ▶ (Enter)','#8d6e63');
}
function drawEnd(win){
 dim();
 rrect(W/2-320,128,640,312,14);CX.fillStyle='rgba(18,15,30,.92)';CX.fill();
 CX.strokeStyle='#4a4468';CX.strokeRect(W/2-319.5,128.5,639,311);
 const title=G.endless?'♾️ 无尽模式结束 — 土豆倒下了…':(win?'🎉 胜利! 土豆活下来了!':'💀 你被土豆大军淹没了…');
 ct(title,W/2,170,win&&!G.endless?36:30,win&&!G.endless?'#69f0ae':(G.endless?'#b39ddb':'#ff5252'));
 const p=G.player;
 const score=G.kills*10+G.wave*100+(win&&!G.endless?5000:0);
 ct('本局分数: '+score+'    到达波次: '+G.wave+(G.endless?' 波':' / 5 波'),W/2,226,18,'#ffd54a');
 ct('等级: '+p.level+'    击杀: '+G.kills+'    难度: '+G.diff.name,W/2,254,16,'#c9c4e8');
 const rec=REC.load();
 if(rec.runs)ct('历史最佳: '+(rec.wins||0)+' 胜 / 最佳波次 '+(rec.bestWave||0)+' / 击杀纪录 '+(rec.bestKills||0),W/2,286,13,'#8f89b0');
 btn('menu',W/2-90,330,180,48,'再来一局');
 btn('board',W/2-90,390,180,40,'🏆 查看排行榜','#4a4468');
 ct('© 洲李子 · 版权所有',W/2,462,11,'#5b5470');
}
function drawModeSel(){
 CX.fillStyle='#17141f';CX.fillRect(0,0,W,H);
 drawStars();
 ct('选择模式',W/2,150,36,'#ffd54a');
 CX.fillStyle='#232030';CX.fillRect(W/2-210,200,190,200);
 CX.strokeStyle='#4a4468';CX.strokeRect(W/2-210,200,190,200);
 ct('🗡️ 经典模式',W/2-115,250,22,'#fff');
 ct('5波生存，Boss决战',W/2-115,290,14,'#c9c4e8');
 ct('击杀Boss即获胜',W/2-115,314,14,'#c9c4e8');
 btn('mode0',W/2-200,340,170,44,'经典 · 胜利之路','#37474f');
 CX.fillStyle='#232030';CX.fillRect(W/2+20,200,190,200);
 CX.strokeStyle='#6a1b9a';CX.strokeRect(W/2+20,200,190,200);
 ct('♾️ 无尽模式',W/2+115,250,22,'#fff');
 ct('Boss每5波来袭',W/2+115,290,14,'#c9c4e8');
 ct('怪越来越多，冲分数',W/2+115,314,14,'#c9c4e8');
 btn('mode1',W/2+30,340,170,44,'无尽 · 挑战极限','#6a1b9a');
 btn('pcount',W/2-100,416,200,36,'👥 人数: '+(G.pcount||1)+' 人',(G.pcount||1)>1?'#2e7d32':'#333');
 ct('P1:WASD · P2:方向键 · P3:IJKL · P4:主键盘8456 · 手柄按接入顺序对应',W/2,468,10,'#8f89b0');
 btn('backm',W/2-90,486,180,36,'返回','#333');
}
function drawBoard(){
 CX.fillStyle='#17141f';CX.fillRect(0,0,W,H);
 drawStars();
 ct('🏆 排行榜',W/2,70,32,'#ffd54a');
 ct('分数 = 击杀×10 + 波次×100 + 胜利奖励5000',W/2,102,13,'#8f89b0');
 const b=REC.board();
 const medals=['🥇','🥈','🥉'];
 if(!b.length){
  rrect(W/2-220,240,440,110,12);CX.fillStyle='rgba(30,26,48,.9)';CX.fill();
  CX.strokeStyle='#4a4468';CX.strokeRect(W/2-219.5,240.5,439,109);
  ct('暂无记录 — 快去玩一局吧！',W/2,300,17,'#8f89b0');
 }else{
  ct('名次',150,146,12,'#8f89b0');ct('分数',330,146,12,'#8f89b0');
  ct('波次',450,146,12,'#8f89b0');ct('击杀',545,146,12,'#8f89b0');
  ct('角色',700,146,12,'#8f89b0');ct('日期',855,146,12,'#8f89b0');
  b.slice(0,10).forEach((e,i)=>{
   const y=160+i*38;
   rrect(90,y,780,34,8);
   CX.fillStyle=i%2?'rgba(40,36,64,.9)':'rgba(30,26,48,.9)';CX.fill();
   if(i===0){CX.strokeStyle='#ffd54a';CX.strokeRect(90.5,y+.5,779,33);}
   const rc=i===0?'#ffd54a':(i<3?'#c9c4e8':'#fff');
   ct(i<3?medals[i]:String(i+1),150,y+23,15,rc);
   ct(String(e.score||0),330,y+23,15,rc);
   ct('W'+(e.wave||0),450,y+23,14,'#c9c4e8');
   ct(String(e.kills||0),545,y+23,14,'#c9c4e8');
   ct((e.char||'')+(e.endless?' ♾':''),700,y+23,14,'#c9c4e8');
   ct(e.date||'',855,y+23,12,'#8f89b0');
  });
 }
 btn('backb',W/2-190,552,170,36,'返回','#333');
 btn('clearb',W/2+20,552,170,36,'清空排行榜','#5d4037');
 ct('© 洲李子 · 版权所有',W/2,588,11,'#5b5470');
}
const CODEX={tab:0,page:0};
const ENAMES={grunt:'小卒',runner:'疾跑者',tank:'坦克',shooter:'射手',splitter:'分裂者',bomber:'自爆者',sniper:'狙击者',charger:'冲撞者',healer:'治疗者',ghost:'幽灵',boss:'土豆之王'};
const EDESC={grunt:'基础的近战敌人',runner:'速度快但脆弱',tank:'慢但血厚伤害高',shooter:'远程攻击你',splitter:'死后分裂成两个',bomber:'靠近你时爆炸',sniper:'远程高伤狙击',charger:'蓄力后猛冲撞你',healer:'治疗周围敌人',ghost:'周期虚化，子弹穿透',boss:'波次末期的霸主'};
function codexPages(){
 const n=[CHARS.length,Object.keys(WEAPONS).length,ITEMS.length,Object.keys(ETYPES).length][CODEX.tab];
 return Math.max(1,Math.ceil(n/12));
}
function drawCodex(){
 CX.fillStyle='#17141f';CX.fillRect(0,0,W,H);
 drawStars();
 ct('📖 图鉴',W/2,42,26,'#ffd54a');
 ['角色','武器','道具','敌人'].forEach((tn,i)=>{
  btn('codexT'+i,W/2-250+i*128,62,120,34,tn,i===CODEX.tab?'#7a6fd0':'#333');
 });
 const pp=codexPages(),list=[];
 if(CODEX.tab===0)CHARS.forEach((c,i)=>list.push({emoji:c.emoji,name:c.name,desc:c.desc,sub:'生命'+c.hp+' 移速'+c.spd+(isUnlocked(i)?' ✅':' 🔒'+c.utxt)}));
 else if(CODEX.tab===1)Object.values(WEAPONS).forEach(w=>list.push({emoji:w.emoji,name:w.name,desc:w.desc,sub:'伤害'+w.dmg+' 冷却'+w.cd+'s'+(w.pierce?' 穿'+w.pierce:'')+(w.aoe?' 爆炸':'')+(w.count>1?' ×'+w.count:'')}));
 else if(CODEX.tab===2)ITEMS.forEach(it=>list.push({emoji:it.emoji,name:it.name,desc:it.desc,sub:'价格 '+it.cost+' 材料'}));
 else Object.keys(ETYPES).forEach(k=>{const d=ETYPES[k];list.push({type:k,name:ENAMES[k],desc:EDESC[k],sub:'血'+d.hp+' 速'+d.spd+' 伤'+d.dmg});});
 list.slice(CODEX.page*12,CODEX.page*12+12).forEach((e,i)=>{
  const x=16+(i%4)*232,y=112+Math.floor(i/4)*112,w=220,h=104;
  rrect(x,y,w,h,10);CX.fillStyle='#262239';CX.fill();
  CX.strokeStyle='#4a4468';CX.strokeRect(x+.5,y+.5,w-1,h-1);
  if(e.type){
   const d=ETYPES[e.type];
   drawEnemy({type:e.type,r:Math.min(30,d.r),color:d.color,boss:!!d.boss,hp:1,maxhp:1},performance.now()/1000,{x:x+34,y:y-400});
  }else ct(e.emoji,x+32,y+58,34);
  ct(e.name,x+136,y+34,15,'#ffd54a');
  ct(e.desc,x+136,y+58,10.5,'#c9c4e8');
  ct(e.sub,x+136,y+82,10,'#8f89b0');
 });
 btn('backx',20,552,110,36,'返回','#333');
 if(pp>1){
  btn('codexPrev',W/2-160,552,80,36,'◀','#333');
  ct((CODEX.page+1)+' / '+pp,W/2,576,14,'#c9c4e8');
  btn('codexNext',W/2+80,552,80,36,'▶','#333');
 }
}
