'use strict';
const R3=(()=>{
const OK=typeof THREE!=='undefined'&&typeof document!=='undefined'&&!!document.getElementById;
if(!OK)return{active:false,frame(){},project(){return null;},themeName(){return '';}};
// ---------- theme 3D configs ----------
const T3=[
 {sky:0x14101f,fog:0x14101f,ground:{base:'#2e2b4e',speck:['#26233e','#322f56','#221f36'],pat:'tiles',line:'#1c1a30'},wall:0x4a4468,amb:.5,dir:.75,dayNight:false,part:{n:120,c:0xffa726,sz:3,mode:'ember'},pl:[{c:0xffa726,i:.8,x:-620,z:-430},{c:0xffa726,i:.8,x:620,z:-430},{c:0xffa726,i:.8,x:-620,z:430},{c:0xffa726,i:.8,x:620,z:430}]},
 {sky:0x16281c,fog:0x16281c,ground:{base:'#243a2a',speck:['#1d3024','#28402c','#1a2c1e'],pat:'dirt',line:'#1a2c1e'},wall:0x4a7a52,amb:.55,dir:.85,dayNight:true,part:{n:160,c:0xdce775,sz:3,mode:'pollen'}},
 {sky:0x241214,fog:0x241214,ground:{base:'#3a2426',speck:['#2c1b1d','#40282a','#261618'],pat:'dirt',line:'#261618'},wall:0x8a4a3a,amb:.5,dir:.7,dayNight:false,part:{n:140,c:0xff7043,sz:4,mode:'ember'},pl:[{c:0xff5722,i:1,x:-520,z:320},{c:0xff5722,i:1,x:520,z:-320},{c:0xff7043,i:.9,x:0,z:0}]},
 {sky:0x2a2416,fog:0x33291a,ground:{base:'#c9a86a',speck:['#bb9a5c','#d0af71','#b59456'],pat:'sand',line:'#a5824a'},wall:0x8a6d3f,amb:.6,dir:.95,dayNight:true,part:{n:260,c:0xe6c98a,sz:4,mode:'sand'}},
 {sky:0x1c2c18,fog:0x1c2c18,ground:{base:'#5a7a3a',speck:['#4e6d34','#608040','#486630'],pat:'fields',line:'#8a7a3a'},wall:0x7a5c3a,amb:.55,dir:.9,dayNight:true,part:{n:150,c:0xfff59d,sz:3,mode:'pollen'}},
 {sky:0x1a1a24,fog:0x1a1a24,ground:{base:'#4a4a56',speck:['#40404a','#50505c','#3b3b45'],pat:'roads',line:'#cfd8dc'},wall:0x5c5c6e,amb:.5,dir:.8,dayNight:true,part:{n:300,c:0x90a4ae,sz:3,mode:'rain'},pl:[{c:0xb0bec5,i:.6,x:-700,z:0},{c:0xb0bec5,i:.6,x:700,z:0}]},
 {sky:0x181820,fog:0x181820,ground:{base:'#3a3a44',speck:['#303038','#40404a','#2b2b33'],pat:'roads',line:'#ffd54a'},wall:0x4a4a5c,amb:.45,dir:.7,dayNight:true,part:{n:300,c:0x80deea,sz:3,mode:'rain'},pl:[{c:0xfff59d,i:.9,x:-760,z:-520},{c:0xfff59d,i:.9,x:760,z:-520},{c:0xfff59d,i:.9,x:-760,z:520},{c:0xfff59d,i:.9,x:760,z:520}]},
 {sky:0x122016,fog:0x122016,ground:{base:'#2c4a2e',speck:['#223c22','#315234','#1e361e'],pat:'dirt',line:'#1e361e'},wall:0x3a5c34,amb:.45,dir:.75,dayNight:true,part:{n:120,c:0xaed581,sz:4,mode:'leaf'}},
];
const SKIN3=['#d7a86e','#e9c96f','#c3c8d1','#a8d78a','#d78a6e','#e07a5f','#ffe08a','#c98a92','#f9e576','#9e9e78','#a89a8a','#a8d8e8','#8fce6e','#b39ddb','#cfd8dc','#ef9a9a','#8d7a6a','#d76a5a'];
// ---------- helpers ----------
let _s=12345;const rr=()=>{_s=(_s*16807)%2147483647;return _s/2147483647;};
const geoC={},matC={};
function geo(k,mk){return geoC[k]||(geoC[k]=mk());}
function lam(color,emis,op){
 const k='l'+color+(emis||'')+(op===undefined?'':op);
 return matC[k]||(matC[k]=new THREE.MeshLambertMaterial({color,emissive:emis||0x000000,transparent:op!==undefined,opacity:op===undefined?1:op}));
}
function bas(color,emis,op){
 const k='b'+color+(emis||'')+(op===undefined?'':op);
 return matC[k]||(matC[k]=new THREE.MeshBasicMaterial({color,emissive:emis||0x000000,transparent:op!==undefined,opacity:op===undefined?1:op}));
}
function sph(r){return geo('s'+r,()=>new THREE.SphereGeometry(r,10,8));}
function lumpy(r){
 return geo('L'+r,()=>{
  const g3=new THREE.SphereGeometry(r,14,11);
  const pa=g3.attributes.position;
  for(let j=0;j<pa.count;j++){
   const x=pa.getX(j),y=pa.getY(j),z=pa.getZ(j);
   const n=1+.07*Math.sin(x*.55+y*.35)*Math.cos(z*.5-y*.25)+.05*Math.sin(y*.9+z*.6);
   pa.setXYZ(j,x*n,y*n,z*n);
  }
  g3.computeVertexNormals();return g3;
 });
}
function box(w,h,d){return geo('b'+w+'_'+h+'_'+d,()=>new THREE.BoxGeometry(w,h,d));}
function cyl(r,h){return geo('c'+r+'_'+h,()=>new THREE.CylinderGeometry(r,r,h,8));}
function cone(r,h,s){return geo('k'+r+'_'+h+'_'+(s||7),()=>new THREE.ConeGeometry(r,h,s||7));}
function groundTex(g){
 const cv=document.createElement('canvas');cv.width=cv.height=256;
 const x=cv.getContext('2d');
 x.fillStyle=g.base;x.fillRect(0,0,256,256);
 for(let i=0;i<420;i++){x.fillStyle=g.speck[i%3];x.globalAlpha=.25+rr()*.3;x.fillRect(rr()*256,rr()*256,2+rr()*5,2+rr()*5);}
 x.globalAlpha=1;
 if(g.pat==='tiles'){
  x.strokeStyle=g.line;x.lineWidth=2;
  for(let i=0;i<=256;i+=64){x.beginPath();x.moveTo(i,0);x.lineTo(i,256);x.moveTo(0,i);x.lineTo(256,i);x.stroke();}
 }else if(g.pat==='sand'){
  x.strokeStyle=g.line;x.globalAlpha=.4;x.lineWidth=3;
  for(let j=0;j<8;j++){x.beginPath();for(let i=0;i<=256;i+=16)x.lineTo(i,j*32+Math.sin(i*.05+j*2)*6);x.stroke();}
  x.globalAlpha=1;
 }else if(g.pat==='fields'){
  for(let i=0;i<256;i+=32){x.fillStyle=i%64?'rgba(0,0,0,.08)':'rgba(255,255,255,.05)';x.fillRect(i,0,32,256);}
  x.fillStyle=g.line;x.globalAlpha=.5;
  for(let j=16;j<256;j+=32)for(let i=8;i<256;i+=24)x.fillRect(i,j,4,8);
  x.globalAlpha=1;
 }else if(g.pat==='roads'){
  x.strokeStyle=g.line;x.globalAlpha=.75;x.lineWidth=4;x.setLineDash([18,14]);
  x.beginPath();x.moveTo(128,0);x.lineTo(128,256);x.moveTo(0,128);x.lineTo(256,128);x.stroke();
  x.setLineDash([]);x.globalAlpha=1;
 }
 const t=new THREE.CanvasTexture(cv);
 t.wrapS=t.wrapT=THREE.RepeatWrapping;
 t.repeat.set(AR.w/256,AR.h/256);
 return t;
}
function winTex(){
 const cv=document.createElement('canvas');cv.width=64;cv.height=128;
 const x=cv.getContext('2d');
 x.fillStyle='#37474f';x.fillRect(0,0,64,128);
 for(let j=8;j<120;j+=16)for(let i=6;i<56;i+=14){
  x.fillStyle=rr()<.45?'#ffe082':'#263238';x.fillRect(i,j,9,10);
 }
 return new THREE.CanvasTexture(cv);
}
// ---------- state ----------
let renderer,scene,camera,ambL,dirL,groundM,propG,partP,partD,camPos;
let curTheme=-1,dayT=0,themeLights=[];let plight,hemi,starP;
const pools={};const usedN={};const ghosts=[];let prevE=[];let frameId=0;
const _v=new THREE.Vector3();
function init(){
 const cv=document.getElementById('c3d');
 renderer=new THREE.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:true});
 renderer.setPixelRatio(Math.min((window.devicePixelRatio||1),2));
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 scene=new THREE.Scene();
 camera=new THREE.PerspectiveCamera(50,W/H,10,2200);
 ambL=new THREE.AmbientLight(0xffffff,.55);scene.add(ambL);
 dirL=new THREE.DirectionalLight(0xffffff,.85);
 dirL.position.set(200,420,160);dirL.castShadow=true;
 dirL.shadow.mapSize.set(1024,1024);
 const sc=dirL.shadow.camera;sc.left=-900;sc.right=900;sc.top=-700;sc.bottom=700;sc.far=1400;
 scene.add(dirL);scene.add(dirL.target);
 hemi=new THREE.HemisphereLight(0xcfe0ff,0x40342a,.4);scene.add(hemi);
 camPos=new THREE.Vector3(0,330,260);
 plight=new THREE.PointLight(0xffd9a0,.5,260);scene.add(plight);
 resize();
 window.addEventListener('resize',resize);
}
function resize(){
 const iw=window.innerWidth,ih=window.innerHeight;
 const k2=Math.min(iw/W,ih/H);
 const cv=renderer.domElement;
 cv.style.width=(W*k2)+'px';cv.style.height=(H*k2)+'px';
 cv.style.left=((iw-W*k2)/2)+'px';cv.style.top=((ih-H*k2)/2)+'px';
 renderer.setSize(W*k2,H*k2,false);
}
function clearGroup(g){if(!g)return;for(const c of g.children.slice())g.remove(c);}
function buildTheme(i){
 curTheme=i;const T=T3[i%T3.length];
 scene.background=new THREE.Color(T.sky);
 scene.fog=new THREE.Fog(T.fog,520,1250);
 if(groundM){scene.remove(groundM);groundM.material.map&&groundM.material.map.dispose();}
 const gt=new THREE.Mesh(new THREE.PlaneGeometry(AR.w,AR.h),new THREE.MeshPhongMaterial({map:groundTex(T.ground),bumpMap:groundTex(T.ground),bumpScale:.6,shininess:5,specular:0x0c0c0c}));
 gt.rotation.x=-Math.PI/2;gt.receiveShadow=true;scene.add(gt);groundM=gt;
 // walls
 const wc=lam(T.wall);
 const mkW=(w,d,x,z)=>{const m=new THREE.Mesh(box(w,46,d),wc);m.position.set(x,23,z);m.castShadow=true;scene.add(m);
  const tr=new THREE.Mesh(box(w,3,d),bas(T.wall,0x222233));tr.position.set(x,47,z);scene.add(tr);};
 mkW(AR.w+48,24,0,-AR.h/2-12);mkW(AR.w+48,24,0,AR.h/2+12);
 mkW(24,AR.h+48,-AR.w/2-12,0);mkW(24,AR.h+48,AR.w/2+12,0);
 for(const L of themeLights)scene.remove(L);
 themeLights.length=0;
 if(starP){scene.remove(starP);starP=null;}
 if(T.pl)for(const L of T.pl){const pl2=new THREE.PointLight(L.c,L.i,340);pl2.position.set(L.x,46,L.z);scene.add(pl2);themeLights.push(pl2);
  const sh2=new THREE.Mesh(cone(34,46),new THREE.MeshBasicMaterial({color:L.c,transparent:true,opacity:.1,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
  sh2.position.set(L.x,24,L.z);scene.add(sh2);themeLights.push(sh2);}
 if(T.dayNight){
  const n2=260,pos2=new Float32Array(n2*3);
  for(let j=0;j<n2;j++){const a=rr()*TAU,ph2=rr()*Math.PI*.45,rd=1350;
   pos2[j*3]=Math.cos(a)*Math.cos(ph2)*rd;pos2[j*3+1]=Math.sin(ph2)*rd*.9+130;pos2[j*3+2]=Math.sin(a)*Math.cos(ph2)*rd;}
  const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(pos2,3));
  starP=new THREE.Points(sg,new THREE.PointsMaterial({color:0xffffff,size:5,transparent:true,opacity:0,depthWrite:false}));
  scene.add(starP);
 }
 // props
 if(propG)scene.remove(propG);
 propG=new THREE.Group();scene.add(propG);
 _s=777+i*131;PROPS[i%T3.length](propG,T);
 LAND[i%T3.length](propG);
 // particles
 if(partP){scene.remove(partP);partP.geometry.dispose();}
 const n=T.part.n,pos=new Float32Array(n*3);partD=[];
 for(let j=0;j<n;j++){
  pos[j*3]=rr()*AR.w-AR.w/2;pos[j*3+1]=rr()*160+6;pos[j*3+2]=rr()*AR.h-AR.h/2;
  partD.push({vx:(rr()-.5)*20,vy:(rr()-.5)*8,vz:(rr()-.5)*20,ph:rr()*TAU});
 }
 const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pos,3));
 partP=new THREE.Points(pg,new THREE.PointsMaterial({color:T.part.c,size:T.part.sz,transparent:true,opacity:.75,depthWrite:false}));
 scene.add(partP);
 dayT=rr()*100;
}
// ---------- prop builders ----------
function put(g,m,x,z,ry){m.position.x=x;m.position.z=z;if(ry)m.rotation.y=ry;g.add(m);return m;}
function edgePos(){const a=rr()*TAU,rd=.62+rr()*.36;return[Math.cos(a)*AR.w/2*rd,Math.sin(a)*AR.h/2*rd];}
const PROPS=[
 g=>{ // 0 地牢: 石柱+火把+碎石
  for(let j=0;j<8;j++){const[x,z]=edgePos();put(g,new THREE.Mesh(cyl(11,64),lam(0x55506e)),x,z);
   const t=new THREE.Mesh(cone(5,12),bas(0xffa726,0xff6d00));t.position.set(x,70,z);g.add(t);}
  for(let j=0;j<12;j++){const[x,z]=edgePos();put(g,new THREE.Mesh(box(10+rr()*10,6,8),lam(0x3b3852)),x,z,rr()*TAU);}
 },
 g=>{ // 1 草原: 草丛+花+石头
  for(let j=0;j<44;j++){const x=rr()*AR.w-AR.w/2,z=rr()*AR.h-AR.h/2;
   put(g,new THREE.Mesh(cone(3.5,9),lam(0x66bb6a)),x,z);}
  for(let j=0;j<16;j++){const x=rr()*AR.w-AR.w/2,z=rr()*AR.h-AR.h/2;
   const f=new THREE.Mesh(sph(2.6),bas(rr()<.5?0xf48fb1:0xfff176,0x332200));f.position.set(x,7,z);g.add(f);}
  for(let j=0;j<8;j++){const[x,z]=edgePos();put(g,new THREE.Mesh(geo('dod',()=>new THREE.DodecahedronGeometry(9)),lam(0x6d6875)),x,z,rr()*TAU);}
 },
 g=>{ // 2 熔岩: 岩浆池+岩石
  for(let j=0;j<6;j++){const[x,z]=edgePos();
   const p=new THREE.Mesh(geo('circ',()=>new THREE.CircleGeometry(26,14)),bas(0xff5722,0xbf360c));
   p.rotation.x=-Math.PI/2;p.position.set(x,1.5,z);g.add(p);}
  for(let j=0;j<12;j++){const x=rr()*AR.w-AR.w/2,z=rr()*AR.h-AR.h/2;
   put(g,new THREE.Mesh(geo('dod2',()=>new THREE.DodecahedronGeometry(7)),lam(0x4e342e)),x,z,rr()*TAU);}
 },
 g=>{ // 3 沙漠: 仙人掌+岩石+枯木
  for(let j=0;j<11;j++){const[x,z]=edgePos();const c=lam(0x7cb342);
   const m=new THREE.Mesh(cyl(5,34),c);m.position.set(x,17,z);g.add(m);
   const a1=new THREE.Mesh(cyl(3,14),c);a1.position.set(x+8,22,z);a1.rotation.z=-.9;g.add(a1);
   const a2=new THREE.Mesh(cyl(3,12),c);a2.position.set(x-8,18,z);a2.rotation.z=.9;g.add(a2);}
  for(let j=0;j<9;j++){const x=rr()*AR.w-AR.w/2,z=rr()*AR.h-AR.h/2;
   put(g,new THREE.Mesh(geo('dod3',()=>new THREE.DodecahedronGeometry(8)),lam(0xa1887f)),x,z,rr()*TAU);}
  for(let j=0;j<4;j++){const[x,z]=edgePos();
   const t=new THREE.Mesh(cyl(3,30),lam(0x6d4c41));t.position.set(x,15,z);g.add(t);
   const br=new THREE.Mesh(cyl(2,14),lam(0x6d4c41));br.position.set(x+6,26,z);br.rotation.z=-.8;g.add(br);}
 },
 g=>{ // 4 农村: 风车+草垛+栅栏+作物
  const[x,z]=edgePos();
  const tw=new THREE.Mesh(cyl(10,70),lam(0xbcaaa4));tw.position.set(x,35,z);g.add(tw);
  const bl=new THREE.Group();bl.position.set(x,62,z+12);
  for(let j=0;j<4;j++){const b=new THREE.Mesh(box(4,34,2),lam(0x8d6e63));b.position.y=0;
   const piv=new THREE.Group();piv.rotation.z=j*Math.PI/2;b.position.y=17;piv.add(b);bl.add(piv);}
  bl.userData.spin=true;g.add(bl);
  for(let j=0;j<6;j++){const[ex,ez]=edgePos();
   const h=new THREE.Mesh(cyl(9,12),lam(0xd4b452));h.rotation.z=Math.PI/2;h.position.set(ex,7,ez);g.add(h);}
  for(let j=0;j<3;j++){
   const bx=rr()*AR.w-AR.w/2,bz=(rr()<.5?-1:1)*(AR.h/2-60-j*26);
   for(let k=0;k<6;k++){const f=new THREE.Mesh(box(16,8,2),lam(0x795548));f.position.set(bx+k*18,5,bz);g.add(f);}
  }
  for(let j=0;j<34;j++){const bx=-AR.w/2+80+rr()*300,bz=-AR.h/2+70+rr()*160;
   put(g,new THREE.Mesh(cone(3,8),lam(0x9ccc65)),bx,bz);}
 },
 g=>{ // 5 城市: 楼房(窗纹理)+垃圾桶
  const wt=winTex();
  for(let j=0;j<13;j++){const[x,z]=edgePos();const h=70+rr()*110;
   const m=new THREE.Mesh(box(46,h,40),new THREE.MeshLambertMaterial({map:wt}));
   m.position.set(x,h/2,z);m.rotation.y=(rr()-.5)*.6;m.castShadow=true;g.add(m);}
  for(let j=0;j<6;j++){const x=rr()*AR.w-AR.w/2,z=rr()*AR.h-AR.h/2;
   put(g,new THREE.Mesh(cyl(5,12),lam(0x546e7a)),x,z);}
 },
 g=>{ // 6 街道: 路灯+汽车
  for(let j=0;j<8;j++){const a=j/8*TAU,x=Math.cos(a)*(AR.w/2-40),z=Math.sin(a)*(AR.h/2-40);
   const p=new THREE.Mesh(cyl(3,54),lam(0x37474f));p.position.set(x,27,z);g.add(p);
   const l=new THREE.Mesh(sph(5),bas(0xfff59d,0xffb300));l.position.set(x,56,z);g.add(l);}
  const CARC=[0xe53935,0x1e88e5,0xfdd835,0x43a047,0x8e24aa];
  for(let j=0;j<6;j++){const[x,z]=edgePos();const col=CARC[j%5];
   const b=new THREE.Mesh(box(40,14,20),lam(col));b.position.set(x,9,z);b.rotation.y=rr()*TAU;b.castShadow=true;g.add(b);
   const t=new THREE.Mesh(box(20,10,18),lam(0xb0bec5));t.position.set(x,20,z);t.rotation.y=b.rotation.y;g.add(t);}
 },
 g=>{ // 7 森林: 树+蘑菇+倒木
  for(let j=0;j<26;j++){const x=rr()<.5?(rr()*AR.w-AR.w/2):(rr()<.5?-AR.w/2+30+rr()*90:AR.w/2-30-rr()*90),z=rr()*AR.h-AR.h/2;
   const tr=new THREE.Mesh(cyl(5,26),lam(0x5d4037));tr.position.set(x,13,z);tr.castShadow=true;g.add(tr);
   const f1=new THREE.Mesh(cone(20,34),lam(0x2e7d32));f1.position.set(x,42,z);f1.castShadow=true;g.add(f1);
   const f2=new THREE.Mesh(cone(15,26),lam(0x388e3c));f2.position.set(x,60,z);g.add(f2);}
  for(let j=0;j<12;j++){const x=rr()*AR.w-AR.w/2,z=rr()*AR.h-AR.h/2;
   const st=new THREE.Mesh(cyl(2,6),lam(0xefebd9));st.position.set(x,3,z);g.add(st);
   const cp=new THREE.Mesh(sph(5),lam(rr()<.5?0xe53935:0x8d6e63));cp.position.set(x,8,z);g.add(cp);}
  for(let j=0;j<5;j++){const[x,z]=edgePos();
   const l=new THREE.Mesh(cyl(6,44),lam(0x4e342e));l.rotation.z=Math.PI/2;l.rotation.y=rr()*TAU;l.position.set(x,6,z);g.add(l);}
 },
];
// ---------- landmarks ----------
const LAND=[
 g=>{const b=new THREE.Mesh(box(50,16,50),lam(0x4a4468));b.position.set(0,8,-390);g.add(b);
  const o=new THREE.Mesh(sph(12),bas(0xb388ff,0x7c4dff));o.position.set(0,36,-390);o.userData.pulse=true;g.add(o);},
 g=>{const w=new THREE.Mesh(geo('pond',()=>new THREE.CircleGeometry(70,20)),bas(0x4fc3f7,0x01579b));w.rotation.x=-Math.PI/2;w.position.set(-430,1.5,310);g.add(w);
  for(let j=0;j<8;j++){const a=j/8*TAU;const rd=new THREE.Mesh(cone(3,16),lam(0x558b2f));rd.position.set(-430+Math.cos(a)*74,8,310+Math.sin(a)*74);g.add(rd);}},
 g=>{for(const pz of[[390,-330],[-430,350]]){const x=pz[0],z=pz[1];
  const t2=new THREE.Mesh(cone(34,92,6),lam(0x1a1214));t2.position.set(x,46,z);g.add(t2);
  const gl=new THREE.Mesh(sph(8),bas(0xff5722,0xff3d00));gl.position.set(x,98,z);gl.userData.pulse=true;g.add(gl);}},
 g=>{const py=new THREE.Mesh(cone(120,92,4),lam(0xd4b452));py.position.set(440,46,-310);py.rotation.y=Math.PI/4;g.add(py);
  const tp=new THREE.Mesh(cone(24,18,4),bas(0xffd54a,0x8d6e00));tp.position.set(440,98,-310);tp.rotation.y=Math.PI/4;g.add(tp);},
 g=>{const b2=new THREE.Mesh(box(90,44,60),lam(0xc62828));b2.position.set(-410,22,-340);g.add(b2);
  const rf=new THREE.Mesh(cone(66,30,4),lam(0x8d6e63));rf.position.set(-410,59,-340);rf.rotation.y=Math.PI/4;g.add(rf);
  const dr=new THREE.Mesh(box(26,30,2),lam(0xffffff));dr.position.set(-410,15,-309);g.add(dr);},
 g=>{const bs=new THREE.Mesh(cyl(46,10),lam(0x90a4ae));bs.position.set(0,5,390);g.add(bs);
  const wa=new THREE.Mesh(cyl(40,4),bas(0x4fc3f7,0x0277bd));wa.position.set(0,11,390);wa.userData.pulse=true;g.add(wa);
  const ct2=new THREE.Mesh(cyl(6,26),lam(0xb0bec5));ct2.position.set(0,22,390);g.add(ct2);},
 g=>{const pl3=new THREE.Mesh(cyl(4,60),lam(0x546e7a));pl3.position.set(-450,30,-370);g.add(pl3);
  const bd=new THREE.Mesh(box(92,52,6),lam(0x263238));bd.position.set(-450,82,-370);g.add(bd);
  const sc=new THREE.Mesh(box(82,42,2),bas(0x00e5ff,0x00838f));sc.position.set(-450,82,-366);sc.userData.pulse=true;g.add(sc);},
 g=>{const b3=new THREE.Mesh(box(70,40,56),lam(0x6d4c41));b3.position.set(410,20,350);g.add(b3);
  const rf2=new THREE.Mesh(cone(56,28,4),lam(0x3e2723));rf2.position.set(410,54,350);rf2.rotation.y=Math.PI/4;g.add(rf2);
  const ch=new THREE.Mesh(box(10,20,10),lam(0x5d4037));ch.position.set(434,66,350);g.add(ch);
  const wd=new THREE.Mesh(sph(4),bas(0xffb300,0xff6f00));wd.position.set(410,26,379);g.add(wd);},
];
// ---------- pools & factories ----------
function take(key){
 usedN[key]=(usedN[key]||0)+1;
 let p=pools[key];if(!p){p=pools[key]=[];}
 let m=p[usedN[key]-1];
 if(!m){m=makeMesh(key);scene.add(m);p.push(m);}
 m.visible=true;
 if(m.userData.ff!==frameId){m.userData.ff=frameId;m.userData.lh=-1;m.userData.plh=-1;m.userData.flash=0;m.userData.pflash=0;}
 return m;
}
function endPool(key){
 const p=pools[key];if(!p)return;
 for(let i=usedN[key]||0;i<p.length;i++)p[i].visible=false;
}
function makeMesh(key){
 const i=key.indexOf(':');const kind=i<0?key:key.slice(0,i);const arg=i<0?'':key.slice(i+1);
 const g=new THREE.Group();
 if(kind==='enemy'){
  const ty=arg.split('|'),type=ty[0],elite=ty[1]==='1';
  const d=ETYPES[type]||ETYPES.grunt;
  const R=Math.round(d.r*(elite?1.25:1));
  const op=type==='ghost'?.55:undefined;
  let body;
  if(type==='tank'){
   body=new THREE.Mesh(box(R*1.7,R*1.5,R*1.5),new THREE.MeshPhongMaterial({color:d.color,shininess:14,specular:0x222831}));
   for(let j=0;j<5;j++){const sp=new THREE.Mesh(cone(3,9),lam(0x546e7a));sp.position.set((j-2)*R*.32,R*.82,0);body.add(sp);}
  }else if(type==='runner'){
   body=new THREE.Mesh(sph(R),new THREE.MeshPhongMaterial({color:d.color,shininess:34,specular:0x33301a}));
   body.scale.set(.8,.85,1.35);
  }else if(type==='sniper'){
   body=new THREE.Mesh(sph(R),new THREE.MeshPhongMaterial({color:d.color,shininess:20,specular:0x2a2028}));
   const br3=new THREE.Mesh(cyl(2.2,20),lam(0x37474f));br3.rotation.x=Math.PI/2;br3.position.set(0,R*.2,R*1.1);body.add(br3);
  }else if(type==='shooter'){
   body=new THREE.Mesh(sph(R),new THREE.MeshPhongMaterial({color:d.color,shininess:22,specular:0x1e2a20}));
   const cn2=new THREE.Mesh(cyl(2.6,11),lam(0x2e7d32));cn2.rotation.x=Math.PI/2;cn2.position.set(0,R*.15,R*.95);body.add(cn2);
  }else if(type==='splitter'){
   body=new THREE.Mesh(lumpy(R),new THREE.MeshPhongMaterial({color:d.color,shininess:24,specular:0x1a2a2e}));
   const half=new THREE.Mesh(lumpy(Math.round(R*.55)),new THREE.MeshPhongMaterial({color:d.color,shininess:24,specular:0x1a2a2e}));
   half.position.set(R*.75,R*.3,R*.2);body.add(half);
  }else{
   body=new THREE.Mesh(lumpy(R),new THREE.MeshPhongMaterial({color:d.color,shininess:18,specular:0x241c14,transparent:op!==undefined,opacity:op===undefined?1:op}));
  }
  body.position.y=R;body.castShadow=true;g.add(body);
  if(R>=10){
   for(const sx of[-1,1]){
    const w=new THREE.Mesh(sph(Math.max(2,R*.22)),bas(0xffffff));w.position.set(sx*R*.38,R*1.25,R*.72);g.add(w);
    const pu=new THREE.Mesh(sph(Math.max(1.2,R*.12)),bas(0x1a1a24));pu.position.set(sx*R*.38,R*1.25,R*.86);g.add(pu);
   }
  }
  if(type==='charger'){for(const sx of[-1,1]){const h=new THREE.Mesh(cone(3,10),lam(0xd84315));h.position.set(sx*R*.6,R*1.7,0);h.rotation.z=sx*-.5;g.add(h);}}
  if(type==='healer'){const c1=new THREE.Mesh(box(3,10,3),bas(0xffffff,0x888888));c1.position.set(0,R*2.1,0);g.add(c1);
   const c2=new THREE.Mesh(box(10,3,3),bas(0xffffff,0x888888));c2.position.set(0,R*2.1,0);g.add(c2);}
  if(type==='bomber'){const f=new THREE.Mesh(cyl(1.2,8),lam(0x5d4037));f.position.set(0,R*2,0);g.add(f);
   const tip=new THREE.Mesh(sph(2.4),bas(0xffeb3b,0xff9800));tip.position.set(0,R*2.4,0);g.add(tip);}
  if(d.boss){for(let j=0;j<6;j++){const a=j/6*TAU;const c=new THREE.Mesh(cone(4,12),bas(0xffd54a,0x8d6e00));
    c.position.set(Math.cos(a)*R*.6,R*1.95,Math.sin(a)*R*.6);g.add(c);}}
  if(elite){const ring=new THREE.Mesh(geo('tor',()=>new THREE.TorusGeometry(1,0.12,6,20)),bas(0xffd54a,0x6d4c00));
    ring.rotation.x=Math.PI/2;ring.scale.setScalar(R*1.35);ring.position.y=2;g.add(ring);}
  g.userData.body=body;g.userData.R=R;
  return g;
 }
 if(kind==='player'){
  const ci=+arg||0;
  const ghOp=ci===14?.72:undefined;
  const body=new THREE.Mesh(lumpy(13),new THREE.MeshPhongMaterial({color:SKIN3[clamp(ci,0,17)],shininess:26,specular:0x33261a,transparent:ghOp!==undefined,opacity:ghOp===undefined?1:ghOp}));
  body.scale.set(1,1.25,.85);body.position.y=15;body.castShadow=true;g.add(body);
  const ol=new THREE.Mesh(lumpy(13),new THREE.MeshBasicMaterial({color:0x241a10,side:THREE.BackSide}));
  ol.scale.set(1.08,1.35,.92);ol.position.y=15;g.add(ol);
  const eg=new THREE.Group();
  for(const sx of[-1,1]){
   const w=new THREE.Mesh(sph(3.4),bas(0xffffff));w.position.set(sx*5,19,9.5);eg.add(w);
   const pu=new THREE.Mesh(sph(1.8),bas(0x1a1a24));pu.position.set(sx*5,19,11.6);eg.add(pu);
  }
  g.add(eg);g.userData.eyes=eg;
  for(const sx of[-1,1]){const ch=new THREE.Mesh(sph(2.4),bas(0xf48fb1));ch.position.set(sx*8.5,13.5,8.6);ch.scale.set(1,.55,.5);g.add(ch);}
  const mo=new THREE.Mesh(sph(2.2),bas(0x4e342e));mo.position.set(0,13,11);mo.scale.set(1.6,.7,.6);g.add(mo);
  const st=new THREE.Mesh(cyl(1.2,7),lam(0x66bb6a));st.position.set(1,30,0);st.rotation.z=-.3;g.add(st);
  const lf=new THREE.Mesh(sph(3.4),lam(0x81c784));lf.position.set(4,33,0);lf.scale.set(1.5,.6,1);g.add(lf);
  if(ci===6){const cr=new THREE.Mesh(geo('tor2',()=>new THREE.TorusGeometry(8,1.6,6,14)),bas(0xffd54a,0x6d4c00));
   cr.rotation.x=Math.PI/2;cr.position.y=29;g.add(cr);}
  if(ci===2){const hm=new THREE.Mesh(sph(12),lam(0x78909c));hm.scale.set(1,.6,1);hm.position.y=24;g.add(hm);}
  if(ci===4){const bd=new THREE.Mesh(box(26,4,22),bas(0xe53935,0x5a0000));bd.position.y=27;g.add(bd);}
  if(ci===13){const hat=new THREE.Mesh(cone(12,22),lam(0x4527a0));hat.position.y=36;g.add(hat);
   const br2=new THREE.Mesh(cyl(14,2),lam(0x4527a0));br2.position.y=26;g.add(br2);}
  if(ci===16){const st2=new THREE.Mesh(cyl(17,3),lam(0xd4b452));st2.position.y=27;g.add(st2);
   const tp2=new THREE.Mesh(cyl(9,9),lam(0xc5a24a));tp2.position.y=31;g.add(tp2);}
  if(ci===7){const co=new THREE.Mesh(geo('tor3',()=>new THREE.TorusGeometry(9,2.4,6,14)),lam(0x212121));co.rotation.x=Math.PI/2;co.position.y=8;g.add(co);
   const gm2=new THREE.Mesh(sph(3),bas(0xe53935,0x8e0000));gm2.position.set(0,12,11);g.add(gm2);}
  if(ci===8){const lr=new THREE.Mesh(cone(3,14),bas(0xffee58,0xf9a825));lr.position.y=37;g.add(lr);}
  if(ci===9){const bm=new THREE.Mesh(sph(9),lam(0x37474f));bm.position.y=30;g.add(bm);
   const fu=new THREE.Mesh(cyl(1,6),lam(0x8d6e63));fu.position.set(3,38,0);fu.rotation.z=-.4;g.add(fu);}
  if(ci===11){for(let j=0;j<3;j++){const ic=new THREE.Mesh(cone(3,10),bas(0xe1f5fe,0x4fc3f7));ic.position.set((j-1)*7,31,0);g.add(ic);}}
  if(ci===12){for(let j=0;j<6;j++){const a2=j/6*TAU;const sp2=new THREE.Mesh(cone(2,7),lam(0x33691e));sp2.position.set(Math.cos(a2)*12,16,Math.sin(a2)*12);sp2.rotation.z=Math.cos(a2)*.8;sp2.rotation.x=-Math.sin(a2)*.8;g.add(sp2);}}
  if(ci===15){const di=new THREE.Mesh(box(7,7,7),bas(0xffffff));di.position.set(-11,14,6);di.rotation.set(.5,.6,0);g.add(di);}
  const ft=new THREE.Group();
  for(const sx of[-1,1]){const f2=new THREE.Mesh(sph(4),lam(0x5d4037));f2.position.set(sx*6,3,2);f2.scale.set(1,.7,1.3);ft.add(f2);}
  g.add(ft);g.userData.feet=ft;
  const wcol=parseInt((((WEAPONS[c.start]||{}).color)||'#ffd54a').replace('#',''),16)||0xffd54a;
  const wgp=new THREE.Group();
  const gb=new THREE.Mesh(box(5,5,13),lam(0x37474f));gb.position.set(0,0,4);wgp.add(gb);
  const gr2=new THREE.Mesh(cyl(2,9),lam(wcol));gr2.rotation.x=Math.PI/2;gr2.position.set(0,1.2,12);wgp.add(gr2);
  wgp.position.set(11,12,6);wgp.rotation.y=-.35;g.add(wgp);g.userData.gun=wgp;
  g.userData.body=body;
  return g;
 }
 if(kind==='bullet'){const pp=arg.split('|');const m=new THREE.Mesh(sph(+pp[1]||4),bas(parseInt((pp[0]||'ffffff').replace('#',''),16)||0xffffff,0x333333));m.position.y=6;return m;}
 if(kind==='ebullet'){const m=new THREE.Mesh(sph(6),bas(0xff5252,0xd50000));m.position.y=8;return m;}
 if(kind==='gem'){const m=new THREE.Mesh(geo('oct',()=>new THREE.OctahedronGeometry(6)),bas(0x69f0ae,0x1b5e20));m.position.y=7;return m;}
 if(kind==='mat'){const m=new THREE.Mesh(cyl(5,2.5),bas(0xffd54a,0x7a5c00));m.position.y=4;return m;}
 if(kind==='boom'){const m=new THREE.Mesh(sph(10),new THREE.MeshBasicMaterial({color:0xff7043,transparent:true,opacity:.6,depthWrite:false}));m.position.y=8;return m;}
 if(kind==='orb'){const m=new THREE.Mesh(sph(7),bas(parseInt((arg||'ffffff').replace('#',''),16)||0xffffff,0x555555));m.position.y=10;return m;}
 return g;
}
// ---------- per-frame sync ----------
function syncEntities(t,dt){
 frameId++;
 for(const k in usedN)usedN[k]=0;
 const ps=players();
 ps.forEach((pl,i)=>{
  const m=take('player:'+(pl.charIdx||0));
  m.position.set(pl.x-AR.w/2,0,pl.y-AR.h/2);
  const mv=pl.moving?Math.sin(t*14)*.08:0;
  m.scale.set(1+mv,1-mv,1+mv);
  m.position.y=pl.moving?Math.abs(Math.sin(t*10+i))*3.5:0;
  let ne=null,nd2=1e12;
  for(const e of G.enemies){const ddx=e.x-pl.x,ddy=e.y-pl.y,dd=ddx*ddx+ddy*ddy;if(dd<nd2){nd2=dd;ne=e;}}
  m.rotation.y=ne?Math.atan2(ne.x-pl.x,ne.y-pl.y):Math.sin(t*2+i)*.08;
  const eg2=m.userData.eyes;
  if(eg2){const bp=(t*.55+i*.37)%1;eg2.scale.y=bp<.045?.12:1;
   if(pl.hp>0&&pl.hp<pl.maxhp*.3)eg2.scale.y=Math.min(eg2.scale.y,.6);}
  const ft2=m.userData.feet;
  if(ft2)ft2.children.forEach((f2,j)=>{f2.position.z=2+(pl.moving?Math.sin(t*14+j*Math.PI)*3.5:0);});
  const gun=m.userData.gun;
  if(gun)gun.position.z=6+(pl.moving?Math.sin(t*16)*1:.6*Math.sin(t*3));
  m.visible=pl.hp>0||Math.floor(t*10)%2===0;
  if(m.userData.plh===undefined||m.userData.plh<0||pl.hp>m.userData.plh+1)m.userData.plh=pl.hp;
  else if(pl.hp<m.userData.plh-.01)m.userData.pflash=1;
  m.userData.plh=pl.hp;
  const pb=m.userData.body;
  if(pb){
   if(m.userData.pflash>0){m.userData.pflash=Math.max(0,m.userData.pflash-dt*4);pb.material.emissive.setRGB(m.userData.pflash*.85,0,0);}
   else if(pb.material.emissive.r>0)pb.material.emissive.setRGB(0,0,0);
  }
 });
 for(const e of G.enemies){
  const m=take('enemy:'+e.type+'|'+(e.elite?1:0));
  m.position.set(e.x-AR.w/2,0,e.y-AR.h/2);
  let np=null,npd=1e12;
  for(const pl2 of ps){const ddx2=e.x-pl2.x,ddy2=e.y-pl2.y,dd2=ddx2*ddx2+ddy2*ddy2;if(dd2<npd){npd=dd2;np=pl2;}}
  if(np)m.rotation.y=Math.atan2(np.x-e.x,np.y-e.y);
  const sq=e.dashT>0?1.15:1;
  m.scale.set(sq,2-sq,sq);
  m.position.y=e.type==='ghost'?Math.sin(t*3)*4:Math.sin(t*7+e.x*.13)*1.2;
  if(m.userData.lh===undefined||m.userData.lh<0||e.hp>m.userData.lh+1)m.userData.lh=e.hp;
  else if(e.hp<m.userData.lh-.01)m.userData.flash=1;
  m.userData.lh=e.hp;
  const b=m.userData.body;
  if(b){
   if(m.userData.flash>0){m.userData.flash=Math.max(0,(m.userData.flash||0)-dt*6);b.material.emissive.setRGB(m.userData.flash*.9,m.userData.flash*.9,m.userData.flash*.9);}
   else if(b.material.emissive.r>0)b.material.emissive.setRGB(0,0,0);
  }
 }
 for(const pe of prevE){
  if(G.enemies.indexOf(pe)<0&&pe.hp<=0&&!pe.deadFx){
   pe.deadFx=true;
   const gm=makeMesh('enemy:'+pe.type+'|'+(pe.elite?1:0));
   gm.traverse(o=>{if(o.material)o.material=o.material.clone();});
   gm.position.set(pe.x-AR.w/2,0,pe.y-AR.h/2);
   gm.userData.lh=-1;scene.add(gm);
   ghosts.push({m:gm,ttl:.32});
  }
 }
 prevE=G.enemies.slice();
 for(let j=ghosts.length-1;j>=0;j--){
  const g2=ghosts[j];g2.ttl-=dt;
  const f=Math.max(0,g2.ttl/.32);
  g2.m.scale.setScalar(1+(1-f)*.7);
  g2.m.traverse(o=>{if(o.material){o.material.transparent=true;o.material.opacity=f*.85;}});
  if(g2.ttl<=0){scene.remove(g2.m);ghosts.splice(j,1);}
 }
 for(const b of G.bullets){const m=take('bullet:'+(b.color||'#ffffff')+'|'+(b.r||4));m.position.set(b.x-AR.w/2,0,b.y-AR.h/2);}
 for(const b of G.ebullets){const m=take('ebullet');m.position.set(b.x-AR.w/2,0,b.y-AR.h/2);}
 for(const g of G.gems){const m=take('gem');m.position.set(g.x-AR.w/2,2+Math.sin(t*4+g.x)*2,g.y-AR.h/2);m.rotation.y=t*3;}
 for(const m of G.mats){const o=take('mat');o.position.set(m.x-AR.w/2,3,m.y-AR.h/2);o.rotation.z=t*2;}
 for(const bo of G.booms){const o=take('boom');const f=clamp(bo.t/.35,0,1);
  o.position.set(bo.x-AR.w/2,4,bo.y-AR.h/2);o.scale.setScalar(Math.max(.2,(1-f)*bo.r/10+1));o.material.opacity=f*.6;}
 for(const pl of ps)for(const w of pl.weapons){
  const def=WEAPONS[w.key];if(!def||def.kind!=='orb')continue;
  const rng=def.range*(1+pl.rng/100);
  for(let j=0;j<3;j++){const a=t*4+j*TAU/3;
   const o=take('orb:'+(def.color||'#ffffff'));
   o.position.set(pl.x-AR.w/2+Math.cos(a)*rng,10,pl.y-AR.h/2+Math.sin(a)*rng);}
 }
 endPool('player:0');ps.forEach((pl)=>endPool('player:'+(pl.charIdx||0)));
 for(const k in usedN)endPool(k);
}
// ---------- dynamic effects ----------
function particles(dt,t){
 if(!partP)return;
 const T=T3[curTheme%T3.length],md=T.part.mode,a=partP.geometry.attributes.position.array;
 for(let j=0;j<partD.length;j++){
  const d=partD[j];let x=a[j*3],y=a[j*3+1],z=a[j*3+2];
  if(md==='rain'){y-=200*dt;x+=30*dt;if(y<2){y=190;x=rr()*AR.w-AR.w/2;z=rr()*AR.h-AR.h/2;}}
  else if(md==='ember'){y+=26*dt;x+=Math.sin(t*2+d.ph)*14*dt;if(y>170){y=4;}}
  else if(md==='leaf'){y-=16*dt;x+=Math.sin(t*1.5+d.ph)*22*dt;z+=Math.cos(t+d.ph)*10*dt;if(y<2)y=160;}
  else if(md==='sand'){x+=90*dt;y+=Math.sin(t*3+d.ph)*8*dt;if(x>AR.w/2+30)x=-AR.w/2-30;}
  else{x+=d.vx*dt+Math.sin(t+d.ph)*6*dt;y+=Math.sin(t*1.2+d.ph)*5*dt;z+=d.vz*dt;}
  a[j*3]=x;a[j*3+1]=Math.max(1,y);a[j*3+2]=z;
 }
 partP.geometry.attributes.position.needsUpdate=true;
 partP.material.opacity=md==='rain'?.5:.7;
}
const _c1=new THREE.Color(),_c2=new THREE.Color();
function dayNight(dt){
 const T=T3[curTheme%T3.length];
 if(!T.dayNight){ambL.intensity=T.amb;dirL.intensity=T.dir;dirL.color.setHex(0xffffff);hemi.intensity=.4;if(starP)starP.material.opacity=0;return;}
 dayT+=dt;
 const ph=Math.sin(dayT*.05);
 dirL.intensity=T.dir*(.72+.28*ph);
 ambL.intensity=T.amb*(.82+.18*ph);
 hemi.intensity=.4*(.8+.2*ph);
 if(starP)starP.material.opacity=clamp(-ph-.15,0,1)*.9;
 _c1.setHex(0xffffff);_c2.setHex(ph>0?0xffe0b2:0x9fa8da);
 dirL.color.lerpColors(_c2,_c1,Math.abs(ph)*.7+.3);
}
function propsAnim(dt,t){
 if(!propG)return;
 propG.traverse(o=>{
  if(o.userData.spin)o.rotation.z+=dt*1.4;
  else if(o.userData.pulse)o.scale.setScalar(1+Math.sin(t*3+o.position.x*.05)*.13);
 });
}
let inited=false,failed=false,menuBuilt=false,stormT=6,flashT=0;
function frame(dt){
 if(failed)return;
 if(!inited){try{init();inited=true;}catch(e){failed=true;return;}}
 if((G.mapTheme||0)!==curTheme)buildTheme(G.mapTheme||0);
 const t=performance.now()/1000;
 syncEntities(t,dt);particles(dt,t);dayNight(dt);propsAnim(dt,t);
 const TT=T3[curTheme%T3.length];
 if(TT.dayNight){
  stormT-=dt;if(stormT<=0){stormT=8+Math.random()*14;flashT=.22;}
  if(flashT>0){flashT-=dt;const f2=Math.max(0,flashT/.22);dirL.intensity+=f2*2.4;hemi.intensity+=f2*1.3;ambL.intensity+=f2*.7;}
 }
 const ps=players();let tx=0,ty=0;
 for(const p of ps){tx+=p.x;ty+=p.y;}
 tx/=ps.length;ty/=ps.length;
 const sh=G.shake>0?G.shake:0;
 const ox=tx-AR.w/2,oz=ty-AR.h/2;
 const k=1-Math.pow(.0005,dt);
 camPos.x+=(ox-camPos.x)*k;camPos.y+=(330+Math.sin(t*.7)*3-camPos.y)*k;camPos.z+=(oz+250-camPos.z)*k;
 camera.position.set(camPos.x+(sh?rnd(-sh,sh):0),camPos.y+(sh?rnd(-sh,sh):0),camPos.z);
 dirL.target.position.set(ox,0,oz);dirL.position.set(ox+220,430,oz+170);
 camera.lookAt(ox,0,oz-30);
 plight.position.set(ps[0].x-AR.w/2,55,ps[0].y-AR.h/2);
 renderer.render(scene,camera);
}
function project(x,y,z){
 _v.set(x-AR.w/2,z||0,y-AR.h/2).project(camera);
 if(_v.z>1)return null;
 return{x:(_v.x+1)/2*W,y:(1-_v.y)/2*H};
}
function menuFrame(t){
 if(failed)return;
 if(!inited){try{init();inited=true;}catch(e){failed=true;return;}}
 if(!menuBuilt){menuBuilt=true;buildTheme(Math.floor(Math.random()*MAPS.length));}
 if(G.player)syncEntities(t,.016);
 const a=t*.12;
 camera.position.set(Math.sin(a)*440,310,Math.cos(a)*440);
 camera.lookAt(0,20,0);
 dirL.target.position.set(0,0,0);dirL.position.set(220,430,170);
 plight.position.set(Math.sin(a)*180,55,Math.cos(a)*180);
 particles(.016,t);dayNight(.016);propsAnim(.016,t);
 renderer.render(scene,camera);
}
return{active:true,frame,project,menuFrame,themeName(){return(MAPS[curTheme]||{}).name||'';}};
})();
