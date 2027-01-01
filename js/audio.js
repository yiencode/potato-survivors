'use strict';
const AU={ctx:null,sfxGain:null,musicGain:null,muted:false,
 init(){
  if(this.ctx)return;
  if(typeof window==='undefined')return;
  const C=window.AudioContext||window.webkitAudioContext;
  if(!C)return;
  this.ctx=new C();
  this.sfxGain=this.ctx.createGain();this.sfxGain.connect(this.ctx.destination);this.sfxGain.gain.value=.9;
  this.musicGain=this.ctx.createGain();this.musicGain.connect(this.ctx.destination);this.musicGain.gain.value=.3;
 },
 resume(){if(this.ctx&&this.ctx.state==='suspended')this.ctx.resume();},
 suspend(){if(this.ctx&&this.ctx.state==='running')this.ctx.suspend();},
 mute(m){
  this.muted=m;
  if(this.musicGain)this.musicGain.gain.value=m?0:.3;
  if(this.sfxGain)this.sfxGain.gain.value=m?0:.9;
 }
};
function tone(f,dur,type,vol,slide){
 AU.init();if(!AU.ctx||AU.muted)return;
 const t=AU.ctx.currentTime;
 const o=AU.ctx.createOscillator(),g=AU.ctx.createGain();
 o.type=type;o.frequency.setValueAtTime(f,t);
 if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,slide),t+dur);
 g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);
 o.connect(g);g.connect(AU.sfxGain);o.start(t);o.stop(t+dur+.02);
}
function noise(dur,vol,cut,hp){
 AU.init();if(!AU.ctx||AU.muted)return;
 const t=AU.ctx.currentTime,len=Math.max(1,AU.ctx.sampleRate*dur|0);
 const buf=AU.ctx.createBuffer(1,len,AU.ctx.sampleRate),d=buf.getChannelData(0);
 for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len);
 const s=AU.ctx.createBufferSource();s.buffer=buf;
 const f=AU.ctx.createBiquadFilter();f.type=hp?'highpass':'lowpass';f.frequency.value=cut||1200;
 const g=AU.ctx.createGain();g.gain.value=vol;
 s.connect(f);f.connect(g);g.connect(AU.sfxGain);s.start(t);
}
const S={
 shot(kind){
  if(kind==='smg'){tone(880,.05,'square',.05,440);}
  else if(kind==='shotgun'){noise(.09,.14,900);tone(200,.09,'sawtooth',.09,80);}
  else{tone(660,.06,'square',.06,220);noise(.03,.05,2400,1);}
 },
 eshot(){tone(240,.07,'sawtooth',.05,120);},
 orb(){tone(320,.05,'triangle',.03,430);},
 hit(){noise(.04,.09,1600,1);},
 kill(){tone(210,.12,'sawtooth',.09,60);noise(.07,.09,600);},
 explode(){noise(.16,.16,500);tone(120,.22,'sawtooth',.1,45);},
 bossKill(){tone(110,.5,'sawtooth',.13,40);noise(.4,.15,400);tone(55,.6,'triangle',.11,30);},
 hurt(){tone(150,.18,'sawtooth',.12,55);noise(.1,.09,500);},
 gem(){tone(1100,.06,'sine',.06,1700);},
 mat(){tone(880,.05,'sine',.05,1250);},
 levelup(){[523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f,.13,'triangle',.09),i*70));},
 buy(){tone(780,.07,'triangle',.08);setTimeout(()=>tone(1170,.1,'triangle',.08),60);},
 heal(){[660,880].forEach((f,i)=>setTimeout(()=>tone(f,.1,'sine',.07),i*80));},
 deny(){tone(150,.13,'square',.07,90);},
 wave(){[392,523,659].forEach((f,i)=>setTimeout(()=>tone(f,.15,'triangle',.09),i*90));},
 bossHorn(){tone(98,.6,'sawtooth',.12,196);tone(147,.6,'sawtooth',.07,294);},
 win(){[523,659,784,1047,1319].forEach((f,i)=>setTimeout(()=>tone(f,.2,'triangle',.1),i*110));},
 lose(){[440,349,294,220].forEach((f,i)=>setTimeout(()=>tone(f,.24,'sawtooth',.09),i*150));},
 click(){tone(600,.04,'square',.04);}
};
const mf=m=>440*Math.pow(2,(m-69)/12);
function mNote(f,t,dur,type,vol){
 if(!AU.ctx)return;
 const o=AU.ctx.createOscillator(),g=AU.ctx.createGain();
 o.type=type;o.frequency.value=f;
 g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);
 o.connect(g);g.connect(AU.musicGain);o.start(t);o.stop(t+dur+.02);
}
function mKick(t){
 const o=AU.ctx.createOscillator(),g=AU.ctx.createGain();
 o.type='sine';o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(38,t+.12);
 g.gain.setValueAtTime(.5,t);g.gain.exponentialRampToValueAtTime(.001,t+.13);
 o.connect(g);g.connect(AU.musicGain);o.start(t);o.stop(t+.15);
}
function mHat(t){
 const len=Math.max(1,AU.ctx.sampleRate*.04|0);
 const buf=AU.ctx.createBuffer(1,len,AU.ctx.sampleRate),d=buf.getChannelData(0);
 for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len);
 const s=AU.ctx.createBufferSource();s.buffer=buf;
 const f=AU.ctx.createBiquadFilter();f.type='highpass';f.frequency.value=6000;
 const g=AU.ctx.createGain();g.gain.value=.12;
 s.connect(f);f.connect(g);g.connect(AU.musicGain);s.start(t);
}
function mPluck(f,t,dur,vol){
 if(!AU.ctx)return;
 const o=AU.ctx.createOscillator(),g=AU.ctx.createGain(),fl=AU.ctx.createBiquadFilter();
 o.type='square';o.frequency.value=f;
 fl.type='lowpass';fl.frequency.value=2400;
 g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);
 o.connect(fl);fl.connect(g);g.connect(AU.musicGain);o.start(t);o.stop(t+dur+.02);
}
function mSnare(t){
 const len=Math.max(1,AU.ctx.sampleRate*.08|0);
 const buf=AU.ctx.createBuffer(1,len,AU.ctx.sampleRate),d=buf.getChannelData(0);
 for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len);
 const s=AU.ctx.createBufferSource();s.buffer=buf;
 const f=AU.ctx.createBiquadFilter();f.type='bandpass';f.frequency.value=1900;
 const g=AU.ctx.createGain();g.gain.value=.13;
 s.connect(f);f.connect(g);g.connect(AU.musicGain);s.start(t);
}
const MUSIC={
 name:null,step:0,nextT:0,timer:null,
 songs:{
  menu:{bpm:92,bass:[45,0,0,0,41,0,0,0,43,0,0,0,48,0,0,0],lead:[69,0,72,0,76,0,74,72,71,0,74,0,72,0,69,0],arp:[81,0,0,84,0,0,80,0,0,79,0,0,84,0,0,0]},
  battle:{bpm:142,bass:[40,40,0,40,43,0,40,0,38,38,0,38,45,0,43,0],lead:[76,76,79,76,74,76,79,81,74,77,81,77,76,79,83,79],arp:[64,0,67,0,69,0,67,0,62,0,65,0,69,0,67,0]},
  boss:{bpm:164,bass:[33,33,36,33,33,33,39,36,31,31,34,31,31,31,38,36],lead:[69,69,0,72,69,0,75,72,68,68,0,71,68,0,74,71],arp:[57,0,60,0,64,0,60,0,56,0,59,0,62,0,59,0]},
  shop:{bpm:104,bass:[48,0,0,52,0,0,55,0,50,0,0,53,0,0,48,0],lead:[72,0,76,79,0,76,72,0,74,0,77,81,0,77,74,0],arp:[79,0,83,0,86,0,83,0,77,0,81,0,84,0,81,0]}
 },
 set(n){
  AU.init();if(!AU.ctx)return;
  AU.resume();
  if(n===this.name)return;
  this.stop();
  if(!n||!this.songs[n])return;
  this.name=n;this.step=0;this.nextT=AU.ctx.currentTime+.06;
  const s=this.songs[n];
  this.timer=setInterval(()=>{
   const c=AU.ctx,spb=60/s.bpm/2;
   while(this.nextT<c.currentTime+.15){
    const i=this.step%16,t=this.nextT;
    const b=s.bass[i];if(b)mNote(mf(b),t,spb*1.9,'triangle',.55);
    const l=s.lead[i];if(l)mPluck(mf(l),t,spb*.85,.14);
    const a=s.arp&&s.arp[i];if(a)mNote(mf(a),t,spb*.5,'triangle',.06);
    if(i%4===0)mKick(t);
    if(i%8===4)mSnare(t);
    if(i%2===1)mHat(t);
    if(Math.floor(this.step/16)%4===3&&i>=12)mHat(t);
    this.step++;this.nextT+=spb;
   }
  },30);
 },
 stop(){if(this.timer){clearInterval(this.timer);this.timer=null;}this.name=null;}
};
