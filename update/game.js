/* HC-VERSION: 1.5.2 */
/* HC-NOTES: 新增：每日签到、任务、成就、宝箱、挑战模式、场上道具、天气、森林和火山关卡 */
var SAL=0,SAR=0,UOX=0;
(function(){try{
  const st=document.createElement('style');
  st.textContent='html,body{position:fixed;inset:0;width:100%;height:100%;margin:0;background:#000;overflow:hidden;overscroll-behavior:none}canvas{display:block;background:#000}';
  document.head.appendChild(st);
  const vp=document.querySelector('meta[name=viewport]');if(vp)vp.content='width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover';
  const tc=document.querySelector('meta[name=theme-color]');if(tc)tc.content='#000000';
  window.scrollTo(0,1);
}catch(e){}})();
const cv=document.getElementById('c');
let ctx=cv.getContext('2d',{alpha:false,desynchronized:true})||cv.getContext('2d');
let W,H,S=1,DPR=1;
function qcap(){try{return [1,1.5,3][SAVE.q]||3}catch(e){return 3}}
function resize(){DPR=Math.min(devicePixelRatio||1,qcap())*(typeof RS==='number'?RS:1);const por=innerHeight>innerWidth,LW=por?innerHeight:innerWidth,LH=por?innerWidth:innerHeight;
  W=cv.width=Math.round(LW*DPR);H=cv.height=Math.round(LH*DPR);S=H/420;
  try{ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high'}catch(e){}
  try{
    if(cv.style)cv.style.cssText=por?`position:fixed;left:0;top:0;width:${LW}px;height:${LH}px;transform-origin:0 0;transform:translateX(${innerWidth}px) rotate(90deg);will-change:transform;contain:strict`:`position:fixed;left:0;top:0;width:100vw;height:100vh;height:100dvh;transform:translateZ(0);will-change:transform;contain:strict`;
    readSafe(por);
  }catch(e){}
}
function readSafe(por){
  const d=document.createElement('div');
  d.style.cssText='position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)';
  document.body.appendChild(d);const cs=getComputedStyle(d);
  const t=parseFloat(cs.paddingTop)||0,r=parseFloat(cs.paddingRight)||0,b=parseFloat(cs.paddingBottom)||0,l=parseFloat(cs.paddingLeft)||0;
  document.body.removeChild(d);
  SAL=Math.min(60,por?t:l)*DPR;SAR=Math.min(60,por?b:r)*DPR;
}
function withSafe(fn){const oW=W,oX=UOX;UOX=SAL;W=oW-SAL-SAR;ctx.save();ctx.translate(SAL,0);try{fn()}finally{ctx.restore();W=oW;UOX=oX}}
function mapPt(cx,cy){return innerHeight>innerWidth?{x:cy*DPR,y:(innerWidth-cx)*DPR}:{x:cx*DPR,y:cy*DPR}}
function nativeFS(){
  try{if(window.plus&&plus.navigator){if(plus.navigator.setFullscreen)plus.navigator.setFullscreen(true);if(plus.navigator.hideSystemNavigation)plus.navigator.hideSystemNavigation();if(plus.screen&&plus.screen.lockOrientation)plus.screen.lockOrientation('landscape-primary')}}catch(e){}
  try{if(window.api&&api.setFullScreen){api.setFullScreen({fullScreen:true});if(api.setScreenOrientation)api.setScreenOrientation({orientation:'landscape_left'})}}catch(e){}
  try{if(window.StatusBar&&StatusBar.hide)StatusBar.hide()}catch(e){}
  try{if(window.AndroidFullScreen&&AndroidFullScreen.immersiveMode)AndroidFullScreen.immersiveMode(function(){},function(){})}catch(e){}
  try{const C=window.Capacitor&&window.Capacitor.Plugins;if(C){if(C.StatusBar&&C.StatusBar.hide)C.StatusBar.hide();if(C.SystemBars&&C.SystemBars.hide)C.SystemBars.hide();if(C.ScreenOrientation&&C.ScreenOrientation.lock)C.ScreenOrientation.lock({orientation:'landscape'})}}catch(e){}
  try{if(window.AndroidBridge&&AndroidBridge.hideSystemBars)AndroidBridge.hideSystemBars()}catch(e){}
}
document.addEventListener('plusready',nativeFS);document.addEventListener('deviceready',nativeFS);
function lockLand(){try{if(screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}
function enterFS(){
  nativeFS();
  try{
    const el=document.documentElement,rq=el.requestFullscreen||el.webkitRequestFullscreen||el.mozRequestFullScreen||el.msRequestFullscreen;
    if(rq&&!document.fullscreenElement&&!document.webkitFullscreenElement){
      let pr;
      try{pr=rq.call(el,{navigationUI:'hide'})}catch(e){try{pr=rq.call(el)}catch(e2){}}
      if(pr&&pr.then)pr.then(lockLand).catch(()=>{try{const p2=rq.call(el);if(p2&&p2.then)p2.then(lockLand).catch(()=>{})}catch(e){}});else lockLand();
    }else lockLand();
  }catch(e){}
}
try{document.addEventListener('fullscreenchange',()=>{if(document.fullscreenElement)lockLand()});document.addEventListener('webkitfullscreenchange',lockLand)}catch(e){}
let fsLast=0;
function isFS(){try{return !!(document.fullscreenElement||document.webkitFullscreenElement||(window.matchMedia&&(matchMedia('(display-mode: fullscreen)').matches||matchMedia('(display-mode: standalone)').matches))||navigator.standalone)}catch(e){return false}}
function tryFS(){const n=Date.now();if(ovl||n-fsLast<1500)return;fsLast=n;nativeFS();if(isFS())return;enterFS()}
addEventListener('touchend',tryFS);addEventListener('click',tryFS);
addEventListener('resize',resize);addEventListener('orientationchange',()=>setTimeout(resize,250));resize();

/* ---------- 存档 / 经济 ---------- */
let SAVE=Object.assign({coins:0,best:0,up:{engine:0,tires:0,susp:0,fuel:0},mute:false,color:0,owned:[0],stage:0,stOwned:[0],q:2,fps:90,bgm:true,sfx:true,ars:true,mt:true,veh:'rally',vehOwned:['rally'],livery:0,livOwned:[0],rim:0,rimOwned:[0],parts:{},ownedP:[]},JSON.parse(localStorage.hc2||localStorage.hc2_bak||'{}'));
SAVE.up=Object.assign({engine:0,tires:0,susp:0,fuel:0,turbo:0,diff:0,nitro:0,brakes:0},SAVE.up);
if(!SAVE.cfgv||SAVE.cfgv<2){SAVE.q=2;SAVE.fps=90;SAVE.cfgv=2}
if(SAVE.mb===undefined)SAVE.mb=1;
SAVE.prog=SAVE.prog||{};
SAVE.aud=Object.assign({m:1,bg:.8,fx:1,en:1,eq:0,sp:true},SAVE.aud||{});
SAVE.stats=Object.assign({runs:0,dist:0,coins:0,flips:0,bs:{}},SAVE.stats||{});
const COLORS=[['#42a5f5','#1565c0','#ffffff','天蓝'],['#ef5350','#b71c1c','#ffd740','赤红'],['#66bb6a','#2e7d32','#ffffff','森绿'],['#ffa726','#e65100','#212121','橙黄'],['#ab47bc','#6a1b9a','#00e5ff','紫罗兰'],['#37474f','#101417','#ffd54f','黑金'],['#fafafa','#9e9e9e','#e53935','珍珠白'],['#f48fb1','#ad1457','#ffffff','粉红'],['#26c6da','#006064','#ffffff','青蓝'],['#c6d62f','#6b7a10','#212121','荧光黄'],['#a1887f','#4e342e','#ffd54f','古铜'],['#cfd8dc','#455a64','#e53935','银灰']];
const PARTS=[['wing','尾翼'],['rack','行李架'],['bar','护杠'],['neon','底盘灯'],['exhaust','侧排气'],['beacon','警灯'],['flag','尾旗'],['lip','前唇'],['scoop','进气口'],['diffuser','扩散器'],['lightbar','顶灯排'],['carbon','碳纤盖']];
const VEHS=[
 {id:'rally',name:'拉力赛车',cost:0,L:[[-40,22],[42,22]],R:20,HEAD:[-4,-40],dm:1,vm:1,km:1,ro:0,fx:0,fy:0,rx:0,ry:0,ho:0,ex:[-72,10],hl:[60,-1],tl:[-62,-4],hd:[6,10],hr:9,info:'均衡 · 越野'},
 {id:'sport',name:'超级跑车',cost:1500,L:[[-46,18],[48,18]],R:17,HEAD:[-6,-26],dm:1.2,vm:1.15,km:1.1,ro:9,fx:8,fy:4,rx:-6,ry:5,ho:5,ex:[-80,12],hl:[67,1],tl:[-70,-3],hd:[14,10],hr:8,info:'加速 +20% · 极速 +15%'},
 {id:'muscle',name:'肌肉跑车',cost:2200,L:[[-44,22],[48,22]],R:20,HEAD:[-6,-32],dm:1.3,vm:1.05,km:1,im:1.1,ro:4,fx:4,fy:2,rx:-6,ry:2,ho:0,ex:[-86,10],hl:[75,0],tl:[-72,-4],hd:[8,10],hr:8,info:'大扭矩 · 加速 +30%',lb:[-72,-30,80,24],wins:[[[-30,-14],[-12,-28],[8,-28],[24,-14]]],skip:[]},
 {id:'formula',name:'方程式赛车',cost:3200,L:[[-46,20],[54,20]],R:19,HEAD:[-8,-26],dm:1.15,vm:1.25,km:.85,im:.8,ro:6,fx:14,fy:2,rx:-14,ry:10,ho:6,ex:[-78,6],hl:[84,8],tl:[-64,0],hd:[4,6],hr:9,info:'极速 +25% · 轻量',lb:[-64,-14,86,16],wins:[],skip:['wing','rack','bar','scoop','lip','carbon','lightbar'],det:false,noArch:true,ps:.95,nw:78},
 {id:'moto',name:'摩托车',cost:2500,L:[[-37,20],[39,20]],R:20,HEAD:[0,-50],dm:1.1,vm:1.2,km:1.15,im:.55,cb:1.5,ro:-4,fx:0,fy:0,rx:22,ry:6,ho:0,ex:[-50,10],hl:[46,3],tl:[-34,2],hd:[6,10],hr:8,info:'空中最灵活 · 极速 +20%',lb:[-34,-19,48,16],wins:[],skip:['wing','rack','bar','scoop','lip','carbon','lightbar','diffuser','exhaust','beacon'],det:false,noArch:true,nw:50},
 {id:'bus',name:'大巴车',cost:3500,L:[[-80,26],[74,26]],R:26,HEAD:[88,-44],dm:.85,vm:.78,km:1.1,im:2.4,fm:1.5,ro:-18,fx:40,fy:14,rx:-40,ry:0,ho:0,ex:[-126,24],hl:[110,14],tl:[-112,10],hd:[0,10],hr:9,info:'超大油箱 · 极稳',lb:[-112,-52,114,34],sb:[320,170,160,110],wins:(()=>{const w=[];for(let i=0;i<6;i++){const x0=-100+i*26;w.push([[x0,-44],[x0+22,-44],[x0+22,-20],[x0,-20]])}w.push([[98,-48],[111,-27],[98,-27]]);return w})(),skip:['wing','scoop','carbon','lip','diffuser','exhaust'],det:false,ps:.72,nw:110}];
const LIVS=['原厂','腰线','双色','号码','闪电','火焰','迷彩','方格','斜纹'];
const RIMS=[['#cfd8dc','银'],['#262626','黑'],['#d4af37','金'],['#d32f2f','红'],['#29b6f6','蓝']];
const LCOST=250,RCOST=150;
const CCOST=200,PCOST=300;
const STAGES=[
 {n:'草原',sky:['#2f8fe6','#8fd3ff','#eaf8ff'],mt:['#9bb8d9','#7fa7b8','#5f9c78'],fog:'#e8f4ff',top:['#2e7d32','#43a047','#8bd35a'],soil:['#9a6b3c','#4a2f18'],g:1,amp:1,mu:1,cost:0,tint:'rgba(255,214,150,.16)'},
 {n:'沙漠',sky:['#f08a3c','#ffd08a','#fff1d8'],mt:['#d9a06b','#c68a55','#b87c45'],fog:'#fff0d6',top:['#b8832f','#d9a84e','#f3d28a'],soil:['#c58a4a','#7a4a22'],g:1,amp:1.15,mu:.9,cost:0,tint:'rgba(255,170,90,.2)'},
 {n:'雪山',sky:['#5d86b8','#b9d3ee','#f2f8ff'],mt:['#b5c7de','#9fb4cf','#8aa0bd'],fog:'#f4f9ff',top:['#cfe0f0','#eef6fd','#ffffff'],soil:['#8d9db0','#4e5d70'],g:1,amp:1,mu:.65,cost:0,tint:'rgba(170,200,255,.14)'},
 {n:'月球',sky:['#05060f','#10142b','#1d2244'],mt:['#3b4060','#2c3050','#232742'],fog:'#0b0d1c',top:['#8e8e99','#b4b4bf','#d6d6df'],soil:['#5a5a66','#2a2a33'],g:.55,amp:1.2,mu:1,cost:0,tint:'rgba(120,130,200,.1)'},
 {n:'森林',sky:['#1f6f5c','#7fc8a9','#e3f5e8'],mt:['#4f8a6a','#3f7656','#2f6347'],fog:'#e6f5ea',top:['#1e6b2a','#2f8f3a','#6fcf6a'],soil:['#6b4a2a','#33210f'],g:1,amp:1.05,mu:.8,cost:0,tint:'rgba(120,220,160,.12)'},
 {n:'火山',sky:['#2a0f0f','#7a2a14','#e0742a'],mt:['#4a2a28','#3a2020','#2a1616'],fog:'#3a1a12',top:['#3b3b3b','#5a4a46','#d4562a'],soil:['#3a2c2a','#150c0b'],g:1,amp:1.35,mu:.95,cost:0,tint:'rgba(255,90,40,.12)'}];
SAVE.stOwned=STAGES.map((s,i)=>i);
let STG=STAGES[SAVE.stage]||STAGES[0];
var airBonus=0,deathT0=0,cpIdx=0,cpBonus=0,fadeT0=0,fadeDur=1500,pressId='',pressT=0,nosState=0,nosT=0,nosIn=false,fdt=.016,lastD=0,pvIdx=0,showSet=false,slowT=0,flipBonus=0,pops=[],nos=0,nitro=1,nosPrev=false,lowT=0,screechT=0,upPage=0,nitroR=null,RS=1,GW=null,vOverride=null,gTab=0;
resize();
let CK=null;
function idbOpen(cb){try{const r=indexedDB.open('hcdb',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>cb(r.result);r.onerror=()=>cb(null)}catch(e){cb(null)}}
function idbPut(s){idbOpen(db=>{if(!db)return;try{db.transaction('kv','readwrite').objectStore('kv').put(s,'save')}catch(e){}})}
function idbGet(cb){idbOpen(db=>{if(!db)return cb(null);try{const q=db.transaction('kv').objectStore('kv').get('save');q.onsuccess=()=>cb(q.result||null);q.onerror=()=>cb(null)}catch(e){cb(null)}})}
let idbT=0;
const save=()=>{CK=null;SAVE.ts=Date.now();const s=JSON.stringify(SAVE);try{localStorage.hc2=s;localStorage.hc2_bak=s}catch(e){}clearTimeout(idbT);idbT=setTimeout(()=>idbPut(s),400)};
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
const MAXLV=8;
const UPS=[
 {id:'engine',name:'引擎',desc:'更强的驱动力',icon:'⚙'},
 {id:'tires',name:'轮胎',desc:'更高极速与抓地',icon:'◎'},
 {id:'susp',name:'悬挂',desc:'更稳的减震',icon:'≋'},
 {id:'fuel',name:'油箱',desc:'更大的油量',icon:'⛽'},
 {id:'turbo',name:'涡轮增压',desc:'低速起步更猛',icon:'🌀'},
 {id:'diff',name:'差速器',desc:'更强的抓地力',icon:'⛓'},
 {id:'nitro',name:'氮气加速',desc:'解锁氮气：点击持续5秒，冷却8秒',icon:'🔥'},
 {id:'brakes',name:'刹车与操控',desc:'刹车更强，空中更灵',icon:'🛑'}];
const BASEC={engine:120,tires:120,susp:120,fuel:120,turbo:200,diff:160,nitro:260,brakes:140};
const costFor=(id,lv)=>Math.round(BASEC[id]*Math.pow(1.55,lv)/10)*10;
const cost=lv=>Math.round(120*Math.pow(1.55,lv)/10)*10;
const tot=()=>SAVE.up.engine+SAVE.up.tires+SAVE.up.susp+SAVE.up.fuel;
const V=()=>VEHS.find(v=>v.id===SAVE.veh)||VEHS[0];
const P0=()=>({drive:950*(1+0.16*SAVE.up.engine)*V().dm,vmax:900*(1+0.09*SAVE.up.tires)*V().vm,
  turbo:SAVE.up.turbo,brakeK:1+0.12*SAVE.up.brakes,ctl:(1+0.06*SAVE.up.brakes)*(V().cb||1),k:(95+7*SAVE.up.susp)*V().km,c:11+1.1*SAVE.up.susp,cap:100*(1+0.25*SAVE.up.fuel)*(V().fm||1),im:V().im||1});
const P=()=>{const p=P0();try{return VXP.p(p)}catch(e){return p}};

/* ---------- 地形 ---------- */
function groundRaw(x){
  const t=Math.max(0,x-600),k=Math.min(1,t/7000),a=(20+115*k)*STG.amp;
  const y=Math.sin(t*0.0045)*a+Math.sin(t*0.011+1.3)*a*0.45+Math.sin(t*0.0021)*a*1.2;
  return 500+y*Math.min(1,x/500);
}
const WSRC=`
function raw(x,amp){var t=Math.max(0,x-600),k=Math.min(1,t/7000),a=(20+115*k)*amp;var y=Math.sin(t*0.0045)*a+Math.sin(t*0.011+1.3)*a*0.45+Math.sin(t*0.0021)*a*1.2;return 500+y*Math.min(1,x/500)}
onmessage=function(e){var d=e.data,n=d.n,a=new Float32Array(n+1),b=d.c*n;for(var i=0;i<=n;i++)a[i]=raw((b+i)*2,d.amp);postMessage({c:d.c,gen:d.gen,a:a},[a.buffer])}
`;
let GCH=new Map(),GREQ=new Set(),GGEN=0;
let GWP=[];
try{
  if(typeof Worker!=='undefined'&&typeof Blob!=='undefined'&&typeof URL!=='undefined'){
    const hc=(typeof navigator!=='undefined'&&navigator.hardwareConcurrency)||4,n=hc>=8?2:1,url=URL.createObjectURL(new Blob([WSRC],{type:'text/javascript'}));
    for(let i=0;i<n;i++){const w=new Worker(url);
      w.onmessage=e=>{const d=e.data;if(d.gen===GGEN){GCH.set(d.c,d.a);GREQ.delete(d.c)}};
      w.onerror=()=>{GWP=[];GW=null};GWP.push(w)}
    GW=GWP[0]||null;
  }
}catch(e){GW=null;GWP=[]}
let gLc=-1e9,gLa=null;
function ground(x){
  const f=x*.5,c=Math.floor(f/512),a=(c===gLc)?gLa:GCH.get(c);
  if(a){if(c!==gLc){gLc=c;gLa=a}const i=f-c*512,i0=i|0,t=i-i0;return a[i0]*(1-t)+a[i0+1]*t}
  if(GWP.length&&!GREQ.has(c)){GREQ.add(c);GWP[((c%GWP.length)+GWP.length)%GWP.length].postMessage({c,n:512,amp:STG.amp,gen:GGEN})}
  return groundRaw(x);
}
function resetGround(){GGEN++;GCH.clear();GREQ.clear();gLc=-1e9;gLa=null}
function prefetch(){
  const base=Math.floor(car.x/1024)*1024;
  for(let x=base-1024;x<=base+4096;x+=1024)ground(x+1);
  if(GCH.size>500)for(const k of [...GCH.keys()])if(Math.abs(k*1024-car.x)>30000)GCH.delete(k);
}
const slope=x=>(ground(x+2)-ground(x-2))/4;
function keep(a,f){let j=0;for(let i=0;i<a.length;i++){const x=a[i];if(f(x))a[j++]=x}a.length=j}
const hash=n=>{const s=Math.sin(n*127.1)*43758.5453;return s-Math.floor(s)};

/* ---------- 音频 ---------- */
let AC,eo1,eo2,eg,ef,noiseBuf,master,sfxBus,engBus,bgmBus,eqL,eqM,eqH,comp,revSend,engPan,audSig='';
function aud(){return SAVE.aud}
const EQP=[[0,0,0],[6,0,1],[-2,3,4],[-4,0,-3]];
function buildBus(){
  master=AC.createGain();
  eqL=AC.createBiquadFilter();eqL.type='lowshelf';eqL.frequency.value=140;
  eqM=AC.createBiquadFilter();eqM.type='peaking';eqM.frequency.value=2500;eqM.Q.value=.8;
  eqH=AC.createBiquadFilter();eqH.type='highshelf';eqH.frequency.value=6000;
  comp=AC.createDynamicsCompressor();
  master.connect(eqL);eqL.connect(eqM);eqM.connect(eqH);eqH.connect(comp);comp.connect(AC.destination);
  sfxBus=AC.createGain();engBus=AC.createGain();bgmBus=AC.createGain();
  sfxBus.connect(master);engBus.connect(master);bgmBus.connect(master);
  try{
    const rv=AC.createConvolver(),len=Math.floor(AC.sampleRate*.9),ib=AC.createBuffer(2,len,AC.sampleRate);
    for(let c=0;c<2;c++){const d=ib.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.5)}
    rv.buffer=ib;revSend=AC.createGain();sfxBus.connect(revSend);revSend.connect(rv);rv.connect(master);
  }catch(e){revSend=null}
  engPan=AC.createPanner();engPan.panningModel='HRTF';engPan.distanceModel='inverse';engPan.refDistance=2;engPan.rolloffFactor=.6;engPan.connect(engBus);
  try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
  applyAudio(true);
}
function applyAudio(force){
  if(!AC||!master)return;
  const a=aud(),sig=[SAVE.mute,SAVE.sfx,SAVE.bgm,a.m,a.bg,a.fx,a.en,a.eq,a.sp].join();
  if(!force&&sig===audSig)return;audSig=sig;
  const t=AC.currentTime,on=!SAVE.mute,e=EQP[a.eq]||EQP[0];
  master.gain.setTargetAtTime(a.m,t,.05);
  sfxBus.gain.setTargetAtTime(on&&SAVE.sfx?a.fx:0,t,.05);
  engBus.gain.setTargetAtTime(on&&SAVE.sfx?a.en:0,t,.05);
  bgmBus.gain.setTargetAtTime(on&&SAVE.bgm?a.bg:0,t,.05);
  eqL.gain.setTargetAtTime(e[0],t,.05);eqM.gain.setTargetAtTime(e[1],t,.05);eqH.gain.setTargetAtTime(e[2],t,.05);
  try{comp.threshold.value=a.eq===3?-30:-18;comp.ratio.value=a.eq===3?12:4}catch(er){}
  if(revSend)revSend.gain.setTargetAtTime(a.sp?.22:0,t,.1);
  try{engPan.panningModel=a.sp?'HRTF':'equalpower'}catch(er){}
}
function setPos(p,x,y,z,smooth){
  try{
    if(p.positionX&&p.positionX.setValueAtTime){const t=AC.currentTime;
      if(smooth){p.positionX.setTargetAtTime(x,t,.05);p.positionY.setTargetAtTime(y,t,.05);p.positionZ.setTargetAtTime(z,t,.05)}
      else{p.positionX.setValueAtTime(x,t);p.positionY.setValueAtTime(y,t);p.positionZ.setValueAtTime(z,t)}}
    else if(p.setPosition)p.setPosition(x,y,z);
  }catch(e){}
}
function sp3(wx,wy){const sc=S*.95,sx=((wx-cam.x)*sc+W*.35)/W,sy=((wy-cam.y)*sc+H*.58)/H;return [Math.max(-6,Math.min(6,(sx-.5)*8)),(.5-sy)*4,-1.8]}
function out3d(node,wx,wy){
  if(!aud().sp||wx===undefined){node.connect(sfxBus);return}
  const p=AC.createPanner();p.panningModel='HRTF';p.distanceModel='inverse';p.refDistance=2;p.rolloffFactor=.6;
  const q=sp3(wx,wy);setPos(p,q[0],q[1],q[2]);node.connect(p);p.connect(sfxBus);
}
function metalClink(wx,wy){
  if(!AC||SAVE.mute||!SAVE.sfx)return;
  const t=AC.currentTime,f0=1450+Math.random()*350,out=AC.createGain(),hp=AC.createBiquadFilter();
  hp.type='highpass';hp.frequency.value=900;hp.connect(out);
  [[1,.5,.30],[2.76,.34,.22],[5.40,.22,.15],[8.93,.12,.09]].forEach(p=>{
    const o=AC.createOscillator(),og=AC.createGain();o.type='sine';o.frequency.value=f0*p[0];
    og.gain.setValueAtTime(p[1]*.26,t);og.gain.exponentialRampToValueAtTime(0.0005,t+p[2]);
    o.connect(og);og.connect(hp);o.start(t);o.stop(t+p[2]+.02);
  });
  const s=AC.createBufferSource(),bf=AC.createBiquadFilter(),ng=AC.createGain();
  s.buffer=noiseBuf;bf.type='highpass';bf.frequency.value=4000;ng.gain.setValueAtTime(.14,t);ng.gain.exponentialRampToValueAtTime(0.001,t+.025);
  s.connect(bf);bf.connect(ng);ng.connect(hp);s.start(t,Math.random()*.2,.03);
  out3d(out,wx,wy);
}
function initAudio(){
  if(AC)return;
  try{
    AC=new (window.AudioContext||window.webkitAudioContext)();buildBus();
    eo1=AC.createOscillator();eo1.type='sawtooth';
    eo2=AC.createOscillator();eo2.type='square';
    ef=AC.createBiquadFilter();ef.type='lowpass';ef.frequency.value=600;ef.Q.value=3;
    eg=AC.createGain();eg.gain.value=0;
    const g2=AC.createGain();g2.gain.value=0.5;
    eo1.connect(ef);eo2.connect(g2);g2.connect(ef);ef.connect(eg);eg.connect(engPan);
    eo1.start();eo2.start();
    noiseBuf=AC.createBuffer(1,AC.sampleRate*0.5,AC.sampleRate);
    const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    bgmStart();
  }catch(e){AC=null}
}
let esT=0,esOn=null,frameNo=0;
function engineSound(rpm,load,on){
  if(!AC)return;
  const nw=performance.now();if(on===esOn&&nw-esT<33)return;esT=nw;esOn=on;
  EXPW.eng();const t=AC.currentTime,f=(38+rpm*150)*EXPW.pm();
  eo1.frequency.setTargetAtTime(f,t,0.05);
  eo2.frequency.setTargetAtTime(f*0.5,t,0.05);
  ef.frequency.setTargetAtTime((400+rpm*900+load*700)*((car&&car.air>0.15)?0.6:1),t,0.08);
  if(engPan&&aud().sp&&car&&state!=='garage'){const q=sp3(car.x,car.y);setPos(engPan,q[0],q[1],q[2]-((car.air||0)>0.15?0.8:0),true)}
  eg.gain.setTargetAtTime(on&&!SAVE.mute&&SAVE.sfx?0.05+0.06*load:0,t,0.08);
}
function noiseBurst(dur,f,vol,wx,wy){
  if(!AC||SAVE.mute||!SAVE.sfx)return;
  const s=AC.createBufferSource(),g=AC.createGain(),b=AC.createBiquadFilter(),t=AC.currentTime;
  s.buffer=noiseBuf;b.type='bandpass';b.frequency.value=f;b.Q.value=1.2;
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(0.001,t+dur);
  s.connect(b);b.connect(g);out3d(g,wx,wy);s.start(t,Math.random()*.1,dur);
}
/* ---- 背景音乐 (程序合成) ---- */
const MUS={
 '草原':{bpm:128,base:60,bass:'triangle',lead:'square',prog:[[0,0],[-3,1],[-7,0],[-5,0]],pad:.03},
 '沙漠':{bpm:108,base:57,bass:'sawtooth',lead:'triangle',prog:[[0,1],[1,0],[0,1],[-2,0]],pad:.035},
 '雪山':{bpm:96,base:62,bass:'sine',lead:'triangle',prog:[[0,0],[-4,0],[-2,1],[-7,0]],pad:.06},
 '月球':{bpm:84,base:57,bass:'sine',lead:'sine',prog:[[0,1],[-4,0],[-7,0],[-2,0]],pad:.08},
 '森林':{bpm:112,base:60,bass:'triangle',lead:'sine',prog:[[0,0],[-5,0],[-3,1],[-7,0]],pad:.045},
 '火山':{bpm:132,base:55,bass:'sawtooth',lead:'square',prog:[[0,1],[-2,0],[-4,1],[-7,1]],pad:.03}};
let bgm={gain:null,timer:null,next:0,step:0};
const mf=m=>440*Math.pow(2,(m-69)/12);
function bgmStart(){
  if(!AC||bgm.timer)return;
  bgm.gain=AC.createGain();bgm.gain.gain.value=0;bgm.gain.connect(bgmBus);
  bgm.next=AC.currentTime+.1;bgm.step=0;bgm.timer=setInterval(bgmTick,30);
}
function bgmTick(){
  if(!AC||AC.state!=='running')return;
  const m=MUS[STG.n]||MUS['草原'],spb=60/m.bpm/4,t=AC.currentTime;
  if(bgm.next<t-0.5)bgm.next=t+.05;
  while(bgm.next<t+.15){bgmStep(bgm.step,bgm.next,m,spb);bgm.next+=spb;bgm.step++}
}
function bgmVol(){
  if(!AC||!bgm.gain)return;
  applyAudio();
  bgm.gain.gain.setTargetAtTime(SAVE.bgm&&!SAVE.mute?(state==='play'?.6:.4):0,AC.currentTime,.2);
}
function tone(type,f,t,dur,vol,cut,att){
  const o=AC.createOscillator(),g=AC.createGain(),fl=AC.createBiquadFilter();
  o.type=type;o.frequency.value=f;fl.type='lowpass';fl.frequency.value=cut||3000;
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+(att||.01));g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  o.connect(fl);fl.connect(g);g.connect(bgm.gain);o.start(t);o.stop(t+dur+.05);
}
function drum(kind,t,vol){
  if(kind==='kick'){const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(45,t+.12);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(0.001,t+.16);o.connect(g);g.connect(bgm.gain);o.start(t);o.stop(t+.2);return}
  const s=AC.createBufferSource(),g=AC.createGain(),f=AC.createBiquadFilter();
  s.buffer=noiseBuf;f.type='highpass';f.frequency.value=kind==='snare'?1200:6000;
  const d=kind==='snare'?.12:.035;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(0.001,t+d);
  s.connect(f);f.connect(g);g.connect(bgm.gain);s.start(t,Math.random()*.2,d+.02);
}
function bgmStep(step,t,m,spb){
  const s=step%16,bar=Math.floor(step/16)%4,ch=m.prog[bar],mn=ch[1],base=m.base+ch[0],tones=[0,mn?3:4,7,12];
  const play=state==='play';
  if(s===0)for(let k=0;k<3;k++)tone('triangle',mf(base+tones[k]),t,spb*15,m.pad,900,.5);
  const bs=play?[0,3,6,8,10,13]:[0,8];
  if(bs.includes(s))tone(m.bass,mf(base-12+((s===6||s===13)?7:0)),t,spb*1.8,.22,500);
  const ap=[0,1,2,3,2,1,2,1][s%8];
  if(play||s%2===0)tone(m.lead,mf(base+12+tones[ap]+((bar===3&&s>=12)?12:0)),t,spb*(play?1.4:2.5),play?.07:.05,2400);
  if(play){
    if(s%4===0&&(STG.n!=='月球'||s%8===0))drum('kick',t,.38);
    if(s===4||s===12)drum('snare',t,.14);
    if(s%2===1)drum('hat',t,.05);
  }
}
function blip(f1,f2,dur,type,vol,wx,wy){
  if(!AC||SAVE.mute||!SAVE.sfx)return;
  const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;
  o.type=type||'sine';o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+dur);
  g.gain.setValueAtTime(vol||0.15,t);g.gain.exponentialRampToValueAtTime(0.001,t+dur);
  o.connect(g);out3d(g,wx,wy);o.start(t);o.stop(t+dur);
}
function crashSound(){
  if(!AC||SAVE.mute||!SAVE.sfx)return;
  const s=AC.createBufferSource(),g=AC.createGain(),f=AC.createBiquadFilter(),t=AC.currentTime;
  s.buffer=noiseBuf;f.type='lowpass';f.frequency.setValueAtTime(1500,t);f.frequency.exponentialRampToValueAtTime(100,t+0.5);
  g.gain.setValueAtTime(0.4,t);g.gain.exponentialRampToValueAtTime(0.001,t+0.5);
  s.connect(f);f.connect(g);out3d(g,car.x,car.y);s.start();
  blip(120,30,0.4,'sawtooth',0.2,car.x,car.y);
}

/* ---------- 游戏状态 ---------- */
const GR=1300;let L=[[-40,22],[42,22]],R=20,HEAD=[-4,-40];
function applyVeh(){const v=V();L=v.L;R=v.R;HEAD=v.HEAD}
applyVeh();pvIdx=Math.max(0,VEHS.findIndex(v=>v.id===SAVE.veh));
let car,state='splash',fuel,cap,dist,got,taken,trail=[],parts=[],skids=[],gas=0,brake=0,cam={x:0,y:0},shake=0,paid=0,flash=0;
function reset(){
  const p=P();cap=p.cap;fuel=cap;
  car={x:200,y:ground(200)-(L[0][1]+R+4),vx:0,vy:0,a:0,w:0,wr:[0,0],rpm:0,air:0,rotAcc:0,fireT:0};nitro=1;nos=0;
  try{for(let x=-1024;x<=9216;x+=1024)ground(x+1)}catch(e){}
  dist=0;got=0;taken=new Set();trail=[];parts=[];skids=[];cam={x:200,y:car.y};state='ready';paid=0;shake=0;flipBonus=0;airBonus=0;cpIdx=0;cpBonus=0;nosState=0;nosT=0;nosIn=false;fadeT0=performance.now();fadeDur=1500;pops=[];slowT=0;
}
const rot=l=>{const c=Math.cos(car.a),s=Math.sin(car.a);return [l[0]*c-l[1]*s,l[0]*s+l[1]*c]};

function step(dt,p){
  let cx=0,cy=0,tq=0,cn=0,spd=0;const nosOn=nosState===1;
  for(let i=0;i<2;i++){
    const r=rot(L[i]),px=car.x+r[0],py=car.y+r[1],pen=py+R-ground(px);
    if(pen>0){
      cn++;
      const s=slope(px),ln=Math.hypot(s,1),nx=s/ln,ny=-1/ln,tx=1/ln,ty=s/ln;
      const vx=car.vx-car.w*r[1],vy=car.vy+car.w*r[0];
      const vn=vx*nx+vy*ny,vt=vx*tx+vy*ty;
      const Fn=Math.max(0,p.k*Math.min(pen,26)-p.c*vn);
      let Ft=0;
      if(gas&&fuel>0)Ft+=p.drive*Math.max(0,1-vt/p.vmax)*(1+p.turbo*0.1*Math.max(0,1-vt/(p.vmax*.5)));
      if(nosOn)Ft+=p.drive*1.1*(1+0.06*SAVE.up.nitro)*Math.max(0,1-vt/(p.vmax*1.3));
      if(brake){if(vt>40)Ft-=Math.min(vt*6,750*p.brakeK);else if(fuel>0)Ft-=p.drive*0.6*Math.max(0,1+vt/(p.vmax*0.4));else Ft-=vt*3}
      Ft-=vt*0.12;
      const mu=(1.8+0.12*SAVE.up.tires+0.12*SAVE.up.diff)*STG.mu*EXPW.mu();Ft=Math.max(-mu*Fn,Math.min(mu*Fn,Ft));
      const Fx=nx*Fn+tx*Ft,Fy=ny*Fn+ty*Ft;
      cx+=Fx;cy+=Fy;tq+=r[0]*Fy-r[1]*Fx;
      car.wr[i]+=vt/R*dt;spd+=vt;
      if(gas&&fuel>0&&Math.abs(vt)<p.vmax*0.8&&Math.random()<0.5*dt*60/5)
        parts.push({x:px,y:ground(px)-2,vx:-vt*0.15+(Math.random()-.5)*60,vy:-30-Math.random()*90,l:0.6,m:0.6,r:3+Math.random()*4,c:'dust'});
      if((brake&&Math.abs(vt)>120)&&Math.random()<0.3){skids.push({x:px,y:ground(px),l:4});car.skid=true}
    }else car.wr[i]+=(gas?14:-1)*dt;
  }
  cy+=GR*STG.g;
  car.vx+=cx*dt-car.vx*(0.03+Math.abs(car.vx)*0.00004)*dt;car.vy+=cy*dt;
  car.w+=tq/(1800*p.im)*dt-car.w*(0.6+(car.air>0?0.3:0))*dt;
  if(cn){if(car.air>0.2)landing(car.air);car.air=0}else{car.air+=dt;car.rotAcc+=car.w*dt}
  if(!cn){const AC_=13*p.ctl;if(gas&&fuel>0)car.w-=AC_*dt;if(brake)car.w+=AC_*dt;if(!gas&&!brake)car.w*=1-1.6*dt;car.w=Math.max(-6,Math.min(6,car.w))}
  car.x+=car.vx*dt;car.y+=car.vy*dt;car.a+=car.w*dt;
  const h=rot(HEAD);
  if(car.y+h[1]+10>ground(car.x+h[0]))return 'crash';
}
const GOALS=[1500,2000,2500,3000,3500,4000],CPF=[.25,.5,.75,1];
function goal(){return GOALS[STAGES.indexOf(STG)]||2000}
function progOf(n){return SAVE.prog[n]||(SAVE.prog[n]={best:(SAVE.stats.bs&&SAVE.stats.bs[n])||0,done:false})}
function starsOf(n,gl){const b=(SAVE.prog[n]||{best:(SAVE.stats.bs&&SAVE.stats.bs[n])||0}).best;return b>=gl*1.5?3:b>=gl?2:b>=gl*.5?1:0}
const starStr=n=>'★'.repeat(n)+'☆'.repeat(3-n);
function popup(s,sub,col){pops.push({s,sub,col,l:2.1,t:2.1})}
function landing(at){
  const n=Math.round(Math.abs(car.rotAcc)/6.2832);
  let gotFlip=0,gotAir=0;
  if(at>=0.6){gotAir=Math.floor((at-0.4)*30);airBonus+=gotAir;SAVE.stats.airMax=Math.max(SAVE.stats.airMax||0,+at.toFixed(1));popup('腾空 '+at.toFixed(1)+' s','+'+gotAir+' 金币','#8fe1ff');blip(700,1100,0.18,'sine',0.14,car.x,car.y)}
  if(n>=1&&Math.abs(Math.abs(car.rotAcc)-n*6.2832)<1.6){
    gotFlip=n*50;flipBonus+=gotFlip;SAVE.stats.flips+=n;if(nosState===2)nosT=Math.max(0,nosT-1.5);popup((car.rotAcc<0?'后空翻':'前空翻')+(n>1?' ×'+n:''),'+'+gotFlip+' 金币 · 氮气冷却 -1.5s','#ffe082');
    blip(500,1400,0.25,'triangle',0.2,car.x,car.y);
    for(let i=0;i<14;i++)parts.push({x:car.x,y:car.y-20,vx:(Math.random()-.5)*400,vy:-Math.random()*300,l:.6,m:.6,r:3,c:'spark'});
  }
  if(gotFlip&&gotAir){const cb=Math.floor((gotFlip+gotAir)*.25);flipBonus+=cb;popup('特技连击','+'+cb+' 金币','#ff9a2e')}
  car.rotAcc=0;
  const v=car.vy;
  if(v>450){shake=Math.min(12,v/90);blip(90,40,0.18,'sine',0.25,car.x,car.y+30);
    for(let i=0;i<14;i++)parts.push({x:car.x+(Math.random()-.5)*90,y:car.y+30,vx:(Math.random()-.5)*260,vy:-40-Math.random()*140,l:.7,m:.7,r:4+Math.random()*4,c:'dust'})}
}
function end(why){
  if(state!=='play')return;
  state='over';crashSound();shake=16;flash=1;slowT=1.7;car.fireT=3;deathT0=performance.now();pops=[];
  {const pr=progOf(STG.n);if(dist>pr.best)pr.best=Math.floor(dist)}
  paid=got*10+Math.floor(dist)+flipBonus+airBonus+cpBonus;
  SAVE.coins+=paid;if(dist>SAVE.best)SAVE.best=Math.floor(dist);
  {const s2=SAVE.stats;s2.runs++;s2.dist+=Math.floor(dist);s2.coins+=got;if(dist>(s2.bs[STG.n]||0))s2.bs[STG.n]=Math.floor(dist)}
  save();
  const h=rot(HEAD);
  for(let i=0;i<30;i++)parts.push({x:car.x+h[0],y:car.y+h[1],vx:(Math.random()-.5)*400,vy:-Math.random()*300,l:1,m:1,r:2+Math.random()*3,c:'spark'});
  const pc=palette(),cols=[pc[0],pc[1],'#222','#bbb','#ffcc80'];
  for(let i=0;i<26;i++)parts.push({x:car.x+(Math.random()-.5)*60,y:car.y+(Math.random()-.5)*20,vx:(Math.random()-.5)*600,vy:-150-Math.random()*450,l:1.6,m:1.6,r:3+Math.random()*5,c:'debris',col:cols[i%5],a:0,sp:(Math.random()-.5)*20});
  for(let i=0;i<18;i++)parts.push({x:car.x+(Math.random()-.5)*40,y:car.y,vx:(Math.random()-.5)*360,vy:-Math.random()*300,l:.6,m:.6,r:8+Math.random()*8,c:'fire'});
  for(let i=0;i<10;i++)parts.push({x:car.x+(Math.random()-.5)*60,y:car.y-10,vx:(Math.random()-.5)*120,vy:-60-Math.random()*80,l:1.5,m:1.5,r:8+Math.random()*6,c:'smoke'});
}
function update(dt){
  if(state==='garage'||state==='splash'){engineSound(0,0,false);if(state==='garage'&&UPD.ready&&UPD.avail&&UPD.avail.force)applyUpdate();return}
  if(state==='ready'){if(gas){state='play';initAudio()}engineSound(0.15,0,true);return}
  const p=P();
  if(state==='play'){
    fuel-=dt*(gas?3.2:1.2);
    const nl=SAVE.up.nitro;
    if(nos&&!nosIn&&nosState===0&&nl>0){nosState=1;nosT=5;noiseBurst(.6,900,.12,car.x,car.y)}
    nosIn=!!nos;
    if(nosState===1){nosT-=dt;if(nosT<=0){nosState=2;nosT=8}}
    else if(nosState===2){nosT-=dt;if(nosT<=0){nosState=0;nosT=0;blip(1000,1300,.08,'sine',.08)}}
    const nosOn=nosState===1;
    if(nosOn){
      const f2=rot([V().ex[0]+10,V().ex[1]-2]);parts.push({x:car.x+f2[0],y:car.y+f2[1],vx:-300*Math.cos(car.a)-car.vx*.1,vy:-300*Math.sin(car.a)+(Math.random()-.5)*40,l:.3,m:.3,r:5+Math.random()*4,c:'blue'});shake=Math.max(shake,1.5)}
    nosPrev=nosOn;
    if(fuel/cap<.25&&fuel>0){lowT-=dt;if(lowT<=0){blip(880,880,.08,'square',.05);lowT=.8}}
    car.skid=false;
    let r;const ns=Math.min(8,Math.max(2,Math.ceil(dt/0.0045)));for(let i=0;i<ns;i++){r=step(dt/ns,p);if(r)break}
    if(car.skid&&(screechT-=dt)<=0){noiseBurst(.1,2200,.05);screechT=.12}
    if(r==='crash')end();
    else if(fuel<=0&&Math.hypot(car.vx,car.vy)<8)end();
    dist=Math.max(dist,(car.x-200)/20);
    {const gl=goal();while(cpIdx<4&&dist>=gl*CPF[cpIdx]){
      const rw=20*(cpIdx+1);cpBonus+=rw;popup('检查点 '+Math.round(CPF[cpIdx]*100)+'%','+'+rw+' 金币','#9be37a');blip(660,990,.14,'triangle',.12,car.x,car.y);
      if(cpIdx===3){const pr=progOf(STG.n);if(!pr.done){pr.done=true;cpBonus+=300;popup('关卡完成!','首次通关 +300 金币','#ffd66b')}}
      cpIdx++}}
    const _rg=EXPW.rng();for(let i=Math.floor((car.x-_rg)/260);i<=Math.floor((car.x+_rg)/260);i++){
      if(i<2||taken.has(i))continue;
      const px=i*260+hash(i)*60,py=ground(px)-72;
      if(Math.hypot(car.x-px,car.y-py)<EXPW.rad()){
        taken.add(i);
        if(i%11===0){fuel=cap;blip(300,900,0.3,'triangle',0.2,px,py)}else if(EXPW.kind(i)){EXPW.pick(EXPW.kind(i),px,py)}else{got+=EXPW.dbl()?2:1;metalClink(px,py)}
        for(let k=0;k<10;k++)parts.push({x:px,y:py,vx:(Math.random()-.5)*300,vy:(Math.random()-.5)*300,l:.5,m:.5,r:3,c:'spark'});
      }
    }
    const sp=Math.hypot(car.vx,car.vy);
    const target=Math.min(1,sp/p.vmax)*0.7+(gas&&fuel>0?0.3:0);
    car.rpm+=(target-car.rpm)*Math.min(1,dt*6);
    engineSound(car.rpm+(car.air>0&&gas?0.3:0),gas&&fuel>0?1:0.1,true);
    // 拖尾
    const tr=rot([V().ex[0]+12,V().ex[1]-2]);
    trail.push({x:car.x+tr[0],y:car.y+tr[1],t:0,i:(gas&&fuel>0)?1:0.25+Math.min(.4,sp/p.vmax*.5)});
    const fl=rot([V().ex[0]+10,V().ex[1]-2]);
    if(gas&&fuel>0)parts.push({x:car.x+fl[0],y:car.y+fl[1],vx:-car.vx*0.1-120*Math.cos(car.a),vy:-car.vy*0.1-120*Math.sin(car.a)+(Math.random()-.5)*30,l:.35,m:.35,r:4+Math.random()*3,c:'fire'});
  }else engineSound(0,0,false);
  if(state==='over'&&car.fireT>0){car.fireT-=dt;if(Math.random()<.6){parts.push({x:car.x+(Math.random()-.5)*50,y:car.y-10,vx:(Math.random()-.5)*30,vy:-40-Math.random()*40,l:1.2,m:1.2,r:6+Math.random()*5,c:'smoke'});parts.push({x:car.x+(Math.random()-.5)*40,y:car.y,vx:(Math.random()-.5)*40,vy:-60,l:.4,m:.4,r:5+Math.random()*4,c:'fire'})}}
  for(let i=0;i<pops.length;i++)pops[i].t-=dt;keep(pops,p=>p.t>0);
  {const cap2=perfDrop?200:400;if(parts.length>cap2)parts.splice(0,parts.length-cap2)}
  bgmVol();
  for(let i=0;i<trail.length;i++)trail[i].t+=dt;keep(trail,t=>t.t<0.7);
  parts.forEach(q=>{q.x+=q.vx*dt;q.y+=q.vy*dt;q.l-=dt;if(q.c==='spark'||q.c==='debris')q.vy+=600*dt*STG.g;if(q.c==='debris')q.a=(q.a||0)+(q.sp||0)*dt;if(q.c==='smoke'){q.vy-=30*dt;q.r+=6*dt}});keep(parts,q=>q.l>0);
  for(let i=0;i<skids.length;i++)skids[i].l-=dt;keep(skids,s=>s.l>0);
  if(state==='over'){const h=rot(HEAD);cam.x+=(car.x+h[0]-cam.x)*Math.min(1,dt*10);cam.y+=(car.y+h[1]-cam.y)*Math.min(1,dt*10)}
  else{cam.x+=(car.x+car.vx*0.25-cam.x)*Math.min(1,dt*4);cam.y+=(car.y-cam.y)*Math.min(1,dt*3)}
  shake*=0.9;flash*=0.9;
}

/* ---------- 绘制 ---------- */
let cloudSeed=[...Array(8)].map((_,i)=>({x:i*420+hash(i)*200,y:30+hash(i+9)*120,s:.6+hash(i+3)}));
const MTL=[[0,.08,.50,70],[0,.16,.58,55],[0,.3,.68,40]];
let perfDrop=0;
function QE(){return Math.max(0,SAVE.q-perfDrop)}
function mtY(li,wx){const m=MTL[li];return H*m[2]+(Math.sin(wx*0.006+li*3)*m[3]+Math.abs(Math.sin(wx*0.0023+li))*m[3]*.9+Math.sin(wx*0.017)*m[3]*.15)*S-cam.y*0.06*S}
let skyCv=null,skyKey='';
function paintSky(x){
  const sk=STG.sky,g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,sk[0]);g.addColorStop(.55,sk[1]);g.addColorStop(1,sk[2]);
  x.fillStyle=g;x.fillRect(0,0,W,H);
  if(STG.n!=='月球'){const sx=W*.78,sy=H*.2,sg=x.createRadialGradient(sx,sy,5,sx,sy,H*.35);sg.addColorStop(0,'#fffbe0');sg.addColorStop(.15,STG.n==='沙漠'?'#ffb74d':'#fff1a8');sg.addColorStop(1,'#fff1a800');x.fillStyle=sg;x.fillRect(0,0,W,H)}
}
function ensureSky(){
  const key=STG.n+W+'x'+H;if(key===skyKey)return;skyKey=key;
  let c=null;try{c=(typeof document!=='undefined')?document.createElement('canvas'):new OffscreenCanvas(W,H);c.width=W;c.height=H;paintSky(c.getContext('2d'))}catch(e){c=null}
  skyCv=c;
}
function drawBG(sc){
  const T=performance.now()/1000,Q=QE(),sk=STG.sky,moon=STG.n==='月球',nm=STG.n;
  ensureSky();if(skyCv)ctx.drawImage(skyCv,0,0);else paintSky(ctx);
  if(moon){
    ctx.fillStyle='#fff';
    for(let i=0;i<(Q?110:50);i++){ctx.globalAlpha=.35+.65*Math.abs(Math.sin(T*(1+hash(i)*2)+i));ctx.beginPath();ctx.arc(hash(i)*W,hash(i+50)*H*.75,(.6+hash(i+9)*1.4)*DPR,0,7);ctx.fill()}
    ctx.globalAlpha=1;
    const ex=W*.8,ey=H*.22,er=H*.09;
    const eg=ctx.createRadialGradient(ex,ey,er*.8,ex,ey,er*1.5);eg.addColorStop(0,'#6ec6ff88');eg.addColorStop(1,'#6ec6ff00');ctx.fillStyle=eg;ctx.beginPath();ctx.arc(ex,ey,er*1.5,0,7);ctx.fill();
    const eb=ctx.createRadialGradient(ex-er*.3,ey-er*.3,er*.1,ex,ey,er);eb.addColorStop(0,'#7fd0ff');eb.addColorStop(1,'#12408a');ctx.fillStyle=eb;ctx.beginPath();ctx.arc(ex,ey,er,0,7);ctx.fill();
    ctx.fillStyle='#4caf5099';[[-.3,-.1,.35],[.25,.2,.28],[.1,-.5,.2]].forEach(b=>{ctx.beginPath();ctx.ellipse(ex+b[0]*er,ey+b[1]*er,b[2]*er,b[2]*er*.6,.5,0,7);ctx.fill()});
    const ph=(T%6)/6;
    if(ph<.12){const u=ph/.12,x=W*(.1+.5*u),y=H*(.05+.3*u),sg=ctx.createLinearGradient(x,y,x-120*S,y-60*S);sg.addColorStop(0,'#fff');sg.addColorStop(1,'#fff0');ctx.strokeStyle=sg;ctx.lineWidth=2*DPR;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-120*S,y-60*S);ctx.stroke()}
  }else{
    ctx.fillStyle=nm==='雪山'?'#ffffffaa':'#ffffffcc';
    cloudSeed.forEach((c,ci)=>{
      if(!Q&&ci>3)return;
      const cx=((c.x-cam.x*.05+T*(5+c.s*6))%3400+3400)%3400*S-200*S,cy=c.y*S;
      for(let k=0;k<4;k++){ctx.beginPath();ctx.ellipse(cx+k*26*S*c.s,cy+(k%2)*-8*S*c.s,34*S*c.s,18*S*c.s,0,0,7);ctx.fill()}
    });
  }
  const cols=STG.mt;
  for(let li=0;li<3;li++){
    const m=MTL[li],pts=[];
    ctx.beginPath();ctx.moveTo(0,H);
    for(let x=0;x<=W+20;x+=10){const y=mtY(li,x/S+cam.x*m[1]);pts.push([x,y]);ctx.lineTo(x,y)}
    ctx.lineTo(W,H);ctx.closePath();
    const gg=ctx.createLinearGradient(0,H*m[2]-m[3]*S,0,H);gg.addColorStop(0,cols[li]);gg.addColorStop(1,STG.fog);
    ctx.fillStyle=gg;ctx.fill();
    ctx.strokeStyle=moon?'#ffffff18':'#ffffff30';ctx.lineWidth=1.2*DPR;ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();
  }
  if(Q>0&&(nm==='草原'||nm==='雪山')){
    ctx.fillStyle=nm==='雪山'?'#2f4a44':'#2c5538';ctx.beginPath();
    for(let x=0;x<=W;x+=6*S){const wx=x/S+cam.x*MTL[2][1],y=mtY(2,wx),h=(7+hash(Math.floor(wx/12))*9)*S;ctx.moveTo(x-3*S,y+2);ctx.lineTo(x,y-h);ctx.lineTo(x+3*S,y+2)}
    ctx.fill();
  }
  {const hz=ctx.createLinearGradient(0,H*.5,0,H*.8);hz.addColorStop(0,STG.fog+'00');hz.addColorStop(1,STG.fog+'70');ctx.fillStyle=hz;ctx.fillRect(0,H*.5,W,H*.3)}
  if(Q>1&&!moon){ctx.save();ctx.globalCompositeOperation='lighter';const sx0=W*.78,sy0=H*.2;
    for(let k=0;k<4;k++){const a=1.7+k*.28+Math.sin(T*.2+k)*.03,rg=ctx.createLinearGradient(sx0,sy0,sx0+Math.cos(a)*H,sy0+Math.sin(a)*H);rg.addColorStop(0,'rgba(255,240,200,.10)');rg.addColorStop(1,'rgba(255,240,200,0)');
      ctx.fillStyle=rg;ctx.beginPath();ctx.moveTo(sx0,sy0);ctx.lineTo(sx0+Math.cos(a-.05)*H*1.2,sy0+Math.sin(a-.05)*H*1.2);ctx.lineTo(sx0+Math.cos(a+.05)*H*1.2,sy0+Math.sin(a+.05)*H*1.2);ctx.fill()}
    ctx.restore()}
  if(Q>0&&!moon){
    if(nm==='草原'||nm==='雪山'){
      for(let i=Math.floor((cam.x*.16-100)/650);i<=Math.ceil((cam.x*.16+W/S+100)/650);i++){
        const wx=i*650+hash(i)*200,sx=(wx-cam.x*.16)*S,yb=mtY(1,wx),hh=58*S;
        ctx.strokeStyle='#eceff1';ctx.lineWidth=2.5*DPR;ctx.beginPath();ctx.moveTo(sx,yb);ctx.lineTo(sx,yb-hh);ctx.stroke();
        ctx.lineWidth=2*DPR;ctx.beginPath();
        for(let k=0;k<3;k++){const a=T*1.4+i+k*2.094;ctx.moveTo(sx,yb-hh);ctx.lineTo(sx+Math.cos(a)*26*S,yb-hh+Math.sin(a)*26*S)}ctx.stroke();
        ctx.fillStyle='#cfd8dc';ctx.beginPath();ctx.arc(sx,yb-hh,2.5*S,0,7);ctx.fill();
      }
    }
    ctx.lineCap='round';ctx.strokeStyle='#2b3a4a';ctx.lineWidth=1.8*DPR;
    const flock=(off,spd,yb)=>{for(let b=0;b<5;b++){const x=(((T*spd+b*34+off)%(W/S+300))-100)*S,y=(yb+b*9+Math.sin(T*.8+b)*10)*S,f=Math.sin(T*9+b*1.3)*7*S;ctx.beginPath();ctx.moveTo(x-10*S,y-f);ctx.quadraticCurveTo(x-4*S,y-f*.2-3*S,x,y);ctx.quadraticCurveTo(x+4*S,y-f*.2-3*S,x+10*S,y-f);ctx.stroke()}};
    flock(0,38,70);if(Q>1)flock(500,26,110);
    const bx=(((T*7+300)%(W/S+300))-150)*S,by=(135+Math.sin(T*.6)*12)*S,br=26*S;
    ctx.strokeStyle='#5d4037';ctx.lineWidth=1*DPR;ctx.beginPath();ctx.moveTo(bx-br*.5,by+br*.8);ctx.lineTo(bx-6*S,by+br+12*S);ctx.moveTo(bx+br*.5,by+br*.8);ctx.lineTo(bx+6*S,by+br+12*S);ctx.stroke();
    ctx.fillStyle='#8d6e63';ctx.fillRect(bx-7*S,by+br+12*S,14*S,9*S);
    ctx.fillStyle='#ef5350';ctx.strokeStyle='#7f1d1d';ctx.lineWidth=1.5*DPR;ctx.beginPath();ctx.ellipse(bx,by,br*.85,br,0,0,7);ctx.fill();ctx.stroke();
    ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(bx,by,br*.3,br,0,0,7);ctx.fill();
    const u=(T%50)/50,px=(u*1.5-.25)*W,py=H*.1+Math.sin(u*6)*4*S;
    const cg=ctx.createLinearGradient(px-220*S,0,px,0);cg.addColorStop(0,'#ffffff00');cg.addColorStop(1,'#ffffffaa');
    ctx.strokeStyle=cg;ctx.lineWidth=3*DPR;ctx.beginPath();ctx.moveTo(px-220*S,py);ctx.lineTo(px-10*S,py);ctx.stroke();
    ctx.fillStyle='#eceff1';ctx.strokeStyle='#607d8b';ctx.lineWidth=1*DPR;
    ctx.beginPath();ctx.ellipse(px,py,14*S,3.5*S,0,0,7);ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.moveTo(px-3*S,py);ctx.lineTo(px-9*S,py+9*S);ctx.lineTo(px+2*S,py);ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.moveTo(px-12*S,py);ctx.lineTo(px-16*S,py-6*S);ctx.lineTo(px-9*S,py);ctx.fill();ctx.stroke();
  }
  if(nm==='雪山'&&Q>0){
    ctx.fillStyle='#fff';
    for(let i=0;i<(Q>1?90:40);i++){const z=.3+hash(i+1)*.7,x=(((hash(i)*W-cam.x*S*z*.5+Math.sin(T*.8+i)*25*S*z)%W)+W)%W,y=(hash(i+2)*H+T*(35+60*z)*S)%H;ctx.globalAlpha=.5+.5*z;ctx.beginPath();ctx.arc(x,y,(1+2*z)*DPR,0,7);ctx.fill()}
    ctx.globalAlpha=1;
  }
  if(nm==='沙漠'&&Q>0){
    ctx.strokeStyle='#ffe0a066';ctx.lineWidth=1.5*DPR;ctx.beginPath();
    for(let i=0;i<(Q>1?26:12);i++){const y=hash(i+4)*H*.9,x=((hash(i)*W+T*(120+hash(i+7)*140)*S)%(W+200*S))-100*S;ctx.moveTo(x,y);ctx.lineTo(x+40*S,y+Math.sin(T+i)*3*S)}
    ctx.stroke();
  }
}
let TEXK='',TEX={soil:null,grass:null};
function buildTex(){
  if(TEXK===STG.n)return;TEXK=STG.n;TEX={soil:null,grass:null};
  try{
    const mk=(sp,n,size)=>{const c=document.createElement('canvas');c.width=c.height=size;const x=c.getContext('2d');
      for(let i=0;i<n;i++){x.fillStyle=sp[i%sp.length];x.globalAlpha=.12+Math.random()*.4;const w=1+Math.random()*3;x.fillRect(Math.random()*size,Math.random()*size,w,w*(.4+Math.random()))}
      x.globalAlpha=1;return ctx.createPattern(c,'repeat')};
    TEX.soil=mk([STG.soil[1],'#000000','#ffffff','#b39a78'],1400,128);
    TEX.grass=mk([STG.top[0],STG.top[2],'#10230d','#c8e08a'],900,96);
  }catch(e){TEX={soil:null,grass:null}}
}
let HS=new Float32Array(1024),HSx0=0,HSstep=8,HSn=0;
function fillHS(x0,x1,step){const n=Math.ceil((x1-x0)/step)+3;if(HS.length<n)HS=new Float32Array(n*2);HSx0=x0;HSstep=step;HSn=n;for(let i=0;i<n;i++)HS[i]=ground(x0+i*step)}
function hsAt(x){const f=(x-HSx0)/HSstep,i=f|0;if(f<0||i>=HSn-1)return ground(x);const t=f-i;return HS[i]*(1-t)+HS[i+1]*t}
function terrPath(x0,x1,bot,step){ctx.beginPath();ctx.moveTo(x0,bot);for(let x=x0,i=0;x<=x1;x+=step,i++)ctx.lineTo(x,HS[i]);ctx.lineTo(x1,bot);ctx.closePath()}
function surfPath(x0,x1,step,dy){ctx.beginPath();for(let x=x0,i=0;x<=x1;x+=step,i++){const y=HS[i]+dy;i===0?ctx.moveTo(x,y):ctx.lineTo(x,y)}}
function drawTerrain(x0,x1,sc){
  buildTex();buildDeco();
  const q=QE(),step=q>1?8:12;x0=Math.floor(x0/step)*step;x1=x0+Math.ceil((x1-x0)/step)*step+step;const bot=cam.y+H/sc;fillHS(x0,x1,step);
  const gr=ctx.createLinearGradient(0,cam.y-200,0,cam.y+600);gr.addColorStop(0,STG.soil[0]);gr.addColorStop(1,STG.soil[1]);
  terrPath(x0,x1,bot,step);ctx.fillStyle=gr;ctx.fill();
  if(TEX.soil&&q>1){ctx.globalAlpha=.6;ctx.fillStyle=TEX.soil;ctx.fill();ctx.globalAlpha=1}
  ctx.lineWidth=1.3;
  for(let d=1;d<=(q>1?9:q?5:0);d++){
    ctx.strokeStyle=d%2?'rgba(0,0,0,.16)':'rgba(255,255,255,.07)';
    ctx.beginPath();for(let x=Math.floor(x0/16)*16,f1=1;x<=x1;x+=16){const y=hsAt(x)+d*18+Math.sin(x*0.02+d)*3;if(f1){ctx.moveTo(x,y);f1=0}else ctx.lineTo(x,y)}ctx.stroke();
  }
  if(q>0)for(let i=Math.floor(x0/60);i<=x1/60;i++){
    const rx=i*60+hash(i*3)*45,ry=hsAt(rx)+26+hash(i*7)*130,rw=3+hash(i)*8,rh=2+hash(i+1)*4;
    ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(rx,ry,rw,rh,0,0,7);ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.08)';ctx.beginPath();ctx.ellipse(rx-1,ry-1,rw*.7,rh*.6,0,0,7);ctx.fill();
  }
  ctx.lineJoin='round';
  surfPath(x0,x1,step,16);ctx.lineWidth=30;ctx.strokeStyle='rgba(0,0,0,.2)';ctx.stroke();
  surfPath(x0,x1,step,11);ctx.lineWidth=22;ctx.strokeStyle=STG.top[0];ctx.stroke();
  surfPath(x0,x1,step,6);ctx.lineWidth=12;ctx.strokeStyle=STG.top[1];ctx.stroke();
  if(TEX.grass&&q>1){ctx.globalAlpha=.55;surfPath(x0,x1,step,8);ctx.lineWidth=16;ctx.strokeStyle=TEX.grass;ctx.stroke();ctx.globalAlpha=1}
  surfPath(x0,x1,step,1.5);ctx.lineWidth=3;ctx.strokeStyle=STG.top[2];ctx.globalAlpha=.85;ctx.stroke();ctx.globalAlpha=1;
  if(q>0){
    ctx.lineWidth=1.1;ctx.lineCap='round';
    ctx.strokeStyle=STG.top[2];ctx.beginPath();
    for(let x=Math.floor(x0/5)*5;x<=x1;x+=5){const y=hsAt(x)+1,h=3+hash(x)*(STG.n==='月球'?0:7),lean=(hash(x+1)-.5)*6;if(h<3.5)continue;ctx.moveTo(x,y);ctx.lineTo(x+lean,y-h)}ctx.stroke();
    ctx.strokeStyle=STG.top[1];ctx.beginPath();
    for(let x=Math.floor(x0/7)*7+2;x<=x1;x+=7){const y=hsAt(x)+2,h=2+hash(x+5)*5,lean=(hash(x+3)-.5)*5;ctx.moveTo(x,y);ctx.lineTo(x+lean,y-h)}ctx.stroke();
    if(STG.n==='草原')for(let x=Math.floor(x0/37)*37;x<=x1;x+=37){if(hash(x*.7)<.55)continue;ctx.fillStyle=hash(x)>.5?'#f5f5f0':'#f2d34a';ctx.beginPath();ctx.arc(x,hsAt(x)-4,1.6,0,7);ctx.fill()}
  }
  if(q>0){
    for(let i=Math.floor(x0/140);i<=x1/140;i++){
      const h0=hash(i*5+2);if(h0<.4)continue;
      const x=i*140+hash(i)*90;if(x<400)continue;
      drawDecoFast(x,hsAt(x)-2,.7+hash(i+8)*.7,h0);
    }
  }
  for(let m=Math.ceil(x0/4000);m<=x1/4000;m++){
    if(m<1)continue;const x=m*4000,y=hsAt(x);
    ctx.fillStyle='#5b4632';ctx.fillRect(x-3,y-58,6,58);ctx.fillRect(x-30,y-58,60,3);
    ctx.fillStyle='#ece7d8';ctx.strokeStyle='#2b2b2b';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(x-34,y-96,68,38,4);ctx.fill();ctx.stroke();
    ctx.fillStyle='#1b3a6b';ctx.font=`700 22px ${FONT}`;ctx.textAlign='center';ctx.fillText((m*200)+' m',x,y-69);
  }
}
let decoCv=null,decoKey='';
function buildDeco(){
  const PR=Math.min(Math.max(1.4,S*2),2048/160),key=STG.n+'|'+Math.round(PR*10)+'|'+SAVE.q;if(key===decoKey)return;decoKey=key;decoCv=null;
  try{const c=document.createElement('canvas');c.width=Math.ceil(140*PR);c.height=Math.ceil(160*PR);const x=c.getContext('2d'),sv=ctx;ctx=x;x.setTransform(PR,0,0,PR,0,0);
    try{drawDeco(70,140,1,.5)}finally{ctx=sv}decoCv=c}catch(e){decoCv=null}
}
function drawDecoFast(x,y,s,h0){if(decoCv)ctx.drawImage(decoCv,x-70*s,y-140*s,140*s,160*s);else drawDeco(x,y,s,h0)}
function blob(x,y,r,c,c2){if(SAVE.q>1){const g=ctx.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);g.addColorStop(0,c2);g.addColorStop(1,c);ctx.fillStyle=g}else ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()}
function drawDeco(x,y,s,h0){
  const n=STG.n;ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.lineJoin='round';ctx.lineCap='round';
  ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(10,2,28,4,0,0,7);ctx.fill();
  if(n==='草原'){
    const tg=ctx.createLinearGradient(-5,0,5,0);tg.addColorStop(0,'#33241a');tg.addColorStop(.5,'#6a4a32');tg.addColorStop(1,'#2a1d14');ctx.fillStyle=tg;
    ctx.beginPath();ctx.moveTo(-6,2);ctx.lineTo(-3,-46);ctx.lineTo(3,-46);ctx.lineTo(6,2);ctx.closePath();ctx.fill();
    blob(-12,-48,16,'#1c4420','#4d8a39');blob(12,-50,15,'#1c4420','#4d8a39');blob(0,-62,19,'#22522a','#6aa347');blob(-4,-77,13,'#2a6330','#85bb58');
  }else if(n==='沙漠'){
    const cg=ctx.createLinearGradient(-8,0,8,0);cg.addColorStop(0,'#2f6b3a');cg.addColorStop(.5,'#58a05a');cg.addColorStop(1,'#2a5e33');ctx.fillStyle=cg;
    [[-6,-56,12,58],[-22,-40,8,22],[-22,-26,18,7],[14,-46,8,24],[4,-30,18,7]].forEach(r=>{ctx.beginPath();ctx.roundRect(r[0],r[1],r[2],r[3],4);ctx.fill()});
    ctx.strokeStyle='rgba(0,0,0,.28)';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(-2,-52);ctx.lineTo(-2,-2);ctx.moveTo(2,-52);ctx.lineTo(2,-2);ctx.stroke();
    ctx.strokeStyle='rgba(255,250,200,.5)';ctx.beginPath();for(let k=0;k<7;k++){ctx.moveTo(-6,-50+k*8);ctx.lineTo(-8,-50+k*8)}ctx.stroke();
  }else if(n==='雪山'){
    ctx.fillStyle='#4a3a2c';ctx.fillRect(-3,-8,6,10);
    [[0,-72,-21,-38,21,-38],[0,-54,-27,-16,27,-16],[0,-32,-33,2,33,2]].forEach(t=>{
      const g=ctx.createLinearGradient(t[2],0,t[4],0);g.addColorStop(0,'#1d3a31');g.addColorStop(1,'#2f5a4a');ctx.fillStyle=g;
      ctx.beginPath();ctx.moveTo(t[0],t[1]);ctx.lineTo(t[2],t[3]);ctx.lineTo(t[4],t[5]);ctx.closePath();ctx.fill();
      ctx.fillStyle='rgba(245,250,255,.92)';ctx.beginPath();ctx.moveTo(t[0],t[1]);ctx.lineTo(t[2]*.5,t[1]+(t[3]-t[1])*.5);ctx.quadraticCurveTo(0,t[1]+(t[3]-t[1])*.6,t[4]*.5,t[1]+(t[5]-t[1])*.5);ctx.closePath();ctx.fill()});
  }else{
    const rg=ctx.createLinearGradient(-18,-20,20,2);rg.addColorStop(0,'#9a9aa6');rg.addColorStop(1,'#4b4b56');ctx.fillStyle=rg;
    ctx.beginPath();ctx.moveTo(-18,2);ctx.lineTo(-12,-14);ctx.lineTo(4,-20);ctx.lineTo(18,-6);ctx.lineTo(20,2);ctx.closePath();ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-10,-12);ctx.lineTo(4,-18);ctx.stroke();
    ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(36,6,18,4,0,0,7);ctx.fill();
  }
  ctx.restore();
}
function drawCoin(px,py,t){
  const w=Math.abs(Math.cos(t));
  ctx.save();ctx.translate(px,py);
  const g=ctx.createRadialGradient(0,0,2,0,0,22);g.addColorStop(0,'#fff6'),g.addColorStop(1,'#ffd54f00');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,22,0,7);ctx.fill();
  ctx.scale(Math.max(.15,w),1);
  const cg=ctx.createLinearGradient(-13,-13,13,13);cg.addColorStop(0,'#fff176');cg.addColorStop(.5,'#ffc107');cg.addColorStop(1,'#ff8f00');
  ctx.fillStyle=cg;ctx.beginPath();ctx.arc(0,0,13,0,7);ctx.fill();
  ctx.lineWidth=2;ctx.strokeStyle='#b26a00';ctx.stroke();
  ctx.lineWidth=1.5;ctx.strokeStyle='#fff3c0';ctx.beginPath();ctx.arc(0,0,8.5,0,7);ctx.stroke();
  ctx.fillStyle='#b26a00';ctx.font='bold 12px sans-serif';ctx.textAlign='center';ctx.fillText('$',0,4.5);
  ctx.restore();
}
function drawFuelCan(px,py){
  ctx.save();ctx.translate(px,py+Math.sin(performance.now()/300)*3);
  const g=ctx.createRadialGradient(0,0,2,0,0,30);g.addColorStop(0,'#ff525255'),g.addColorStop(1,'#ff525200');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,30,0,7);ctx.fill();
  const cg=ctx.createLinearGradient(-15,-18,15,18);cg.addColorStop(0,'#ff6659');cg.addColorStop(1,'#b71c1c');
  ctx.fillStyle=cg;ctx.strokeStyle='#5d0f0f';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(-15,-16,30,34,5);ctx.fill();ctx.stroke();
  ctx.fillStyle='#ffcdd2';ctx.fillRect(-6,-22,12,7);ctx.strokeRect(-6,-22,12,7);
  ctx.strokeStyle='#ffffff88';ctx.lineWidth=1.5;ctx.strokeRect(-10,-10,20,22);
  ctx.fillStyle='#fff';ctx.font='bold 17px sans-serif';ctx.textAlign='center';ctx.fillText('F',0,8);
  ctx.restore();
}
function palette(){return COLORS[SAVE.color]||COLORS[0]}
function withVeh(v,fn){const sL=L,sR=R,sH=HEAD,so=vOverride;L=v.L;R=v.R;HEAD=v.HEAD;vOverride=v;try{fn()}finally{L=sL;R=sR;HEAD=sH;vOverride=so}}
function bodyPath(c,id){
  c.beginPath();
  if(id==='sport'){c.moveTo(-68,21);c.lineTo(-68,2);c.quadraticCurveTo(-66,-6,-56,-8);c.lineTo(-38,-10);c.lineTo(-18,-12);c.lineTo(-6,-26);c.quadraticCurveTo(2,-28,18,-27);c.lineTo(36,-12);c.lineTo(46,-9);c.quadraticCurveTo(66,-6,74,4);c.lineTo(76,14);c.lineTo(76,21)}
  else if(id==='muscle'){c.moveTo(-72,22);c.lineTo(-72,0);c.lineTo(-70,-8);c.lineTo(-52,-10);c.lineTo(-34,-14);c.lineTo(-12,-30);c.lineTo(8,-30);c.lineTo(26,-14);c.lineTo(38,-12);c.lineTo(68,-9);c.quadraticCurveTo(79,-6,80,2);c.lineTo(80,22)}
  else if(id==='formula'){c.moveTo(-64,16);c.lineTo(-64,2);c.lineTo(-50,-6);c.lineTo(-34,-12);c.lineTo(-24,-14);c.lineTo(6,-14);c.lineTo(20,-10);c.lineTo(52,-4);c.lineTo(84,4);c.lineTo(86,12);c.lineTo(82,16)}
  else if(id==='moto'){c.moveTo(-34,12);c.lineTo(-34,4);c.lineTo(-28,-8);c.lineTo(-12,-14);c.lineTo(2,-16);c.lineTo(14,-19);c.lineTo(26,-15);c.lineTo(30,-5);c.lineTo(44,-2);c.lineTo(48,6);c.lineTo(40,14);c.lineTo(-10,16)}
  else if(id==='bus'){c.moveTo(-112,34);c.lineTo(-112,-44);c.quadraticCurveTo(-112,-52,-104,-52);c.lineTo(98,-52);c.lineTo(112,-26);c.lineTo(114,34)}
  else{c.moveTo(-60,20);c.lineTo(-60,-2);c.quadraticCurveTo(-58,-14,-44,-14);c.lineTo(-32,-14);c.lineTo(-20,-34);c.lineTo(14,-34);c.lineTo(32,-14);c.lineTo(52,-10);c.quadraticCurveTo(66,-6,66,6);c.lineTo(66,20)}
  c.closePath();
}
function drawWheel(x,y,a){
  const rim=RIMS[SAVE.rim]?RIMS[SAVE.rim][0]:RIMS[0][0];
  ctx.save();ctx.translate(x,y);
  const tg=ctx.createRadialGradient(0,0,R*.55,0,0,R);tg.addColorStop(0,'#1b1b1b');tg.addColorStop(.85,'#0e0e0e');tg.addColorStop(1,'#050505');
  ctx.fillStyle=tg;ctx.beginPath();ctx.arc(0,0,R,0,7);ctx.fill();
  ctx.save();ctx.rotate(a);
  ctx.strokeStyle='rgba(255,255,255,.07)';ctx.lineWidth=2;ctx.beginPath();const nt=24;
  for(let i=0;i<nt;i++){const t=i/nt*6.2832;ctx.moveTo(Math.cos(t)*(R-3.5),Math.sin(t)*(R-3.5));ctx.lineTo(Math.cos(t)*(R-.5),Math.sin(t)*(R-.5))}ctx.stroke();
  ctx.restore();
  ctx.strokeStyle='rgba(255,255,255,.14)';ctx.lineWidth=1;ctx.beginPath();ctx.arc(0,0,R-5,.2,2.4);ctx.stroke();
  ctx.fillStyle='#2a2d31';ctx.beginPath();ctx.arc(0,0,R*.58,0,7);ctx.fill();
  ctx.save();ctx.rotate(a);
  ctx.fillStyle='#8a9097';ctx.beginPath();ctx.arc(0,0,R*.44,0,7);ctx.fill();
  ctx.fillStyle='#c62828';ctx.beginPath();ctx.arc(0,0,R*.46,-.4,.5);ctx.arc(0,0,R*.36,.5,-.4,true);ctx.closePath();ctx.fill();
  const rg=ctx.createLinearGradient(-R,-R,R,R);rg.addColorStop(0,rim);rg.addColorStop(.5,mix(rim,'#000000',.45));rg.addColorStop(1,mix(rim,'#ffffff',.2));
  ctx.strokeStyle=rg;ctx.lineWidth=R*.2;ctx.beginPath();ctx.arc(0,0,R*.6,0,7);ctx.stroke();
  ctx.strokeStyle=rg;ctx.lineWidth=R*.16;ctx.beginPath();
  for(let i=0;i<5;i++){const t=i/5*6.2832;ctx.moveTo(Math.cos(t)*R*.14,Math.sin(t)*R*.14);ctx.lineTo(Math.cos(t)*R*.56,Math.sin(t)*R*.56)}ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.45)';ctx.lineWidth=.8;ctx.beginPath();
  for(let i=0;i<5;i++){const t=i/5*6.2832-.07;ctx.moveTo(Math.cos(t)*R*.16,Math.sin(t)*R*.16);ctx.lineTo(Math.cos(t)*R*.54,Math.sin(t)*R*.54)}ctx.stroke();
  ctx.fillStyle='#1a1a1a';ctx.beginPath();ctx.arc(0,0,R*.14,0,7);ctx.fill();
  ctx.fillStyle='#cfd3d8';for(let i=0;i<5;i++){const t=i/5*6.2832+.3;ctx.beginPath();ctx.arc(Math.cos(t)*R*.09,Math.sin(t)*R*.09,.7,0,7);ctx.fill()}
  ctx.restore();
  ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=1.1;ctx.beginPath();ctx.arc(0,0,R*.66,-2.4,-1.5);ctx.stroke();
  ctx.restore();
}
function drawLivery(i,c1,c2,c3){
  if(!i)return;
  if(i===1){ctx.fillStyle=c3;ctx.fillRect(-70,2,150,4);ctx.fillStyle='rgba(255,255,255,.55)';ctx.fillRect(-70,8,150,1)}
  else if(i===2){ctx.fillStyle=c3;ctx.fillRect(-70,6,150,20);ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(-70,6,150,1)}
  else if(i===3){ctx.fillStyle='#fafafa';ctx.beginPath();ctx.arc(-6,4,10,0,7);ctx.fill();ctx.fillStyle='#111';ctx.font=`700 13px ${FONT}`;ctx.textAlign='center';ctx.fillText('7',-6,9);ctx.fillStyle=c3;ctx.fillRect(-70,12,150,2)}
  else if(i===4){ctx.fillStyle=c3;ctx.beginPath();ctx.moveTo(-50,16);ctx.lineTo(-30,-8);ctx.lineTo(-25,1);ctx.lineTo(-5,-12);ctx.lineTo(-14,6);ctx.lineTo(-2,6);ctx.lineTo(-34,20);ctx.lineTo(-30,10);ctx.closePath();ctx.fill()}
  else if(i===5){for(let k=0;k<7;k++){const x=-60+k*20;ctx.fillStyle='#e65100';ctx.beginPath();ctx.moveTo(x,22);ctx.quadraticCurveTo(x+4,10,x+12,3+(k%2)*5);ctx.quadraticCurveTo(x+11,12,x+22,22);ctx.closePath();ctx.fill();
    ctx.fillStyle='#ffd600';ctx.beginPath();ctx.moveTo(x+5,22);ctx.quadraticCurveTo(x+8,14,x+12,10+(k%2)*3);ctx.quadraticCurveTo(x+13,15,x+18,22);ctx.closePath();ctx.fill()}}
  else if(i===6){ctx.fillStyle='#6f7a4c';ctx.fillRect(-70,-36,150,60);const cs=['#3f4a24','#9aa17c','#2c3519','#6b5b3a'];for(let k=0;k<30;k++){ctx.fillStyle=cs[k%4];ctx.globalAlpha=.85;ctx.beginPath();ctx.ellipse(-70+hash(k)*150,-32+hash(k+40)*58,5+hash(k+9)*11,3+hash(k+19)*6,hash(k)*3,0,7);ctx.fill()}ctx.globalAlpha=1}
  else if(i===7){for(let k=0;k<25;k++)for(let j=0;j<2;j++){ctx.fillStyle=(k+j)%2?'#111':'#f5f5f5';ctx.fillRect(-70+k*6,10+j*6,6,6)}}
  else if(i===8){ctx.fillStyle=c3;ctx.globalAlpha=.9;for(let k=0;k<9;k++){const x=-66+k*18;ctx.beginPath();ctx.moveTo(x,24);ctx.lineTo(x+7,24);ctx.lineTo(x+29,-36);ctx.lineTo(x+22,-36);ctx.closePath();ctx.fill()}ctx.globalAlpha=1}
}
function vehExtras(id,v,c1,c2,c3){
  ctx.lineCap='round';ctx.lineJoin='round';
  if(id==='muscle'){
    ctx.fillStyle='#cfd6dd';ctx.strokeStyle='#111';ctx.lineWidth=1;
    ctx.beginPath();ctx.roundRect(74,12,10,8,2);ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.roundRect(-76,12,8,8,2);ctx.fill();ctx.stroke();
    ctx.fillStyle=mix(c2,'#000000',.4);ctx.beginPath();ctx.moveTo(-72,-8);ctx.lineTo(-80,-11);ctx.lineTo(-68,-13);ctx.closePath();ctx.fill();
    ctx.strokeStyle='rgba(0,0,0,.5)';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(-8,18);ctx.lineTo(56,18);ctx.stroke();
  }else if(id==='formula'){
    ctx.strokeStyle='#454b52';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-32,8);ctx.lineTo(-46,20);ctx.moveTo(-32,13);ctx.lineTo(-46,20);ctx.moveTo(40,6);ctx.lineTo(54,20);ctx.moveTo(40,12);ctx.lineTo(54,20);ctx.stroke();
    ctx.fillStyle=mix(c1,'#000000',.15);ctx.strokeStyle='rgba(0,0,0,.7)';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(-34,-10);ctx.lineTo(-6,-8);ctx.lineTo(0,14);ctx.lineTo(-40,14);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle='#0c0e10';ctx.fillRect(-12,-4,9,8);
    ctx.fillStyle=c1;ctx.beginPath();ctx.moveTo(-50,-6);ctx.lineTo(-58,-20);ctx.lineTo(-36,-12);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle=c2;ctx.fillRect(-82,-26,26,5);ctx.strokeRect(-82,-26,26,5);ctx.fillStyle='#14161a';ctx.fillRect(-84,-32,3,20);ctx.fillRect(-58,-32,3,20);ctx.fillRect(-70,-22,3,14);
    ctx.fillStyle=c2;ctx.fillRect(66,12,32,4);ctx.strokeRect(66,12,32,4);ctx.fillStyle='#14161a';ctx.fillRect(66,6,3,12);ctx.fillRect(96,6,3,12);
    ctx.strokeStyle='#202428';ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(-18,-14);ctx.lineTo(-12,-31);ctx.lineTo(6,-31);ctx.lineTo(8,-14);ctx.stroke();
  }else if(id==='moto'){
    ctx.strokeStyle='#aeb7bf';ctx.lineWidth=3.2;ctx.beginPath();ctx.moveTo(30,-8);ctx.lineTo(38,20);ctx.stroke();
    ctx.strokeStyle='#d7dde2';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(30.5,-8);ctx.lineTo(38.5,20);ctx.stroke();
    ctx.strokeStyle='#454b52';ctx.lineWidth=3.5;ctx.beginPath();ctx.moveTo(-8,10);ctx.lineTo(-37,20);ctx.stroke();
    ctx.fillStyle='#2b3036';ctx.strokeStyle='#000';ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(-14,8,28,12,3);ctx.fill();ctx.stroke();
    ctx.strokeStyle='#4a5159';ctx.lineWidth=1;ctx.beginPath();for(let k=0;k<5;k++){ctx.moveTo(-10+k*5,9);ctx.lineTo(-10+k*5,19)}ctx.stroke();
    ctx.strokeStyle='#8a9097';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(10,18);ctx.lineTo(-30,16);ctx.lineTo(-46,12);ctx.stroke();
    ctx.fillStyle='#16181b';ctx.beginPath();ctx.roundRect(-34,-12,32,6,3);ctx.fill();
    ctx.strokeStyle=c2;ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(-14,-14);ctx.lineTo(10,-6);ctx.lineTo(8,10);ctx.stroke();
    ctx.strokeStyle='#111';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(8,10);ctx.lineTo(10,16);ctx.stroke();
    ctx.strokeStyle=c3;ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(-16,-16);ctx.lineTo(2,-32);ctx.stroke();
    ctx.strokeStyle=c2;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(2,-32);ctx.lineTo(18,-26);ctx.lineTo(30,-18);ctx.stroke();
    ctx.fillStyle='rgba(160,200,230,.45)';ctx.strokeStyle='rgba(0,0,0,.6)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(38,-12);ctx.lineTo(34,-24);ctx.lineTo(42,-22);ctx.lineTo(46,-10);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.strokeStyle='#222';ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(30,-18);ctx.lineTo(34,-22);ctx.stroke();
  }else if(id==='bus'){
    ctx.fillStyle='#cfd6dd';ctx.strokeStyle='#111';ctx.lineWidth=1;ctx.fillRect(-30,-58,40,6);ctx.strokeRect(-30,-58,40,6);
    ctx.fillStyle='rgba(20,28,36,.85)';ctx.strokeStyle='rgba(0,0,0,.8)';ctx.beginPath();ctx.rect(70,-24,26,52);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(83,-24);ctx.lineTo(83,28);ctx.stroke();
    ctx.fillStyle='#0b0b0b';ctx.fillRect(60,-50,36,8);ctx.fillStyle='#ffb300';ctx.font='700 7px sans-serif';ctx.textAlign='center';ctx.fillText('MOUNTAIN',78,-44);
    ctx.fillStyle='#3a3f45';ctx.fillRect(106,22,10,8);ctx.fillRect(-116,22,8,8);
    ctx.strokeStyle=c3;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-110,6);ctx.lineTo(112,6);ctx.stroke();
  }
}
function carPass(pass){
  const st=pass!==2,dy=pass!==1,[c1,c2,c3]=palette(),v=vOverride||V(),sp=v.id==='sport',T=performance.now()/1000,Pt=SAVE.parts,q=SAVE.q,id=v.id,LB=v.lb||[-70,-34,80,24],sk=v.skip||[],has=k=>Pt[k]&&sk.indexOf(k)<0;
  const bot=v.L[0][1]+v.R;
  ctx.save();ctx.lineJoin='round';ctx.lineCap='round';
  if(st){
  if(has('neon')){const ng=ctx.createLinearGradient(0,20,0,bot+8);ng.addColorStop(0,c3+'cc');ng.addColorStop(1,c3+'00');ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle=ng;ctx.beginPath();ctx.ellipse(0,bot-8,v.nw||(sp?82:74),14,0,0,7);ctx.fill();ctx.restore()}
  // tailpipe
  const tg=ctx.createLinearGradient(0,v.ex[1],0,v.ex[1]+6);tg.addColorStop(0,'#b9bec4');tg.addColorStop(1,'#4a4f55');
  ctx.fillStyle=tg;ctx.strokeStyle='#111';ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(v.ex[0],v.ex[1],14,6,3);ctx.fill();ctx.stroke();
  // wing
  if(has('wing')){ctx.save();ctx.translate(v.rx,v.ry);const wg=ctx.createLinearGradient(0,-38,0,-32);wg.addColorStop(0,mix(c1,'#ffffff',.25));wg.addColorStop(1,c2);
    ctx.fillStyle='#24272b';ctx.fillRect(-56,-32,4,19);ctx.fillRect(-46,-32,3,17);
    ctx.fillStyle=wg;ctx.strokeStyle='rgba(0,0,0,.7)';ctx.lineWidth=1.1;ctx.beginPath();ctx.roundRect(-72,-38,36,6,2);ctx.fill();ctx.stroke();
    ctx.fillStyle='#14161a';ctx.fillRect(-73,-41,2,11);ctx.fillRect(-37,-41,2,11);ctx.restore()}
  // body
  bodyPath(ctx,id);
  const bg=ctx.createLinearGradient(0,LB[1],0,LB[3]);bg.addColorStop(0,mix(c1,'#ffffff',.3));bg.addColorStop(.3,c1);bg.addColorStop(.72,c2);bg.addColorStop(1,mix(c2,'#000000',.75));
  ctx.fillStyle=bg;ctx.fill();
  ctx.save();ctx.clip();
  {const lx=(LB[2]-LB[0])/150,ly=(LB[3]-LB[1])/58;ctx.save();ctx.translate(LB[0]+70*lx,LB[1]+34*ly);ctx.scale(lx,ly);drawLivery(SAVE.livery,c1,c2,c3);ctx.restore()}
  const sg=ctx.createLinearGradient(LB[0],0,LB[2],0);sg.addColorStop(0,'rgba(255,255,255,0)');sg.addColorStop(.35,'rgba(255,255,255,.3)');sg.addColorStop(.62,'rgba(255,255,255,.08)');sg.addColorStop(1,'rgba(255,255,255,0)');
  ctx.fillStyle=sg;ctx.fillRect(LB[0],sp?-10:LB[1]+(LB[3]-LB[1])*.33,LB[2]-LB[0],5);
  const lg=ctx.createLinearGradient(0,LB[3]-16,0,LB[3]);lg.addColorStop(0,'rgba(0,0,0,0)');lg.addColorStop(1,'rgba(0,0,0,.5)');ctx.fillStyle=lg;ctx.fillRect(LB[0],LB[3]-16,LB[2]-LB[0],18);
  if(has('carbon')){const hx0=sp?36:30,hy0=sp?-12:-16;ctx.save();ctx.beginPath();ctx.rect(hx0,hy0,48,16);ctx.clip();ctx.fillStyle='#13161a';ctx.fillRect(hx0,hy0,48,16);ctx.strokeStyle='rgba(120,130,145,.35)';ctx.lineWidth=.8;ctx.beginPath();for(let k=-16;k<56;k+=3.5){ctx.moveTo(hx0+k,hy0);ctx.lineTo(hx0+k+16,hy0+16);ctx.moveTo(hx0+k+16,hy0);ctx.lineTo(hx0+k,hy0+16)}ctx.stroke();ctx.restore()}
  ctx.strokeStyle='rgba(0,0,0,.42)';ctx.lineWidth=.9;ctx.beginPath();
  if(sp){ctx.moveTo(-4,-12);ctx.lineTo(-6,17);ctx.moveTo(24,-11);ctx.lineTo(22,17);ctx.moveTo(36,-12);ctx.lineTo(50,-3);ctx.lineTo(70,0);ctx.moveTo(-56,-8);ctx.lineTo(-62,2)}
  else if(id==='muscle'){ctx.moveTo(-4,-14);ctx.lineTo(-6,18);ctx.moveTo(22,-14);ctx.lineTo(22,18);ctx.moveTo(30,-13);ctx.lineTo(68,-8);ctx.moveTo(-50,-10);ctx.lineTo(-66,0)}
  else if(id==='rally'){ctx.moveTo(-6,-14);ctx.lineTo(-6,17);ctx.moveTo(26,-14);ctx.lineTo(26,17);ctx.moveTo(32,-14);ctx.lineTo(52,-6);ctx.lineTo(62,-4);ctx.moveTo(-44,-14);ctx.lineTo(-58,-2)}
  ctx.stroke();
  ctx.restore();
  bodyPath(ctx,id);ctx.strokeStyle='rgba(0,0,0,.72)';ctx.lineWidth=1.5;ctx.stroke();
  vehExtras(id,v,c1,c2,c3);
  // glass
  const wins=v.wins||[sp?[[-12,-13],[-5,-24.5],[17,-25.5],[33,-13]]:[[-26,-15],[-17,-31],[10,-31],[25,-15]]];
  wins.forEach(win=>{
    const ys=win.map(p=>p[1]),gy0=Math.min.apply(null,ys),gy1=Math.max.apply(null,ys),gg=ctx.createLinearGradient(0,gy0,0,gy1+2);gg.addColorStop(0,'#6f93ad');gg.addColorStop(1,'#16212b');
    ctx.fillStyle=gg;ctx.beginPath();win.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fill();
    ctx.strokeStyle='rgba(0,0,0,.8)';ctx.lineWidth=1.4;ctx.stroke();
    ctx.save();ctx.clip();ctx.fillStyle='rgba(255,255,255,.22)';ctx.beginPath();ctx.moveTo(win[1][0]-4,win[1][1]);ctx.lineTo(win[1][0]+8,win[1][1]);ctx.lineTo(win[0][0]+14,win[0][1]);ctx.lineTo(win[0][0]+2,win[0][1]);ctx.fill();ctx.restore();
  });
  // helmet
  {const hx0=HEAD[0]+v.hd[0],hy0=HEAD[1]+v.hd[1],hr=v.hr;
   const hg=ctx.createRadialGradient(hx0-hr*.3,hy0-hr*.4,1,hx0,hy0,hr*1.1);hg.addColorStop(0,'#ff6659');hg.addColorStop(1,'#8e1c14');
   ctx.fillStyle=hg;ctx.strokeStyle='rgba(0,0,0,.8)';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(hx0,hy0,hr,0,7);ctx.fill();ctx.stroke();
   ctx.fillStyle='#0d141a';ctx.beginPath();ctx.ellipse(hx0+hr*.45,hy0+hr*.05,hr*.55,hr*.34,0,0,7);ctx.fill();
   ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.ellipse(hx0+hr*.35,hy0-hr*.05,hr*.25,hr*.1,-.2,0,7);ctx.fill();
   ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(hx0,hy0,hr*.75,3.6,4.9);ctx.stroke()}
  // details
  if(q>0&&v.det!==false){
    ctx.fillStyle='#d7dbe0';ctx.strokeStyle='#111';ctx.lineWidth=.8;ctx.beginPath();ctx.roundRect(sp?4:6,sp?-6:-6,9,2.6,1.3);ctx.fill();ctx.stroke();
    ctx.fillStyle=c2;ctx.beginPath();ctx.roundRect(sp?28:23,sp?-18:-21,9,6,2);ctx.fill();ctx.stroke();
    ctx.strokeStyle='rgba(0,0,0,.7)';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(-40,18.5);ctx.lineTo(44,18.5);ctx.stroke();
    ctx.strokeStyle='rgba(255,255,255,.28)';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(-40,16.5);ctx.lineTo(44,16.5);ctx.stroke();
    ctx.strokeStyle='#0c0c0c';ctx.lineWidth=1.1;ctx.beginPath();const gx=v.hl[0]-2;for(let i=0;i<4;i++){ctx.moveTo(gx,v.hl[1]+5+i*3);ctx.lineTo(gx+6,v.hl[1]+5+i*3)}ctx.stroke();
  }
  // lamps
  const hlg=ctx.createRadialGradient(v.hl[0],v.hl[1],0,v.hl[0],v.hl[1],6);hlg.addColorStop(0,'#ffffff');hlg.addColorStop(1,'#e8e2b0');
  ctx.fillStyle=hlg;ctx.strokeStyle='#222';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(v.hl[0],v.hl[1],sp?6:5,3.6,sp?.25:0,0,7);ctx.fill();ctx.stroke();
  ctx.fillStyle='#a3131b';ctx.fillRect(v.tl[0],v.tl[1],4,8);
  }
  if(dy){
  if(brake&&state==='play'){ctx.fillStyle='#ff3b30';ctx.fillRect(v.tl[0],v.tl[1],4,8);ctx.save();ctx.globalCompositeOperation='lighter';const tg2=ctx.createRadialGradient(v.tl[0],v.tl[1]+4,0,v.tl[0],v.tl[1]+4,16);tg2.addColorStop(0,'rgba(255,60,50,.7)');tg2.addColorStop(1,'rgba(255,60,50,0)');ctx.fillStyle=tg2;ctx.beginPath();ctx.arc(v.tl[0],v.tl[1]+4,16,0,7);ctx.fill();ctx.restore()}
  if(state!=='garage'&&q>0){const bx=v.hl[0]+4,bgm2=ctx.createLinearGradient(bx,0,bx+170,0);bgm2.addColorStop(0,'rgba(255,248,200,.30)');bgm2.addColorStop(1,'rgba(255,248,200,0)');
    ctx.fillStyle=bgm2;ctx.beginPath();ctx.moveTo(bx,v.hl[1]-2);ctx.lineTo(bx+170,v.hl[1]-28);ctx.lineTo(bx+170,v.hl[1]+26);ctx.lineTo(bx,v.hl[1]+2);ctx.fill()}
  }
  // parts
  if(has('exhaust')){const eg2=ctx.createLinearGradient(0,-8,0,0);eg2.addColorStop(0,'#eceff1');eg2.addColorStop(1,'#6a737c');ctx.save();ctx.translate(v.rx,v.ry*.4);if(st){ctx.fillStyle=eg2;ctx.strokeStyle='#111';ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(-78,-8,22,7,3);ctx.fill();ctx.stroke()}
    if(dy&&state==='play'&&gas&&fuel>0){ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(255,145,0,.8)';ctx.beginPath();ctx.moveTo(-78,-6);ctx.lineTo(-92-Math.random()*16,-4.5);ctx.lineTo(-78,-2);ctx.fill()}ctx.restore()}
  if(has('diffuser')&&st){ctx.save();ctx.translate(v.rx,v.ry*.4);ctx.fillStyle='#16181b';ctx.strokeStyle='#000';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(-66,17);ctx.lineTo(-48,17);ctx.lineTo(-46,24);ctx.lineTo(-70,24);ctx.closePath();ctx.fill();ctx.stroke();ctx.strokeStyle='#3a3f46';ctx.beginPath();for(let k=0;k<4;k++){ctx.moveTo(-64+k*5,18);ctx.lineTo(-67+k*5,24)}ctx.stroke();ctx.restore()}
  if(has('lip')&&st){ctx.save();ctx.translate(v.fx,v.fy);ctx.fillStyle='#14161a';ctx.strokeStyle='#000';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(56,17);ctx.lineTo(72,17);ctx.lineTo(76,23);ctx.lineTo(54,23);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle=c3;ctx.fillRect(55,22,20,1.4);ctx.restore()}
  if(has('scoop')&&st){ctx.save();ctx.translate(0,v.ho);ctx.fillStyle='#14161a';ctx.strokeStyle='#000';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(36,-12);ctx.lineTo(40,-18);ctx.lineTo(50,-17);ctx.lineTo(53,-11);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#000';ctx.fillRect(41,-16,8,3);ctx.restore()}
  if(has('bar')&&st){ctx.save();ctx.translate(v.fx,v.fy);ctx.strokeStyle='#aeb7bf';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(66,-4);ctx.lineTo(76,-2);ctx.lineTo(76,16);ctx.lineTo(66,18);ctx.moveTo(76,6);ctx.lineTo(66,6);ctx.stroke();ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(77,0);ctx.lineTo(77,14);ctx.stroke();ctx.restore()}
  ctx.save();ctx.translate(0,v.ro);
  if(has('rack')&&st){ctx.strokeStyle='#b7c0c7';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(-14,-34);ctx.lineTo(-14,-39);ctx.moveTo(8,-34);ctx.lineTo(8,-39);ctx.moveTo(-18,-39);ctx.lineTo(12,-39);ctx.moveTo(-18,-42);ctx.lineTo(12,-42);ctx.moveTo(-18,-39);ctx.lineTo(-18,-42);ctx.moveTo(12,-39);ctx.lineTo(12,-42);ctx.stroke();ctx.fillStyle='#8d5a2b';ctx.strokeStyle='#1b1006';ctx.lineWidth=1;ctx.fillRect(-12,-48,18,6);ctx.strokeRect(-12,-48,18,6)}
  if(has('lightbar')){if(st){ctx.fillStyle='#16181b';ctx.strokeStyle='#000';ctx.lineWidth=.8;ctx.beginPath();ctx.roundRect(-8,-39,26,5,2);ctx.fill();ctx.stroke();ctx.fillStyle='#fff7d6';for(let k=0;k<5;k++)ctx.fillRect(-6+k*5,-38,3,3)}
    if(dy&&state==='play'){ctx.save();ctx.globalCompositeOperation='lighter';const lg2=ctx.createRadialGradient(5,-37,1,5,-37,24);lg2.addColorStop(0,'rgba(255,248,210,.5)');lg2.addColorStop(1,'rgba(255,248,210,0)');ctx.fillStyle=lg2;ctx.beginPath();ctx.arc(5,-37,24,0,7);ctx.fill();ctx.restore()}}
  if(has('beacon')){if(st){ctx.fillStyle='#2c3238';ctx.strokeStyle='#000';ctx.lineWidth=.9;ctx.fillRect(-10,-39,24,6);ctx.strokeRect(-10,-39,24,6)}
   if(dy){const bl=Math.floor(T*6)%2;
    ctx.fillStyle=bl?'#ff1744':'#6b0d20';ctx.fillRect(-9,-43,11,5);ctx.fillStyle=bl?'#12307a':'#2979ff';ctx.fillRect(3,-43,10,5);
    ctx.save();ctx.globalCompositeOperation='lighter';const gx2=bl?-4:8,gg2=ctx.createRadialGradient(gx2,-41,1,gx2,-41,22);gg2.addColorStop(0,bl?'rgba(255,23,68,.65)':'rgba(41,121,255,.65)');gg2.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=gg2;ctx.beginPath();ctx.arc(gx2,-41,22,0,7);ctx.fill();ctx.restore()}}
  if(has('flag')&&dy){ctx.strokeStyle='#cfd8dc';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(-56,-33);ctx.lineTo(-56,-62);ctx.stroke();
    ctx.fillStyle=c3;ctx.strokeStyle='rgba(0,0,0,.7)';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(-56,-62);for(let i=1;i<=6;i++)ctx.lineTo(-56-i*6,-62+Math.sin(T*8+i)*2.5);for(let i=6;i>=0;i--)ctx.lineTo(-56-i*6,-50+Math.sin(T*8+i)*2.5);ctx.closePath();ctx.fill();ctx.stroke()}
  ctx.restore();
  // wheels
  if(dy)v.L.forEach((l,i)=>{
    if(!v.noArch){ctx.fillStyle='#050607';ctx.beginPath();ctx.arc(l[0],l[1]-3,v.R+4,Math.PI,0);ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,.12)';ctx.lineWidth=1;ctx.beginPath();ctx.arc(l[0],l[1]-3,v.R+4.5,Math.PI,0);ctx.stroke()}
    drawWheel(l[0],l[1],car.wr[i]||0);
  });
  ctx.restore();
}
let carSprites=new Map();
function carSprite(){
  if(SAVE.q<1)return null;
  const v=vOverride||V(),SB0=v.sb||[210,125,110,75],PR=Math.min(Math.max(1.5,S*2.2),2048/Math.max(SB0[0],SB0[1]));
  const key=v.id+'|'+Math.round(PR*10)+'|'+(CK||(CK=[SAVE.color,SAVE.livery,SAVE.q,JSON.stringify(SAVE.parts)].join('|')));
  let c=carSprites.get(key);if(c)return c;
  const SB=v.sb||[210,125,110,75];
  try{c=document.createElement('canvas');c.width=Math.ceil(SB[0]*PR);c.height=Math.ceil(SB[1]*PR)}catch(e){return null}
  const x=c.getContext('2d'),sv=ctx;ctx=x;x.setTransform(PR,0,0,PR,SB[2]*PR,SB[3]*PR);
  try{carPass(1)}finally{ctx=sv}
  carSprites.set(key,c);if(carSprites.size>6)carSprites.delete(carSprites.keys().next().value);
  return c;
}
function drawCar(){
  const spr=carSprite(),v0=vOverride||V(),SB=v0.sb||[210,125,110,75];
  ctx.save();ctx.translate(car.x,car.y);ctx.rotate(car.a);
  if(spr){ctx.drawImage(spr,-SB[2],-SB[3],SB[0],SB[1]);carPass(2)}else carPass(0);
  ctx.restore();
}
let mbCv=null,mbCtx=null,mbW=0,mbH=0,mbOn=false;
function mbPass(sp){
  const lvl=SAVE.mb===undefined?1:SAVE.mb,spd=sp-380;
  if(!lvl||state!=='play'||perfDrop>0||QE()<2||spd<=0||document.hidden){mbOn=false;return}
  const a=Math.min(1,spd/900)*(lvl===2?.5:.3);
  if(mbOn&&mbCv){ctx.globalAlpha=a;ctx.drawImage(mbCv,0,0,W,H);ctx.globalAlpha=1}
  const w=Math.round(W/2),h=Math.round(H/2);
  if(!mbCv||mbW!==w||mbH!==h){try{mbCv=document.createElement('canvas');mbCv.width=mbW=w;mbCv.height=mbH=h;mbCtx=mbCv.getContext('2d')}catch(e){mbCv=null;return}}
  mbCtx.drawImage(cv,0,0,w,h);mbOn=true;
}
let ovCv=null,ovKey='';
function drawOverlay(){
  const key=STG.n+'|'+W+'x'+H;
  if(key!==ovKey){ovKey=key;ovCv=null;
    try{const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
      if(STG.tint){x.fillStyle=STG.tint;x.fillRect(0,0,W,H)}
      const vg=x.createRadialGradient(W/2,H/2,H*.5,W/2,H/2,H*1.0);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.4)');x.fillStyle=vg;x.fillRect(0,0,W,H);ovCv=c}catch(e){ovCv=null}}
  if(ovCv)ctx.drawImage(ovCv,0,0);
}
function drawShadow(){
  const gx=car.x,gy=ground(gx),h=Math.max(0,gy-(car.y+30));
  ctx.save();ctx.translate(gx,gy+2);ctx.rotate(Math.atan(slope(gx)));ctx.fillStyle=`rgba(0,0,0,${Math.max(0,.4-h/300)})`;ctx.beginPath();ctx.ellipse(0,0,72*(1+h/400),6,0,0,7);ctx.fill();ctx.restore();
}
let BGW=null,bgBmp=null,bgBusy=false,bgId=0,GPUN='',bgLast=0,bgCam={x:0,y:0};
function buildBGSRC(){
  return `var W,H,S,DPR,cam={x:0,y:0},STG,STAGES,SAVE={q:2},ctx,cv2,skyCv=null,skyKey='';
function QE(){return SAVE.q}
const hash=${hash.toString()};
const MTL=${JSON.stringify(MTL)};
const cloudSeed=${JSON.stringify(cloudSeed)};
${mtY.toString()}
${paintSky.toString()}
${ensureSky.toString()}
${drawBG.toString()}
onmessage=function(e){var d=e.data;
 if(d.init){STAGES=d.stages;cv2=new OffscreenCanvas(16,16);ctx=cv2.getContext('2d');return}
 try{STG=STAGES[d.si];SAVE.q=d.q;W=d.W;H=d.H;S=d.S;DPR=d.DPR;cam.x=d.cx;cam.y=d.cy;
  if(cv2.width!==W||cv2.height!==H){cv2.width=W;cv2.height=H}
  ctx.setTransform(1,0,0,1,0,0);drawBG(0);
  var bmp=cv2.transferToImageBitmap();postMessage({bmp:bmp,id:d.id,cx:d.cx,cy:d.cy},[bmp])}
 catch(err){postMessage({err:String(err)})}
};`;
}
function initBGW(){
  if(BGW)return;
  try{
    const hc=(typeof navigator!=='undefined'&&navigator.hardwareConcurrency)||4;
    if(hc<6||typeof OffscreenCanvas==='undefined'||typeof Worker==='undefined'||typeof createImageBitmap==='undefined')return;
    const w=new Worker(URL.createObjectURL(new Blob([buildBGSRC()],{type:'text/javascript'})));
    w.onmessage=e=>{if(e.data.err){BGW=null;bgBusy=false;return}if(bgBmp&&bgBmp.close)bgBmp.close();bgBmp=e.data.bmp;bgCam={x:e.data.cx,y:e.data.cy};bgBusy=false};
    w.onerror=()=>{BGW=null;bgBusy=false};
    w.postMessage({init:1,stages:STAGES});BGW=w;
  }catch(e){BGW=null}
}
function renderBG(sc){
  if(BGW&&SAVE.mt!==false){
    const k=QE()>1?.75:.5,hh=Math.round(H*k);
    const nw=performance.now();
    const bgGap=Math.hypot(car.vx,car.vy)>400?0:33;
    if(!bgBusy&&nw-bgLast>=bgGap){bgBusy=true;bgLast=nw;BGW.postMessage({id:++bgId,si:STAGES.indexOf(STG),q:QE(),W:Math.round(W*k),H:hh,S:hh/420,DPR:DPR*k,cx:cam.x,cy:cam.y})}
    if(bgBmp){const pad=6*S,ox=(bgCam.x-cam.x)*.16*S,oy=(bgCam.y-cam.y)*.06*S;ctx.drawImage(bgBmp,ox-pad,oy-pad,W+2*pad,H+2*pad);return}
  }
  drawBG(sc);
}
function gpuName(){
  try{const c=document.createElement('canvas'),g=c.getContext('webgl')||c.getContext('experimental-webgl');const e=g&&g.getExtension('WEBGL_debug_renderer_info');GPUN=e?String(g.getParameter(e.UNMASKED_RENDERER_WEBGL)).slice(0,30):'GPU';const l=g&&g.getExtension('WEBGL_lose_context');if(l)l.loseContext()}catch(e){GPUN='GPU'}
}
function drawTrail(){
  const n=trail.length,stp=perfDrop?2:1;if(n<2)return;
  ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
  for(let pass=0;pass<2;pass++){
    ctx.strokeStyle=pass?'#ffffff':'#ff9a2e';
    for(let i=stp;i<n;i+=stp){
      const a=trail[i-stp],b=trail[i],k=1-b.t/0.7;if(k<=0)continue;
      const w=4+14*k*b.i;
      ctx.globalAlpha=Math.min(1,(pass?0.5:0.6)*k*b.i);ctx.lineWidth=pass?w*.35:w;
      ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
    }
  }
  ctx.restore();
}
function drawParts(){
  parts.forEach(q=>{
    const k=Math.max(0,q.l/q.m);
    if(q.c==='debris'){ctx.save();ctx.translate(q.x,q.y);ctx.rotate(q.a||0);ctx.globalAlpha=Math.min(1,k*2);ctx.fillStyle=q.col;ctx.strokeStyle='#000';ctx.lineWidth=1;ctx.fillRect(-q.r,-q.r*.6,q.r*2,q.r*1.2);ctx.strokeRect(-q.r,-q.r*.6,q.r*2,q.r*1.2);ctx.restore();return}
    if(q.c==='smoke'){ctx.globalAlpha=k*.5;ctx.fillStyle='#3c3c3c';ctx.beginPath();ctx.arc(q.x,q.y,q.r,0,7);ctx.fill();ctx.globalAlpha=1;return}
    let rr=q.r*(k+.3);
    if(q.c==='blue'){ctx.globalCompositeOperation='lighter';ctx.fillStyle=k>.5?'#a4e6ff':'#4f9cff'}
    else if(q.c==='fire'){ctx.globalCompositeOperation='lighter';ctx.fillStyle=k>.5?'#ffd25a':'#ff7a1a'}
    else if(q.c==='spark'){ctx.globalCompositeOperation='lighter';ctx.fillStyle='#ffdc5a'}
    else{ctx.fillStyle='#be9664';rr=q.r*(2-k)}
    ctx.globalAlpha=q.c==='dust'?k*.5:k;
    ctx.beginPath();ctx.arc(q.x,q.y,rr,0,7);ctx.fill();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  });
  ctx.strokeStyle='#00000055';ctx.lineWidth=2;ctx.beginPath();skids.forEach(s=>{ctx.moveTo(s.x-6,s.y+3);ctx.lineTo(s.x+6,s.y+3)});ctx.stroke();
}
function drawPops(){
  let y=H*.26;
  if(state==='play'&&car.air>0.5){
    const fi=Math.min(1,(car.air-.5)/.3),rot2=Math.abs(car.rotAcc)/6.2832;
    ctx.save();ctx.globalAlpha=fi*.9;
    txt('腾空 '+car.air.toFixed(1)+' s'+(rot2>=.5?'  ·  翻转 '+rot2.toFixed(1)+' 圈':''),W/2,y-26*S,15*S,'#cfeaff','center');
    ctx.restore();
  }
  for(let i=0;i<pops.length;i++){
    const p=pops[i],age=p.l-p.t,fi=Math.min(1,age/.28),fo=Math.min(1,p.t/.45),e=1-Math.pow(1-fi,3),a=Math.min(fi,fo);
    ctx.save();ctx.globalAlpha=a;ctx.translate(W/2,y+(1-e)*18*S);const sc=.86+.14*e;ctx.scale(sc,sc);
    txt(p.s,0,0,26*S,p.col||'#ffe082','center');
    if(p.sub)txt(p.sub,0,22*S,15*S,'#f1f4f8','center');
    ctx.restore();y+=(p.sub?54:38)*S;
  }
}

/* ---------- UI ---------- */
let UI=[];
const FONT='"SF Pro Display","Helvetica Neue","Roboto","PingFang SC","Microsoft YaHei",sans-serif';
function button(id,txt,x,y,w,h,opt={}){
  UI.push({id,x:x+UOX,y,w,h});
  const pk=(pressId===id)?Math.max(0,1-(performance.now()-pressT)/180):0;
  if(pk>0){ctx.save();ctx.translate(x+w/2,y+h/2);const sk=1-.07*pk;ctx.scale(sk,sk);ctx.translate(-(x+w/2),-(y+h/2))}
  const dis=opt.dis,acc=opt.c1&&!dis?opt.c1:'#ffb300';
  ctx.globalAlpha=opt.alpha||1;
  const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,dis?'#262b31':'#3a424c');g.addColorStop(1,dis?'#181b1f':'#1d232a');
  ctx.fillStyle=g;ctx.beginPath();ctx.roundRect(x,y,w,h,h*.16);ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.16)';ctx.lineWidth=DPR;ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.12)';ctx.beginPath();ctx.moveTo(x+h*.16,y+DPR);ctx.lineTo(x+w-h*.16,y+DPR);ctx.stroke();
  if(!dis){ctx.fillStyle=acc;ctx.fillRect(x+h*.16,y+h-3*DPR,w-h*.32,2.2*DPR)}
  ctx.fillStyle=dis?'#7d8793':'#f1f4f8';ctx.font=`600 ${opt.fs||h*.38}px ${FONT}`;ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText(txt,x+w/2,y+h/2-DPR);ctx.textBaseline='alphabetic';ctx.globalAlpha=1;
  if(pk>0)ctx.restore();
}
function txt(s,x,y,size,col,align){
  ctx.font=`600 ${size}px ${FONT}`;ctx.textAlign=align||'left';
  ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillText(s,x+DPR,y+DPR);
  ctx.fillStyle=col||'#f1f4f8';ctx.fillText(s,x,y);
}
function panel(x,y,w,h,r){
  const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'rgba(30,36,43,.92)');g.addColorStop(1,'rgba(14,17,21,.92)');
  ctx.fillStyle=g;ctx.strokeStyle='rgba(255,255,255,.14)';ctx.lineWidth=DPR;
  ctx.beginPath();ctx.roundRect(x,y,w,h,r||10*S);ctx.fill();ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.10)';ctx.beginPath();ctx.moveTo(x+8*S,y+DPR);ctx.lineTo(x+w-8*S,y+DPR);ctx.stroke();
}
function coinIcon(x,y,r){
  const g=ctx.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r);g.addColorStop(0,'#fff0a8');g.addColorStop(.6,'#d9a520');g.addColorStop(1,'#8a6410');
  ctx.fillStyle=g;ctx.strokeStyle='#5c420a';ctx.lineWidth=DPR;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.stroke();
  ctx.strokeStyle='rgba(255,240,170,.7)';ctx.beginPath();ctx.arc(x,y,r*.72,0,7);ctx.stroke();
  ctx.fillStyle='#6b4a08';ctx.font=`700 ${r*1.1}px ${FONT}`;ctx.textAlign='center';ctx.fillText('$',x,y+r*.38);
}
function hx(c){return [parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]}
function mix(a,b,t){const A=hx(a),B=hx(b);return `rgb(${(A[0]+(B[0]-A[0])*t)|0},${(A[1]+(B[1]-A[1])*t)|0},${(A[2]+(B[2]-A[2])*t)|0})`}

const TABS=['车辆','颜色','涂装','轮毂','配件'];
function swatch(id,x,y,r,fill,sel,locked,label,sub){
  UI.push({id,x:x-r-4*S+UOX,y:y-r-2*S,w:2*r+8*S,h:2*r+20*S});
  ctx.fillStyle=fill;ctx.strokeStyle=sel?'#ffb300':'rgba(255,255,255,.28)';ctx.lineWidth=(sel?2.6:1)*DPR;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.stroke();
  if(locked){ctx.fillStyle='rgba(0,0,0,.55)';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.fillStyle='#f1f4f8';ctx.font=`${r*.9}px ${FONT}`;ctx.textAlign='center';ctx.fillText('🔒',x,y+r*.3)}
  ctx.font=`500 ${10*S}px ${FONT}`;ctx.textAlign='center';ctx.fillStyle=locked?'#ffd66b':'#9aa6b2';ctx.fillText(sub||label,x,y+r+13*S);
}
function drawSplash(){
  const g2=ctx.createLinearGradient(0,0,0,H);g2.addColorStop(0,'#1d2228');g2.addColorStop(1,'#07080a');ctx.fillStyle=g2;ctx.fillRect(-SAL,0,W+SAL+SAR,H);
  const sl=ctx.createRadialGradient(W/2,H*.45,10,W/2,H*.45,H*.7);sl.addColorStop(0,'rgba(255,200,120,.22)');sl.addColorStop(1,'rgba(255,200,120,0)');ctx.fillStyle=sl;ctx.fillRect(-SAL,0,W+SAL+SAR,H);
  UI=[];UI.push({id:'start',x:0,y:0,w:W+SAL+SAR,h:H});
  txt('山地赛车',W/2,H*.40,56*S,'#f1f4f8','center');
  txt('MOUNTAIN RACER',W/2,H*.40+28*S,15*S,'#ffb300','center');
  ctx.globalAlpha=.55+.45*Math.sin(performance.now()/380);
  txt(isFS()?'点击屏幕开始':'点击屏幕开始（自动全屏横屏）',W/2,H*.72,20*S,'#f1f4f8','center');ctx.globalAlpha=1;
  ctx.font=`500 ${11*S}px ${FONT}`;ctx.fillStyle='#8f9aa6';ctx.textAlign='center';
  ctx.fillText('v'+HCI.ver+(SAVE.stats.runs?'  ·  已玩 '+SAVE.stats.runs+' 局':''),W/2,H*.93);
}
function drawGarage(){
  const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1d2228');g.addColorStop(.6,'#0f1216');g.addColorStop(1,'#07080a');ctx.fillStyle=g;ctx.fillRect(-SAL,0,W+SAL+SAR,H);
  const sl=ctx.createRadialGradient(W*.2,H*.28,10,W*.2,H*.42,H*.62);sl.addColorStop(0,'rgba(255,244,225,.22)');sl.addColorStop(1,'rgba(255,244,225,0)');ctx.fillStyle=sl;ctx.fillRect(0,0,W*.45,H);
  const lw=W*.40;
  txt('车库',22*S,40*S,26*S);
  txt('最佳 '+SAVE.best+' m',100*S,40*S,14*S,'#8f9aa6');
  panel(W-196*S,12*S,176*S,38*S,10*S);coinIcon(W-178*S,31*S,11*S);txt(SAVE.coins+'',W-160*S,38*S,20*S,'#ffd66b');
  {const si=Math.max(0,STAGES.indexOf(STG)),stn=STAGES[si],bw=34*S,mw=lw-2*bw-8*S;
    button('x_sp','◀',22*S,58*S,bw,32*S,{fs:14*S});
    button('x_sc','关卡 '+stn.n+' '+starStr(starsOf(stn.n,GOALS[si]))+'  '+(si+1)+'/'+STAGES.length,22*S+bw+4*S,58*S,mw,32*S,{fs:12*S,c1:'#7ad95a'});
    button('x_sn','▶',22*S+bw+mw+8*S,58*S,bw,32*S,{fs:14*S})}
  // 展示
  const PV=VEHS[pvIdx]||VEHS[0],PSC=S*1.4*(PV.ps||1);ctx.save();ctx.translate(W*.2,H*.40);ctx.scale(PSC,PSC);
  const sv=car;car={x:0,y:0,a:-0.03+Math.sin(performance.now()/900)*0.015,wr:[performance.now()/500,performance.now()/500]};
  const fy=PV.L[0][1]+PV.R;
  ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.ellipse(0,fy+2,100,8,0,0,7);ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.12)';ctx.lineWidth=1/ (S*1.4)*DPR;ctx.beginPath();ctx.moveTo(-140,fy+1);ctx.lineTo(140,fy+1);ctx.stroke();
  withVeh(PV,()=>drawCar());car=sv;ctx.restore();
  {const own=SAVE.vehOwned.includes(PV.id),sel=SAVE.veh===PV.id;
   button('vprev','◀',22*S,H*.40-18*S,34*S,36*S,{fs:16*S});
   button('vnext','▶',22*S+lw-34*S,H*.40-18*S,34*S,36*S,{fs:16*S});
   button('vact',PV.name+' · '+(sel?'使用中':own?'点击使用':'购买 '+PV.cost),W*.2-100*S,96*S,200*S,28*S,{fs:12*S,c1:sel?'#7ad95a':own?'#5aa9ff':'#ffb300',dis:!own&&SAVE.coins<PV.cost});
   button('vnext','🚗 更换车辆',200*S,14*S,120*S,30*S,{fs:12*S,c1:'#5aa9ff'})}
  // 标签页
  const tw=(lw-4*4*S)/5;
  TABS.forEach((t,i)=>button('tab_'+i,t,22*S+i*(tw+4*S),232*S,tw,26*S,{fs:12*S,c1:gTab===i?'#ffb300':'#59636e'}));
  const cy0=268*S;
  if(gTab===0){
    const cw=(lw-12*S)/3;
    VEHS.forEach((vh,i)=>{
      const x=22*S+(i%3)*(cw+6*S),y=cy0-4*S+Math.floor(i/3)*38*S,own=SAVE.vehOwned.includes(vh.id),sel=SAVE.veh===vh.id,pv=pvIdx===i;
      button('pv_'+i,own?vh.name:vh.name+' '+vh.cost,x,y,cw,32*S,{fs:11*S,c1:sel?'#7ad95a':pv?'#ffb300':own?'#5aa9ff':'#59636e'});
    });
    ctx.font=`500 ${11*S}px ${FONT}`;ctx.fillStyle='#8f9aa6';ctx.textAlign='left';ctx.fillText(PV.name+' · '+PV.info,22*S,cy0+88*S);
  }else if(gTab===1){
    const cw=lw/6;
    COLORS.forEach((c,i)=>{
      const gx=ctx.createLinearGradient(0,0,1,1);const own=SAVE.owned.includes(i);
      const x=22*S+(i%6+.5)*cw,y=cy0+16*S+Math.floor(i/6)*58*S;
      const fg=ctx.createRadialGradient(x-6*S,y-7*S,2*S,x,y,15*S);fg.addColorStop(0,mix(c[0],'#ffffff',.45));fg.addColorStop(.5,c[0]);fg.addColorStop(1,c[1]);
      swatch('col_'+i,x,y,15*S,fg,SAVE.color===i,!own,c[3],own?c[3]:CCOST+'');
    });
  }else if(gTab===2){
    const cw=(lw-4*4*S)/5;
    LIVS.forEach((nm,i)=>{
      const x=22*S+(i%5)*(cw+4*S),y=cy0+Math.floor(i/5)*60*S,own=SAVE.livOwned.includes(i),sel=SAVE.livery===i;
      button('liv_'+i,nm,x,y,cw,34*S,{fs:12*S,c1:sel?'#7ad95a':own?'#5aa9ff':'#ffb300',dis:!own&&SAVE.coins<LCOST});
      ctx.font=`500 ${10*S}px ${FONT}`;ctx.textAlign='center';ctx.fillStyle=own?'#8f9aa6':'#ffd66b';ctx.fillText(sel?'使用中':own?'已拥有':LCOST+'',x+cw/2,y+47*S);
    });
  }else if(gTab===3){
    const cw=lw/5;
    RIMS.forEach((rm,i)=>{
      const x=22*S+(i+.5)*cw,y=cy0+40*S,own=SAVE.rimOwned.includes(i);
      const fg=ctx.createRadialGradient(x-5*S,y-5*S,2*S,x,y,20*S);fg.addColorStop(0,mix(rm[0],'#ffffff',.4));fg.addColorStop(.6,rm[0]);fg.addColorStop(1,mix(rm[0],'#000000',.6));
      swatch('rim_'+i,x,y,20*S,fg,SAVE.rim===i,!own,rm[1],own?rm[1]:RCOST+'');
      ctx.fillStyle='#121416';ctx.beginPath();ctx.arc(x,y,6*S,0,7);ctx.fill();
    });
  }else{
    const cw=(lw-3*4*S)/4;
    PARTS.forEach((pt,i)=>{
      const own=SAVE.ownedP.includes(pt[0]),on=SAVE.parts[pt[0]];
      button('part_'+pt[0],own?(on?'✓ '+pt[1]:pt[1]):pt[1]+' '+PCOST,22*S+(i%4)*(cw+4*S),cy0-4*S+Math.floor(i/4)*36*S,cw,30*S,{fs:11*S,c1:on?'#7ad95a':own?'#5aa9ff':'#ffb300',dis:!own&&SAVE.coins<PCOST});
    });
  }
  // 升级卡
  const gap=10*S,x0=W*.42,y0=100*S,chh=112*S,cwid=(W*.56-gap)/2,pages=Math.ceil(UPS.length/4);
  txt('性能升级 '+(upPage+1)+'/'+pages,x0,84*S,15*S,'#8f9aa6');
  button('pg_0','◀',x0+130*S,62*S,34*S,26*S,{fs:13*S});
  button('pg_1','▶',x0+170*S,62*S,34*S,26*S,{fs:13*S});
  UPS.slice(upPage*4,upPage*4+4).forEach((u,i)=>{
    const col=i%2,row=Math.floor(i/2);
    const x=x0+col*(cwid+gap),y=y0+row*(chh+gap);
    panel(x,y,cwid,chh,8*S);
    txt(u.icon+' '+u.name,x+12*S,y+24*S,16*S);
    ctx.font=`500 ${10.5*S}px ${FONT}`;ctx.fillStyle='#8f9aa6';ctx.textAlign='left';ctx.fillText(u.desc,x+12*S,y+40*S);
    const lv=SAVE.up[u.id];
    for(let k=0;k<MAXLV;k++){ctx.fillStyle=k<lv?'#ffb300':'rgba(255,255,255,.12)';ctx.fillRect(x+12*S+k*((cwid-24*S)/MAXLV),y+48*S,(cwid-24*S)/MAXLV-3*S,7*S)}
    const maxed=lv>=MAXLV,c=costFor(u.id,lv),can=!maxed&&SAVE.coins>=c;
    button('up_'+u.id,maxed?'已满级':(u.id==='nitro'&&lv===0?'解锁  ':'升级  ')+c,x+12*S,y+62*S,cwid-24*S,38*S,{dis:!can,fs:15*S,c1:'#7ad95a'});
  });
  button('go','开始比赛',W*.42,H-72*S,W*.56,56*S,{fs:24*S,c1:'#ffb300'});
  button('mute',SAVE.mute?'🔇':'🔊',W-56*S,60*S,40*S,36*S,{fs:18*S});
  button('set','⚙',W-102*S,60*S,40*S,36*S,{fs:18*S});
  if(!isFS())button('fs1','⛶',W-148*S,60*S,40*S,36*S,{fs:18*S});
  button('saveMenu','存档',W-194*S,60*S,40*S,36*S,{fs:12*S});
  button('audMenu','音频',W-240*S,60*S,40*S,36*S,{fs:12*S});
}
function drawDialFace(cx,cy,r,maxK){
  const a0=Math.PI*.75,span=Math.PI*1.5;
  const bz=ctx.createLinearGradient(cx-r,cy-r,cx+r,cy+r);bz.addColorStop(0,'#eef1f4');bz.addColorStop(.5,'#69727c');bz.addColorStop(1,'#cfd5db');
  ctx.fillStyle=bz;ctx.beginPath();ctx.arc(cx,cy,r+3*S,0,7);ctx.fill();
  const fg=ctx.createRadialGradient(cx,cy-r*.3,r*.1,cx,cy,r);fg.addColorStop(0,'#232a31');fg.addColorStop(1,'#06080a');ctx.fillStyle=fg;ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.fill();
  for(let i=0;i<=40;i++){const a=a0+i/40*span,maj=i%4===0,red=i>=34,rr=maj?.74:.82;
    ctx.strokeStyle=red?'#ff4a3a':'#dfe5ea';ctx.lineWidth=(maj?1.8:.8)*DPR;ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*r*rr,cy+Math.sin(a)*r*rr);ctx.lineTo(cx+Math.cos(a)*r*.92,cy+Math.sin(a)*r*.92);ctx.stroke();
    if(i%8===0){ctx.fillStyle='#cfd6dd';ctx.font=`500 ${8*S}px ${FONT}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(Math.round(i/40*maxK),cx+Math.cos(a)*r*.58,cy+Math.sin(a)*r*.58);ctx.textBaseline='alphabetic'}}
}
let dialC=null,dialKey='';
function dialSprite(r,maxK){
  const key=Math.round(r)+'|'+maxK;if(key===dialKey)return dialC;dialKey=key;dialC=null;
  try{const sz=Math.ceil(2*r+8*S),c=document.createElement('canvas');c.width=c.height=sz;const x=c.getContext('2d'),sv=ctx;ctx=x;
    try{drawDialFace(r+4*S,r+4*S,r,maxK)}finally{ctx=sv}dialC=c}catch(e){dialC=null}
  return dialC;
}
function drawHUD(){
  const p=P();
  panel(12*S,10*S,262*S,68*S,10*S);
  ctx.textAlign='left';ctx.font=`600 ${10*S}px ${FONT}`;ctx.fillStyle='#8f9aa6';ctx.fillText('DISTANCE',24*S,27*S);
  ctx.font=`600 ${26*S}px ${FONT}`;ctx.fillStyle='#f1f4f8';ctx.fillText((dist|0)+' m',24*S,52*S);
  coinIcon(180*S,28*S,8.5*S);ctx.font=`600 ${17*S}px ${FONT}`;ctx.fillStyle='#ffd66b';ctx.fillText('×'+got,193*S,34*S);
  const f=Math.max(0,fuel/cap);
  for(let i=0;i<20;i++){ctx.fillStyle=i/20<f?(f>.25?'#c8d34a':'#ff5a4a'):'rgba(255,255,255,.1)';ctx.fillRect(24*S+i*11.5*S,60*S,9*S,6*S)}
  if(f<.25&&Math.floor(performance.now()/300)%2)txt('LOW FUEL',W/2,60*S,22*S,'#ff5a4a','center');
  const sp=Math.hypot(car.vx,car.vy),kmh=sp/6,maxK=Math.ceil(p.vmax*1.3/6/20)*20,r=46*S,cx=W-r-76*S,cy=r+14*S;
  const a0=Math.PI*.75,span=Math.PI*1.5;
  const dial=dialSprite(r,maxK);
  if(dial)ctx.drawImage(dial,cx-r-4*S,cy-r-4*S);else drawDialFace(cx,cy,r,maxK);
  const na=a0+Math.min(1,kmh/maxK)*span;
  ctx.strokeStyle='rgba(0,0,0,.6)';ctx.lineWidth=2.6*DPR;ctx.beginPath();ctx.moveTo(cx+1.5,cy+1.5);ctx.lineTo(cx+Math.cos(na)*r*.82+1.5,cy+Math.sin(na)*r*.82+1.5);ctx.stroke();
  ctx.strokeStyle='#ff4a3a';ctx.lineWidth=2.2*DPR;ctx.beginPath();ctx.moveTo(cx-Math.cos(na)*r*.15,cy-Math.sin(na)*r*.15);ctx.lineTo(cx+Math.cos(na)*r*.82,cy+Math.sin(na)*r*.82);ctx.stroke();
  ctx.fillStyle='#2a2f35';ctx.beginPath();ctx.arc(cx,cy,r*.1,0,7);ctx.fill();ctx.strokeStyle='#aab2ba';ctx.lineWidth=DPR;ctx.stroke();
  ctx.fillStyle='#f1f4f8';ctx.font=`600 ${13*S}px ${FONT}`;ctx.textAlign='center';ctx.fillText(Math.round(kmh)+'',cx,cy+r*.52);
  ctx.fillStyle='#8f9aa6';ctx.font=`500 ${7*S}px ${FONT}`;ctx.fillText('km/h',cx,cy+r*.66);
  button('mute2',SAVE.mute?'🔇':'🔊',W-44*S,cy+r+10*S,34*S,30*S,{fs:15*S,alpha:.9});
  button('set','⚙',W-44*S,cy+r+46*S,34*S,30*S,{fs:15*S,alpha:.9});
  {const gl=goal(),f2=Math.min(1,dist/gl),bw2=240*S,bx2=(W-bw2)/2,by2=12*S;
   ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.roundRect(bx2,by2,bw2,7*S,3.5*S);ctx.fill();
   ctx.fillStyle=f2>=1?'#ffd66b':'#7ad95a';ctx.beginPath();ctx.roundRect(bx2,by2,Math.max(7*S,bw2*f2),7*S,3.5*S);ctx.fill();
   for(let i=0;i<4;i++){ctx.fillStyle=dist>=gl*CPF[i]?'#ffd66b':'rgba(255,255,255,.55)';ctx.fillRect(bx2+bw2*CPF[i]-S,by2-2*S,2*S,11*S)}
   ctx.font=`600 ${10*S}px ${FONT}`;ctx.fillStyle='#cfd6dd';ctx.textAlign='center';ctx.fillText(STG.n+'  '+Math.floor(f2*100)+'%',W/2,by2+22*S)}
  const bw=140*S,bh=96*S;
  const k1=1-Math.exp(-fdt*26);
  PS.b+=((brake?.9:1)-PS.b)*k1;PS.g+=((gas?.9:1)-PS.g)*k1;PS.n+=((nos?.88:1)-PS.n)*k1;
  scaled(20*S+bw/2,H-bh-20*S+bh/2,PS.b,()=>pedal(20*S,H-bh-20*S,bw,bh,'BRAKE',brake,'#ff5a4a'));
  scaled(W-bw-20*S+bw/2,H-bh-20*S+bh/2,PS.g,()=>pedal(W-bw-20*S,H-bh-20*S,bw,bh,'THROTTLE',gas,'#7ad95a'));
  {const nl=SAVE.up.nitro,bs=72*S,bx=W-bw-20*S-bs-12*S,by=H-bh-20*S+12*S,cx2=bx+bs/2,cy2=by+bs/2;nitroR={x:bx+UOX,y:by,w:bs,h:bs};
   scaled(cx2,cy2,PS.n,()=>{
     ctx.globalAlpha=.95;const ring=ctx.createLinearGradient(bx,by,bx+bs,by+bs);ring.addColorStop(0,'#e8ecf0');ring.addColorStop(.5,'#69727c');ring.addColorStop(1,'#c3cad1');
     ctx.fillStyle=ring;ctx.beginPath();ctx.arc(cx2,cy2,bs/2,0,7);ctx.fill();
     ctx.fillStyle='#10151a';ctx.beginPath();ctx.arc(cx2,cy2,bs/2-4*DPR,0,7);ctx.fill();
     let frac=0,col='#3fb6ff',label='N2O';
     if(!nl)label='LOCK';
     else if(nosState===1){frac=nosT/5;col='#5cc8ff';label=nosT.toFixed(1)}
     else if(nosState===2){frac=1-nosT/8;col='#59636e';label=Math.ceil(nosT)+'s'}
     else{frac=1;col=(Math.floor(performance.now()/450)%2)?'#3fb6ff':'#2a8fd0'}
     if(nl&&frac>0){ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(cx2,cy2);ctx.arc(cx2,cy2,bs/2-6*DPR,-Math.PI/2,-Math.PI/2+frac*Math.PI*2);ctx.closePath();ctx.fill();ctx.fillStyle='#10151a';ctx.beginPath();ctx.arc(cx2,cy2,bs/2-16*DPR,0,7);ctx.fill()}
     ctx.globalAlpha=1;txt(label,cx2,cy2+5*S,14*S,nosState===2?'#9aa6b2':'#f1f4f8','center');
   });}
}
const PS={b:1,g:1,n:1};
function scaled(cx,cy,s,fn){ctx.save();ctx.translate(cx,cy);ctx.scale(s,s);ctx.translate(-cx,-cy);fn();ctx.restore()}
function pedal(x,y,w,h,t,on,col){
  const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,on?'#3a4048':'#2a2f35');g.addColorStop(1,'#14171a');
  ctx.globalAlpha=on?1:.82;ctx.fillStyle=g;ctx.beginPath();ctx.roundRect(x,y,w,h,12*S);ctx.fill();
  ctx.strokeStyle=on?col:'rgba(255,255,255,.22)';ctx.lineWidth=(on?2.5:1.2)*DPR;ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.08)';ctx.lineWidth=2*DPR;ctx.beginPath();for(let i=1;i<7;i++){ctx.moveTo(x+14*S,y+i*h/7);ctx.lineTo(x+w-14*S,y+i*h/7)}ctx.stroke();
  if(on){ctx.fillStyle=col;ctx.globalAlpha=.18;ctx.beginPath();ctx.roundRect(x,y,w,h,12*S);ctx.fill()}
  ctx.globalAlpha=1;txt(t,x+w/2,y+h/2+5*S,15*S,on?col:'#cfd6dd','center');
}
function drawSettings(){
  UI=[];
  ctx.fillStyle='#000b';ctx.fillRect(-SAL,0,W+SAL+SAR,H);
  const pw=470*S,ph=416*S,x=(W-pw)/2,y=(H-ph)/2;panel(x,y,pw,ph,20*S);
  txt('⚙ 设置',W/2,y+32*S,24*S,'#fff','center');
  const row=(label,ids,labels,cur,yy,bw=76*S)=>{txt(label,x+24*S,yy+24*S,16*S);const gap=8*S;
    ids.forEach((id,i)=>{const on=cur===i;button(id,labels[i],x+pw-24*S-(ids.length-i)*(bw+gap)+gap,yy,bw,32*S,{fs:(bw<70*S?12:15)*S,c1:on?'#7ad95a':'#59636e'})})};
  row('画质',['q0','q1','q2'],['低','中','高'],SAVE.q,y+44*S);
  row('帧率',['f30','f60','f90'],['30','60','90'],[30,60,90].indexOf(SAVE.fps),y+82*S);
  row('背景音乐',['bgm1','bgm0'],['开','关'],SAVE.bgm?0:1,y+120*S);
  row('音效',['sfx1','sfx0','aud'],['开','关','详细'],SAVE.sfx?0:1,y+158*S,60*S);
  row('运动模糊',['mb0','mb1','mb2'],['关','低','高'],SAVE.mb===undefined?1:SAVE.mb,y+196*S);
  row('多线程渲染',['mt1','mt0'],['开','关'],SAVE.mt!==false?0:1,y+234*S);
  row('全屏 / 更新',['fs1','chk','url','local'],['全屏','检查更新','更新地址','本地更新'],-1,y+272*S,60*S);
  ctx.font=`500 ${11.5*S}px ${FONT}`;ctx.fillStyle='#8f9aa6';ctx.textAlign='center';
  const hc=(typeof navigator!=='undefined'&&navigator.hardwareConcurrency)||'?';
  ctx.fillText('当前 '+Math.round(fpsShow)+' FPS · 特效'+(perfDrop?'降级'+perfDrop:'正常')+' · '+(GPUN||'GPU 加速'),W/2,y+328*S);
  ctx.fillText('线程：地形×'+GWP.length+' · 背景'+(BGW&&SAVE.mt!==false?'独立线程':'主线程')+' · '+hc+' 核',W/2,y+344*S);
  ctx.fillText('版本 v'+HCI.ver+' · '+(UPD.msg||(updUrl()?'未检查更新':'未配置更新地址')),W/2,y+360*S);
  button('setclose','完成',x+pw/2-70*S,y+ph-40*S,140*S,32*S,{fs:16*S});
}
function drawOver(){
  const dk=(performance.now()-deathT0)/1000;
  if(dk<1.5){
    UI=[];UI.push({id:'skipdeath',x:0,y:0,w:W+SAL+SAR,h:H});
    ctx.globalAlpha=.5+.4*Math.sin(performance.now()/260);txt('点击跳过',W/2,H*.9,13*S,'#cfd6dd','center');ctx.globalAlpha=1;
    return;
  }
  const a=Math.min(1,(dk-1.5)/.35);
  ctx.globalAlpha=a*.78;ctx.fillStyle='#000';ctx.fillRect(-SAL,0,W+SAL+SAR,H);ctx.globalAlpha=1;
  const pw=420*S,ph=300*S,x=(W-pw)/2,y=(H-ph)/2+(1-a)*14*S;
  ctx.save();ctx.globalAlpha=a;
  panel(x,y,pw,ph,20*S);
  txt(fuel<=0?'⛽ 油耗尽了!':'💥 翻车了!',W/2,y+52*S,32*S,'#ffcc80','center');
  txt('距离  '+(dist|0)+' m'+(dist>=SAVE.best&&dist>1?'  🏆新纪录':''),W/2,y+96*S,20*S,'#fff','center');
  txt('金币  '+got+' × 10 = '+got*10,W/2,y+128*S,20*S,'#ffe082','center');
  txt('距离+特技+关卡奖励  +'+(Math.floor(dist)+flipBonus+airBonus+cpBonus),W/2,y+158*S,20*S,'#ffe082','center');
  txt('本局收入  +'+paid,W/2,y+194*S,26*S,'#a5d6a7','center');
  txt('余额  '+SAVE.coins,W/2,y+222*S,16*S,'#b0c4de','center');
  txt(STG.n+' 进度 '+Math.min(100,Math.floor(dist/goal()*100))+'%   '+starStr(starsOf(STG.n,goal())),W/2,y+248*S,15*S,'#ffd66b','center');
  ctx.restore();
  button('garage','🔧 车库',x+20*S,y+ph-60*S,(pw-60*S)/2,46*S,{fs:20*S,c1:'#5aa9ff',alpha:a});
  button('retry','↻ 再来一局',x+40*S+(pw-60*S)/2,y+ph-60*S,(pw-60*S)/2,46*S,{fs:20*S,alpha:a});
}

function drawFade(){
  const k=(performance.now()-fadeT0)/fadeDur;if(k>=1||k<0)return;
  const hold=.16,t=k<hold?0:(k-hold)/(1-hold),a=1-(t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2);
  ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=a;ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);ctx.globalAlpha=1;
}
function draw(){
  { const nd=performance.now();fdt=Math.min(.05,(nd-lastD)/1000);lastD=nd }
  UI=[];
  ctx.setTransform(1,0,0,1,0,0);
  if(state==='splash'){withSafe(drawSplash);drawFade();return}
  if(state==='garage'){withSafe(drawGarage);drawFade();if(CF&&!showSet)withSafe(drawConfirm);else if(UPD.ready&&UPD.avail&&!UPD.dismissed&&!showSet)withSafe(drawUpdate);if(showSet)withSafe(drawSettings);return}
  const sc0=S*0.95;
  const dk=state==='over'?(performance.now()-deathT0)/1000:0,ez=state==='over'?(1-Math.pow(1-Math.min(1,dk/0.9),3)):0,zoom=(1+1.25*ez)*(state==='over'?1:1+.1*Math.pow(1-Math.min(1,(performance.now()-fadeT0)/1800),3)),sc=sc0*zoom,ax=W*(.35+.15*ez),ay=H*(.58-.08*ez);
  renderBG(sc0);
  const sx=shake?(Math.random()-.5)*shake*DPR:0,sy=shake?(Math.random()-.5)*shake*DPR:0;
  ctx.setTransform(sc,0,0,sc,ax-cam.x*sc+sx,ay-cam.y*sc+sy);
  const x0=cam.x-ax/sc-30,x1=x0+W/sc+80;
  drawTerrain(x0,x1,sc);
  const t=performance.now()/300;
  for(let i=Math.floor(x0/260);i<=Math.floor(x1/260)+1;i++){
    if(i<2||taken.has(i))continue;
    const px=i*260+hash(i)*60,py=ground(px)-72;
    i%11===0?drawFuelCan(px,py):(EXPW.kind(i)?EXPW.draw(EXPW.kind(i),px,py,t+i):drawCoin(px,py,t+i));
  }
  drawShadow();
  drawTrail();
  drawCar();
  drawParts();
  if(state==='over'){
    const h=rot(HEAD),hx=car.x+h[0],hy=car.y+h[1],T2=performance.now()/1000;
    ctx.globalAlpha=Math.min(1,ez*1.2);ctx.fillStyle='#ffd54f';ctx.strokeStyle='rgba(0,0,0,.5)';ctx.lineWidth=.8;
    for(let i=0;i<3;i++){const an=T2*4+i*2.094,sx2=hx+Math.cos(an)*17,sy2=hy-20+Math.sin(an)*5;ctx.beginPath();for(let k=0;k<8;k++){const r2=k%2?2:5.5,aa=k*Math.PI/4;ctx.lineTo(sx2+Math.cos(aa)*r2,sy2+Math.sin(aa)*r2)}ctx.closePath();ctx.fill();ctx.stroke()}
    ctx.globalAlpha=1;
  }
  ctx.setTransform(1,0,0,1,0,0);
  // 速度线
  const sp=Math.hypot(car.vx,car.vy);
  if(state==='play'&&sp>500){
    ctx.strokeStyle=`rgba(255,255,255,${Math.min(.35,(sp-500)/1200)})`;ctx.lineWidth=1.5*DPR;ctx.beginPath();
    for(let i=0;i<14;i++){const y=hash(i+Math.floor(performance.now()/90))*H,x=(hash(i*3+Math.floor(performance.now()/60))*W);ctx.moveTo(x,y);ctx.lineTo(x-90*S,y)}
    ctx.stroke();
  }
  mbPass(sp);
  if(state==='over'){
    const rg=ctx.createRadialGradient(W/2,H/2,H*.25,W/2,H/2,H*.95);rg.addColorStop(0,'rgba(120,0,0,0)');rg.addColorStop(1,`rgba(150,0,0,${.5*ez})`);ctx.fillStyle=rg;ctx.fillRect(0,0,W,H);
    const bh=H*.09*ez;ctx.fillStyle='#000';ctx.fillRect(0,0,W,bh);ctx.fillRect(0,H-bh,W,bh);
  }
  if(QE()>1)drawOverlay();
  if(flash>.05){ctx.fillStyle=`rgba(255,255,255,${flash*.6})`;ctx.fillRect(0,0,W,H)}
  if(state!=='over')withSafe(()=>{drawHUD();drawPops()});
  if(state==='ready')withSafe(()=>{txt('按住「油门」出发',W/2,H*.3,30*S,'#fff','center');button('back','← 车库',W/2-60*S,H*.34,120*S,38*S,{fs:16*S,c1:'#5aa9ff'})});
  if(state==='over')withSafe(drawOver);
  if(showSet)withSafe(drawSettings);
  drawFade();
}

/* ---------- 输入 ---------- */
function hitUI(cx,cy){
  for(const b of UI)if(cx>=b.x&&cx<=b.x+b.w&&cy>=b.y&&cy<=b.y+b.h){pressId=b.id;pressT=performance.now();act(b.id);return true}
  return false;
}
var CF=null;
function ask(name,cost,fn){CF={name,cost,fn,t:performance.now()}}
function drawConfirm(){
  UI=[];ctx.fillStyle='rgba(0,0,0,.65)';ctx.fillRect(-SAL,0,W+SAL+SAR,H);
  const pw=400*S,ph=200*S,x=(W-pw)/2,y=(H-ph)/2;panel(x,y,pw,ph,14*S);
  txt('确认购买',W/2,y+36*S,20*S,'#ffd66b','center');
  txt(CF.name,W/2,y+72*S,18*S,'#f1f4f8','center');
  ctx.font=`500 ${13*S}px ${FONT}`;ctx.fillStyle='#cfd6dd';ctx.textAlign='center';
  ctx.fillText('花费 '+CF.cost+' 金币 · 余额 '+SAVE.coins+' → 剩余 '+(SAVE.coins-CF.cost),W/2,y+100*S);
  button('cf_ok','确认购买',x+20*S,y+ph-60*S,(pw-60*S)/2,42*S,{fs:16*S,c1:'#7ad95a'});
  button('cf_no','取消',x+40*S+(pw-60*S)/2,y+ph-60*S,(pw-60*S)/2,42*S,{fs:16*S});
}
function act(id){
  initAudio();
  if(id==='cf_ok'){if(CF&&performance.now()-CF.t>350){const f=CF.fn,c=CF.cost;CF=null;if(SAVE.coins>=c)f()}return}
  if(id==='cf_no'){CF=null;return}
  if(id==='skipdeath'){deathT0=performance.now()-3000;return}
  if(id==='start'){state='garage';fadeT0=performance.now();fadeDur=800;return}
  if(id!=='go'&&id!=='retry')blip(820,560,.05,'square',.05);
  if(id.startsWith('tab_')){gTab=+id.slice(4);return}
  if(id==='vprev'||id==='vnext'){pvIdx=(pvIdx+(id==='vnext'?1:-1)+VEHS.length)%VEHS.length;return}
  if(id==='vact'){return act('veh_'+pvIdx)}
  if(id==='fs1'){enterFS();return}
  if(id.startsWith('pv_')){pvIdx=+id.slice(3);return}
  if(id.startsWith('veh_')){pvIdx=+id.slice(4);const vh=VEHS[pvIdx];
    if(SAVE.vehOwned.includes(vh.id)){SAVE.veh=vh.id;applyVeh();save()}
    else if(SAVE.coins>=vh.cost){ask('车辆「'+vh.name+'」',vh.cost,()=>{SAVE.coins-=vh.cost;SAVE.vehOwned.push(vh.id);SAVE.veh=vh.id;applyVeh();save();blip(500,1200,0.25,'triangle',0.2)})}
    else blip(200,120,0.15,'square',0.1);return}
  if(id.startsWith('liv_')){const i=+id.slice(4);
    if(SAVE.livOwned.includes(i)){SAVE.livery=i;save()}
    else if(SAVE.coins>=LCOST){ask('涂装「'+LIVS[i]+'」',LCOST,()=>{SAVE.coins-=LCOST;SAVE.livOwned.push(i);SAVE.livery=i;save();blip(500,1200,0.2,'triangle',0.2)})}
    else blip(200,120,0.15,'square',0.1);return}
  if(id.startsWith('rim_')){const i=+id.slice(4);
    if(SAVE.rimOwned.includes(i)){SAVE.rim=i;save()}
    else if(SAVE.coins>=RCOST){ask('轮毂「'+RIMS[i][1]+'」',RCOST,()=>{SAVE.coins-=RCOST;SAVE.rimOwned.push(i);SAVE.rim=i;save();blip(500,1200,0.2,'triangle',0.2)})}
    else blip(200,120,0.15,'square',0.1);return}
  if(id.startsWith('pg_')){const pg=Math.ceil(UPS.length/4);upPage=(upPage+(id==='pg_1'?1:-1)+pg)%pg;return}
  if(id==='local'){showFilePicker();UPD.msg='请选择更新包文件';return}
  if(id==='chk'){checkUpdate(true);return}
  if(id==='url'){showInputDialog('更新地址','填写 version.json 的 https 链接（留空则清除）',updUrl(),v=>{localStorage.hc_url=v.trim();UPD.msg=v.trim()?'已保存，检查中…':'已清除';checkUpdate(true)});return}
  if(id==='upd_now'){applyUpdate();return}
  if(id==='upd_later'){UPD.dismissed=true;return}
  if(id==='mt1'||id==='mt0'){SAVE.mt=id==='mt1';save();if(SAVE.mt)initBGW();return}
  if(id==='saveMenu'){showSaveDialog();return}
  if(id==='audMenu'||id==='aud'){showAudioDialog();return}
  if(id==='bgm1'||id==='bgm0'){SAVE.bgm=id==='bgm1';save();return}
  if(id==='sfx1'||id==='sfx0'){SAVE.sfx=id==='sfx1';save();return}
  if(id.length===3&&id.startsWith('mb')){SAVE.mb=+id[2];mbOn=false;save();return}
  if(id==='set'){showSet=true;gas=brake=0;tpts={};return}
  if(id==='setclose'){showSet=false;save();return}
  if(id.length===2&&id[0]==='q'){SAVE.q=+id[1];perfDrop=0;save();resize();return}
  if(id[0]==='f'){SAVE.fps=+id.slice(1);save();return}
  if(id.startsWith('stg_')){
    const i=+id.slice(4),st=STAGES[i];
    if(SAVE.stOwned.includes(i)){SAVE.stage=i;STG=st;resetGround();idle(warm);save();blip(600,900,0.1,'triangle',0.12)}
    else if(SAVE.coins>=st.cost){ask('关卡「'+st.n+'」',st.cost,()=>{SAVE.coins-=st.cost;SAVE.stOwned.push(i);SAVE.stage=i;STG=st;resetGround();idle(warm);save();blip(500,1200,0.2,'triangle',0.2)})}
    else blip(200,120,0.15,'square',0.1);
    return;
  }
  if(id==='go'||id==='retry'){reset()}
  else if(id==='garage'||id==='back'){state='garage';pvIdx=Math.max(0,VEHS.findIndex(v=>v.id===SAVE.veh));car={x:0,y:0,a:0,wr:[0,0]};engineSound(0,0,false)}
  else if(id==='mute'||id==='mute2'){SAVE.mute=!SAVE.mute;save()}
  else if(id.startsWith('col_')){
    const i=+id.slice(4);
    if(SAVE.owned.includes(i)){SAVE.color=i;save();blip(600,900,0.1,'triangle',0.12)}
    else if(SAVE.coins>=CCOST){ask('车漆「'+COLORS[i][3]+'」',CCOST,()=>{SAVE.coins-=CCOST;SAVE.owned.push(i);SAVE.color=i;save();blip(500,1200,0.2,'triangle',0.2)})}
    else blip(200,120,0.15,'square',0.1);
  }
  else if(id.startsWith('part_')){
    const k=id.slice(5);
    if(SAVE.ownedP.includes(k)){SAVE.parts[k]=!SAVE.parts[k];save();blip(600,900,0.1,'triangle',0.12)}
    else if(SAVE.coins>=PCOST){ask('配件「'+(PARTS.find(p=>p[0]===k)||[0,k])[1]+'」',PCOST,()=>{SAVE.coins-=PCOST;SAVE.ownedP.push(k);SAVE.parts[k]=true;save();blip(500,1200,0.2,'triangle',0.2)})}
    else blip(200,120,0.15,'square',0.1);
  }
  else if(id.startsWith('up_')){
    const k=id.slice(3),lv=SAVE.up[k],c=costFor(k,lv);
    if(lv<MAXLV&&SAVE.coins>=c){ask((UPS.find(u=>u.id===k)||{name:k}).name+' 升到 Lv'+(lv+1),c,()=>{SAVE.coins-=c;SAVE.up[k]++;save();blip(500,1200,0.2,'triangle',0.2)})}
    else blip(200,120,0.15,'square',0.1);
  }
}
const GAMING=()=>state==='play'||state==='ready';
function pedals(list){
  gas=brake=0;nos=0;
  for(const p of list){
    if(nitroR&&p.x>=nitroR.x&&p.x<=nitroR.x+nitroR.w&&p.y>=nitroR.y&&p.y<=nitroR.y+nitroR.h){nos=1;continue}
    const x=p.x/W;if(x<0.4)brake=1;else if(x>0.6)gas=1}
}
let tpts={};
function tdown(e){
  e.preventDefault();initAudio();if(AC&&AC.state==='suspended')AC.resume();
  for(const t of e.changedTouches){
    const {x,y}=mapPt(t.clientX,t.clientY);
    if(hitUI(x,y)||showSet)continue;
    tpts[t.identifier]={x,y};
  }
  if(GAMING())pedals(Object.values(tpts));
}
function tmove(e){e.preventDefault();for(const t of e.touches)if(tpts[t.identifier]){tpts[t.identifier]=mapPt(t.clientX,t.clientY)}if(GAMING())pedals(Object.values(tpts))}
function tup(e){e.preventDefault();for(const t of e.changedTouches)delete tpts[t.identifier];pedals(Object.values(tpts))}
cv.addEventListener('touchstart',tdown,{passive:false});
cv.addEventListener('touchmove',tmove,{passive:false});
cv.addEventListener('touchend',tup,{passive:false});
cv.addEventListener('touchcancel',tup,{passive:false});
cv.addEventListener('mousedown',e=>{initAudio();const {x,y}=mapPt(e.clientX,e.clientY);if(hitUI(x,y)||showSet)return;tpts.m={x,y};pedals([tpts.m])});
addEventListener('mouseup',()=>{delete tpts.m;pedals([])});
const key={};
addEventListener('keydown',e=>{
  initAudio();
  if(e.key==='ArrowRight'||e.key==='d')gas=1;
  if(e.key==='ArrowLeft'||e.key==='a')brake=1;
  if(e.key==='Shift'||e.key==='n'||e.key==='ArrowUp')nos=1;
  if((e.key===' '||e.key==='Enter')&&state==='over')reset();
});
addEventListener('keyup',e=>{if(e.key==='Shift'||e.key==='n'||e.key==='ArrowUp')nos=0;if(e.key==='ArrowRight'||e.key==='d')gas=0;if(e.key==='ArrowLeft'||e.key==='a')brake=0});
document.addEventListener('visibilitychange',()=>{if(AC){if(document.hidden){engineSound(0,0,false);AC.suspend()}else AC.resume()}});

car={x:0,y:0,a:0,wr:[0,0]};
/* ---------- 热更新 ---------- */
const HCI=window.HC||{ver:'dev',builtin:'dev',defaultUrl:''};
const UPD={msg:'',busy:false,ready:false,avail:null,dismissed:false};
var okFrames=0;
function updUrl(){return (localStorage.hc_url||HCI.defaultUrl||'').trim()}
function cmpv(a,b){a=String(a).split('.');b=String(b).split('.');for(let i=0;i<4;i++){const x=+a[i]||0,y=+b[i]||0;if(x!==y)return x>y?1:-1}return 0}
async function sha256(t){const d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return [...new Uint8Array(d)].map(b=>b.toString(16).padStart(2,'0')).join('')}
function fetchT(u,o,ms){const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);return fetch(u,Object.assign({},o,{signal:c.signal})).finally(()=>clearTimeout(t))}
async function checkUpdate(manual){
  const base=updUrl();
  if(!base){if(manual)UPD.msg='未配置更新地址';return}
  if(UPD.busy)return;
  UPD.busy=true;if(manual)UPD.msg='检查中…';
  try{
    const r=await fetchT(base+(base.includes('?')?'&':'?')+'t='+Date.now(),{cache:'no-store'},15000);
    if(!r.ok)throw new Error('HTTP '+r.status);
    const mf=await r.json();
    if(!mf||!mf.version)throw new Error('清单无效');
    if(cmpv(mf.version,HCI.ver)<=0){UPD.msg='已是最新 v'+HCI.ver;return}
    let bad=[];try{bad=JSON.parse(localStorage.hc_bad||'[]')}catch(e){}
    if(bad.includes(mf.version)){UPD.msg='v'+mf.version+' 曾启动失败，已跳过';return}
    if(UPD.ready&&UPD.avail&&UPD.avail.ver===mf.version){UPD.msg='v'+mf.version+' 已下载，重启生效';UPD.dismissed=false;return}
    UPD.msg='下载 v'+mf.version+'…';
    const u=new URL(mf.js||'game.js',new URL(base,location.href)).href;
    const r2=await fetchT(u+(u.includes('?')?'&':'?')+'v='+encodeURIComponent(mf.version),{cache:'no-store'},45000);
    if(!r2.ok)throw new Error('下载失败 HTTP '+r2.status);
    const code=await r2.text();
    if(mf.sha256&&(await sha256(code))!==String(mf.sha256).toLowerCase())throw new Error('文件校验失败');
    try{new Function(code)}catch(e){if(e instanceof SyntaxError)throw e}
    localStorage.setItem('hc_upd',JSON.stringify({ver:mf.version,src:code,notes:mf.notes||'',ts:Date.now()}));
    UPD.avail={ver:mf.version,notes:mf.notes||'',force:!!mf.force};UPD.ready=true;UPD.dismissed=false;
    UPD.msg='v'+mf.version+' 已下载，重启生效';
  }catch(e){UPD.msg='更新失败：'+((e&&e.name==='AbortError')?'网络超时':((e&&e.message)||e))}
  finally{UPD.busy=false}
}
function applyUpdate(){save();location.reload()}
function wrapText(t,w){const out=[];let cur='';for(const ch of String(t)){if(ch==='\n'){out.push(cur);cur='';continue}if(((ctx.measureText(cur+ch)||{width:0}).width)>w){out.push(cur);cur=ch}else cur+=ch}if(cur)out.push(cur);return out}
function drawUpdate(){
  UI=[];ctx.fillStyle='rgba(0,0,0,.65)';ctx.fillRect(-SAL,0,W+SAL+SAR,H);
  const pw=420*S,ph=230*S,x=(W-pw)/2,y=(H-ph)/2;panel(x,y,pw,ph,14*S);
  txt('发现新版本 v'+UPD.avail.ver,W/2,y+40*S,22*S,'#ffd66b','center');
  ctx.font=`500 ${13*S}px ${FONT}`;ctx.fillStyle='#cfd6dd';ctx.textAlign='center';
  wrapText(UPD.avail.notes||'性能与体验优化',pw-40*S).slice(0,5).forEach((l,i)=>ctx.fillText(l,W/2,y+74*S+i*20*S));
  button('upd_now','立即更新',x+20*S,y+ph-56*S,UPD.avail.force?pw-40*S:(pw-60*S)/2,40*S,{fs:17*S,c1:'#7ad95a'});
  if(!UPD.avail.force)button('upd_later','稍后',x+40*S+(pw-60*S)/2,y+ph-56*S,(pw-60*S)/2,40*S,{fs:17*S});
}
var pendFile=false;
function nextVer(v){const a=String(v).split('.').map(n=>+n||0);while(a.length<3)a.push(0);a[2]++;return a.join('.')}
async function importLocal(file){
  try{
    const code=await file.text();
    if(code.length<2000||!/requestAnimationFrame/.test(code))throw new Error('不是有效的游戏更新包');
    const mv=code.match(/HC-VERSION:\s*([0-9]+(?:\.[0-9]+)*)/);
    let ver=mv&&mv[1];
    if(!ver)throw new Error('更新包缺少版本号（文件开头应有 HC-VERSION 注释）')
    ver=String(ver).trim();
    if(cmpv(ver,HCI.ver)<=0)throw new Error('v'+ver+' 不高于当前 v'+HCI.ver);
    try{new Function(code)}catch(e){if(e instanceof SyntaxError)throw e}
    const mn=code.match(/HC-NOTES:\s*(.*)/),notes=mn?mn[1].trim():'本地更新包';
    try{const bad=JSON.parse(localStorage.hc_bad||'[]').filter(x=>x!==ver);localStorage.setItem('hc_bad',JSON.stringify(bad))}catch(e){}
    localStorage.setItem('hc_upd',JSON.stringify({ver,src:code,notes,ts:Date.now()}));
    UPD.avail={ver,notes,force:false};UPD.ready=true;UPD.dismissed=false;UPD.msg='已导入 v'+ver+'，重启生效';
    showSet=false;
  }catch(e){UPD.msg='导入失败：'+((e&&e.message)||e)}
}
let ovl=null;
function hideFilePicker(){if(ovl){try{ovl.remove()}catch(e){}ovl=null}}
function domOverlay(inner){
  hideFilePicker();
  const por=innerHeight>innerWidth,d=document.createElement('div');
  d.style.cssText='position:fixed;left:0;top:0;'+(por?`width:${innerHeight}px;height:${innerWidth}px;transform-origin:0 0;transform:translateX(${innerWidth}px) rotate(90deg);`:'width:100vw;height:100vh;')+'display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.72);z-index:99;font-family:-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;touch-action:manipulation;-webkit-user-select:text;user-select:text';
  d.innerHTML='<div style="width:min(440px,84%);max-height:92%;overflow:auto;background:#161b22;border:1px solid rgba(255,255,255,.2);border-radius:14px;padding:16px 20px;color:#f1f4f8;text-align:center;box-sizing:border-box">'+inner+'</div>';
  if(d.addEventListener)['touchstart','touchend','click','mousedown','mouseup'].forEach(ev=>d.addEventListener(ev,e=>e.stopPropagation()));
  document.body.appendChild(d);ovl=d;return d;
}
const BTN='display:block;padding:12px;border-radius:10px;font-size:16px;font-weight:700;margin-top:10px;';
const TXTF='width:100%;box-sizing:border-box;background:#0d1117;color:#e6edf3;border:1px solid #444c56;border-radius:8px;font-size:14px;-webkit-user-select:text;user-select:text;';
function exitFS(){try{if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen()}catch(e){}}
function showFilePicker(){
  exitFS();
  const d=domOverlay('<div style="font-size:18px;font-weight:600;margin-bottom:6px">选择更新包</div><div style="font-size:13px;color:#8f9aa6;margin-bottom:10px;line-height:1.5">点下方按钮，在手机“下载”或“文件”目录里选择 hc-update-x.x.x.js</div><label style="position:relative;overflow:hidden;background:#ffb300;color:#2b1a00;'+BTN+'">选择文件<input type="file" style="position:absolute;left:0;top:0;width:100%;height:100%;opacity:0;font-size:100px;cursor:pointer"></label><div data-paste="1" style="background:#2d6cdf;color:#fff;'+BTN+'">粘贴代码导入（选不了文件时用）</div><div data-cancel="1" style="background:#333b45;'+BTN+'">取消</div>');
  const inp=d.querySelector('input');
  inp.onchange=()=>{const f=inp.files&&inp.files[0];hideFilePicker();if(f)importLocal(f)};
  d.querySelector('[data-paste]').onclick=showPasteBox;
  d.querySelector('[data-cancel]').onclick=hideFilePicker;
}
function showPasteBox(){
  const d=domOverlay('<div style="font-size:18px;font-weight:600;margin-bottom:6px">粘贴更新代码</div><div style="font-size:12px;color:#8f9aa6;margin-bottom:8px;line-height:1.5">用文本查看器打开 hc-update 文件，全选复制，粘贴到下面</div><textarea style="'+TXTF+'height:84px" placeholder="在这里粘贴"></textarea><div data-ok="1" style="background:#ffb300;color:#2b1a00;'+BTN+'">导入</div><div data-cancel="1" style="background:#333b45;'+BTN+'">取消</div>');
  const ta=d.querySelector('textarea');
  d.querySelector('[data-ok]').onclick=()=>{const t=ta.value;hideFilePicker();importLocal({text:async()=>t})};
  d.querySelector('[data-cancel]').onclick=hideFilePicker;
}
function onSaveRestored(){try{applyVeh();STG=STAGES[SAVE.stage]||STAGES[0];resetGround();pvIdx=Math.max(0,VEHS.findIndex(v=>v.id===SAVE.veh));carSprites.clear();applyAudio(true)}catch(e){}}
function saveCode(){return 'HCSAVE1:'+btoa(unescape(encodeURIComponent(JSON.stringify(SAVE))))}
function parseSaveCode(t){
  t=String(t).trim();let j=t;
  if(t.startsWith('HCSAVE1:'))j=decodeURIComponent(escape(atob(t.slice(8))));
  const o=JSON.parse(j);
  if(!o||typeof o.coins!=='number'||!o.up)throw new Error('不是有效的存档');
  return o;
}
function applySave(o){
  Object.assign(SAVE,o);
  SAVE.up=Object.assign({engine:0,tires:0,susp:0,fuel:0,turbo:0,diff:0,nitro:0,brakes:0},SAVE.up);
  SAVE.aud=Object.assign({m:1,bg:.8,fx:1,en:1,eq:0,sp:true},SAVE.aud||{});
  SAVE.stats=Object.assign({runs:0,dist:0,coins:0,flips:0,bs:{}},SAVE.stats||{});
  SAVE.vehOwned=SAVE.vehOwned||['rally'];
  save();onSaveRestored();
}
function showSaveDialog(){
  exitFS();
  const st=SAVE.stats,t=SAVE.ts?new Date(SAVE.ts).toLocaleString():'—';
  const d=domOverlay('<div style="font-size:18px;font-weight:600;margin-bottom:6px">存档管理</div><div style="font-size:12px;color:#8f9aa6;line-height:1.7;text-align:left">金币 '+SAVE.coins+' · 最远 '+SAVE.best+' m<br>总局数 '+st.runs+' · 总里程 '+st.dist+' m · 翻转 '+st.flips+' 次<br>车辆 '+SAVE.vehOwned.length+'/'+VEHS.length+' · 关卡 '+SAVE.stOwned.length+'/'+STAGES.length+'<br>上次保存：'+t+'<br>已自动备份到本机存储和浏览器数据库；更新游戏不会清除存档。换手机或重装前建议导出。</div><div data-copy="1" style="background:#2d6cdf;color:#fff;'+BTN+'">复制存档码</div><div data-file="1" style="background:#2d8f4e;color:#fff;'+BTN+'">保存为文件</div><textarea style="'+TXTF+'height:56px;margin-top:10px" placeholder="粘贴存档码以导入"></textarea><label style="position:relative;overflow:hidden;background:#333b45;'+BTN+'">选择存档文件<input type="file" style="position:absolute;left:0;top:0;width:100%;height:100%;opacity:0;font-size:100px"></label><div data-imp="1" style="background:#ffb300;color:#2b1a00;'+BTN+'">导入存档（覆盖当前）</div><div data-cancel="1" style="background:#333b45;'+BTN+'">关闭</div>');
  const ta=d.querySelector('textarea'),imp=d.querySelector('[data-imp]'),cp=d.querySelector('[data-copy]');
  cp.onclick=async()=>{
    const code=saveCode();let ok=false;
    try{await navigator.clipboard.writeText(code);ok=true}catch(e){}
    if(!ok){try{ta.value=code;ta.select();ok=document.execCommand('copy')}catch(e){}}
    cp.textContent=ok?'已复制 ✓':'复制失败，已填入下方文本框，请手动复制';ta.value=ta.value||code;
  };
  d.querySelector('[data-file]').onclick=()=>{
    try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([saveCode()],{type:'text/plain'}));a.download='hill-racer-save.txt';document.body.appendChild(a);a.click();a.remove()}catch(e){}
  };
  d.querySelector('input').onchange=async()=>{const f=d.querySelector('input').files&&d.querySelector('input').files[0];if(f){ta.value=await f.text();imp.textContent='已读取文件，点此导入'}};
  let armed=false;
  imp.onclick=()=>{
    try{
      const o=parseSaveCode(ta.value);
      if(!armed){armed=true;imp.textContent='将覆盖当前存档（金币 '+o.coins+'），再点一次确认';return}
      applySave(o);hideFilePicker();UPD.msg='存档已导入';
    }catch(e){imp.textContent='导入失败：'+(e.message||e)}
  };
  d.querySelector('[data-cancel]').onclick=hideFilePicker;
}
function showAudioDialog(){
  const a=aud();
  const rw=(label,k)=>'<div style="display:flex;align-items:center;margin:7px 0"><div style="width:76px;text-align:left;font-size:14px">'+label+'</div><input data-k="'+k+'" type="range" min="0" max="100" value="'+Math.round(a[k]*100)+'" style="flex:1;height:28px"><div data-v="'+k+'" style="width:36px;text-align:right;font-size:12px;color:#8f9aa6">'+Math.round(a[k]*100)+'</div></div>';
  const eqn=['标准','低音增强','清晰人声','夜间'];
  const d=domOverlay('<div style="font-size:18px;font-weight:600;margin-bottom:4px">音频设置</div>'+rw('主音量','m')+rw('背景音乐','bg')+rw('音效','fx')+rw('引擎声','en')+'<div style="margin:8px 0 4px;font-size:13px;text-align:left;color:#8f9aa6">音质预设</div><div style="display:flex;gap:6px">'+eqn.map((n,i)=>'<div data-eq="'+i+'" style="flex:1;padding:8px 2px;border-radius:8px;font-size:12px;background:'+(a.eq===i?'#ffb300;color:#2b1a00':'#2c333c')+'">'+n+'</div>').join('')+'</div><div data-sp="1" style="'+BTN+'color:#fff;background:'+(a.sp?'#2d8f4e':'#333b45')+'">3D 空间音效：'+(a.sp?'开':'关')+'</div><div style="font-size:11px;color:#8f9aa6;margin-top:8px;line-height:1.5">音量同时受手机音量键、静音和耳机/蓝牙设备控制；戴耳机时 3D 效果最明显</div><div data-cancel="1" style="background:#333b45;'+BTN+'">完成</div>');
  d.querySelectorAll('input[type=range]').forEach(r=>{
    r.oninput=()=>{const k=r.getAttribute('data-k');aud()[k]=r.value/100;const lb=d.querySelector('[data-v="'+k+'"]');if(lb)lb.textContent=r.value;applyAudio(true)};
    r.onchange=()=>{save();if(r.getAttribute('data-k')==='fx')metalClink()};
  });
  d.querySelectorAll('[data-eq]').forEach(e=>{e.onclick=()=>{aud().eq=+e.getAttribute('data-eq');save();applyAudio(true);showAudioDialog()}});
  d.querySelector('[data-sp]').onclick=()=>{aud().sp=!aud().sp;save();applyAudio(true);showAudioDialog()};
  d.querySelector('[data-cancel]').onclick=()=>{hideFilePicker();save()};
}
function showInputDialog(title,desc,val,onOk){
  exitFS();
  const d=domOverlay('<div style="font-size:18px;font-weight:600;margin-bottom:6px">'+title+'</div><div style="font-size:12px;color:#8f9aa6;margin-bottom:8px;line-height:1.5">'+desc+'</div><input type="text" style="'+TXTF+'padding:10px"><div data-ok="1" style="background:#ffb300;color:#2b1a00;'+BTN+'">确定</div><div data-cancel="1" style="background:#333b45;'+BTN+'">取消</div>');
  const ip=d.querySelector('input');ip.value=val||'';
  d.querySelector('[data-ok]').onclick=()=>{const v=ip.value;hideFilePicker();onOk(v)};
  d.querySelector('[data-cancel]').onclick=hideFilePicker;
}
let fileInp=null;
function openFile(){
  if(!fileInp){
    fileInp=document.createElement('input');fileInp.type='file';fileInp.style.display='none';document.body.appendChild(fileInp);
    fileInp.onchange=()=>{const f=fileInp.files&&fileInp.files[0];fileInp.value='';if(f)importLocal(f)};
  }
  fileInp.click();
}
function fireFile(){if(pendFile){pendFile=false;try{openFile()}catch(e){UPD.msg='无法打开文件选择：'+((e&&e.message)||e)}}}
addEventListener('touchend',fireFile);addEventListener('click',fireFile);
addEventListener('dragover',e=>e.preventDefault());
addEventListener('drop',e=>{e.preventDefault();const f=e.dataTransfer&&e.dataTransfer.files&&e.dataTransfer.files[0];if(f)importLocal(f)});
setTimeout(()=>checkUpdate(false),3000);
setInterval(()=>checkUpdate(false),30*60*1000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkUpdate(false)});
const idle=f=>(window.requestIdleCallback?requestIdleCallback(f,{timeout:1500}):setTimeout(f,300));
function warm(){try{buildTex();buildDeco();carSprite()}catch(e){}}
idle(()=>{try{warm()}catch(e){}try{gpuName()}catch(e){}});
idbGet(d=>{try{if(!d)return;const o=JSON.parse(d);if(o&&typeof o.coins==='number'&&(o.ts||0)>(SAVE.ts||0)){applySave(o);UPD.msg='已从备份恢复存档'}}catch(e){}});
if(SAVE.mt!==false)initBGW();
let last=performance.now(),lastProc=last,prevRaf=0,refEst=0,refDt=1000,winMin=1000,accT=0,accN=0,okT=0,fpsShow=60;
function loop(n){
  requestAnimationFrame(loop);
  if(prevRaf){const rd=n-prevRaf;if(rd>3&&rd<winMin)winMin=rd;if(rd>3){if(!refEst)refEst=rd;else if(rd>refEst*.8&&rd<refEst*1.25)refEst+=(rd-refEst)*.02;else if(rd<refEst*.8)refEst=rd}}
  prevRaf=n;
  const iv=targetIv((state==='garage'||state==='splash'||showSet)?Math.min(SAVE.fps,45):SAVE.fps),el=n-last;
  if(el<iv-1.5)return;
  last=el>iv*2?n:n-(el%iv);
  const raw=n-lastProc;lastProc=n;
  const qd=(refEst>=4&&refEst<40)?Math.max(1,Math.round(raw/refEst))*refEst:raw;
  const rdt=Math.min(0.033,qd/1000);
  let dt=rdt;if(slowT>0){slowT-=rdt;dt=rdt*0.3}
  if(GWP.length&&state!=='garage'&&(frameNo++%12===0))prefetch();
  if(showSet)engineSound(0,0,false);else update(dt);
  draw();
  adapt(raw);
  if(++okFrames===30&&window.__hcOK)window.__hcOK();
}
function targetIv(fps){const t=1000/fps,rr=(refEst>=4&&refEst<40)?refEst:refDt;if(rr>=1000||rr<4)return t;return rr*Math.max(1,Math.round(t/rr))}
function adapt(raw){
  accT+=raw;accN++;
  if(accT<1500)return;
  const avg=accT/accN;fpsShow=1000/avg;accT=0;accN=0;
  if(winMin<refDt)refDt=winMin;winMin=1000;
  if(showSet||state==='garage'||state==='splash')return;
  const ideal=targetIv(SAVE.fps);
  if(avg>ideal*1.25){okT=0;if(perfDrop<2)perfDrop++}
  else if(avg<ideal*1.08){if(++okT>=4){okT=0;if(perfDrop>0)perfDrop--}}
  else okT=0;
}
/* ---------- 扩展内容 v1.1.0：签到 / 任务 / 成就 / 宝箱 / 模式 / 道具 / 天气 / 新关卡 ---------- */
const MODES=[
 {n:'经典赛',d:'标准规则，没有额外限制',mul:1},
 {n:'限时赛',d:'90 秒内尽量跑远，时间到自动结算',mul:1.5},
 {n:'限油赛',d:'油箱容量减半，油桶是关键',mul:1.6},
 {n:'狂热赛',d:'油耗 +60%，金币价值翻倍',mul:1.2}];
const LOGIN=[{c:200},{c:300},{c:400},{c:500,b:1},{c:700},{c:900},{c:2000,b:2}];
const MTPL=[
 {k:'dist',f:'单局行驶 {t} 米',tg:[500,800,1200],rw:[120,200,320]},
 {k:'flip',f:'今日完成 {t} 次空翻',tg:[2,4,7],rw:[100,180,300]},
 {k:'coin',f:'今日收集 {t} 枚金币',tg:[30,60,100],rw:[100,180,300]},
 {k:'air',f:'单次腾空超过 {t} 秒',tg:[1,1.5,2.2],rw:[100,180,300]},
 {k:'runs',f:'今日完成 {t} 局比赛',tg:[3,5,8],rw:[80,150,250]},
 {k:'stg',f:'在「{s}」单局行驶 {t} 米',tg:[400,700,1000],rw:[120,200,320]}];
const ACH=[
 {n:'赛场新人',d:'累计完成比赛',g:()=>SAVE.stats.runs,t:[10,50,200,1000],r:[100,300,800,2000],u:'局'},
 {n:'长途旅行家',d:'累计行驶',g:()=>SAVE.stats.dist,t:[5000,20000,100000,500000],r:[150,400,1200,3000],u:'米'},
 {n:'金币猎人',d:'累计收集金币',g:()=>SAVE.stats.coins,t:[200,1000,5000,20000],r:[100,300,900,2500],u:'枚'},
 {n:'空翻达人',d:'累计空翻',g:()=>SAVE.stats.flips,t:[10,50,200,1000],r:[100,300,900,2500],u:'次'},
 {n:'单局之王',d:'单局最远',g:()=>SAVE.best,t:[1000,2500,5000,10000],r:[150,400,1000,3000],u:'米'},
 {n:'飞天',d:'最长腾空',g:()=>SAVE.stats.airMax||0,t:[1,2,3.5,5],r:[100,300,800,2000],u:'秒'},
 {n:'关卡征服者',d:'通关关卡数',g:()=>Object.values(SAVE.prog||{}).filter(p=>p&&p.done).length,t:[1,2,4,6],r:[200,500,1200,3000],u:'个'},
 {n:'车库收藏家',d:'拥有车辆',g:()=>SAVE.vehOwned.length,t:[2,3,5,6],r:[200,500,1200,3000],u:'辆'}];
const ENG={rally:['sawtooth','square',1],sport:['sawtooth','sawtooth',1.25],muscle:['square','sawtooth',.8],formula:['sawtooth','square',1.5],moto:['square','square',1.3],bus:['triangle','sawtooth',.6]};
const WXN={rain:'下雨 · 抓地↓',snow:'下雪',sand:'沙尘',ash:'火山灰'};
const WXS={草原:['rain',.3],森林:['rain',.45],沙漠:['sand',.4],雪山:['snow',.8],火山:['ash',.6]};
const EXT={
 open:-1,lt:1,auto:false,toast:null,boxMsg:'',mag:0,dbl:0,shd:0,wx:'',tl:90,f0:0,airRun:0,
 E(){const E=SAVE.ext=SAVE.ext||{};E.login=Object.assign({last:'',streak:0,claimed:''},E.login);E.ach=E.ach||{};E.modeBest=E.modeBest||{};E.mode=E.mode|0;E.boxes=E.boxes|0;E.tut=E.tut|0;E.boxDay=E.boxDay||'';return E},
 dk(d){d=d||new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()},
 loginRefresh(){const L=this.E().login,t=this.dk();if(L.last===t)return;const y=this.dk(new Date(Date.now()-864e5));L.streak=(L.last===y)?L.streak+1:1;L.last=t;save()},
 dayRefresh(){const E=this.E(),t=this.dk();if(E.day&&E.day.d===t)return E.day;
  let s=0;for(const ch of t)s=(s*31+ch.charCodeAt(0))>>>0;
  const rnd=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
  const pool=MTPL.slice(),ms=[];
  for(let i=0;i<3;i++){const k=pool.splice(Math.floor(rnd()*pool.length),1)[0],tier=Math.floor(rnd()*3),st=STAGES[Math.floor(rnd()*STAGES.length)].n,tg=k.tg[tier];
   ms.push({k:k.k,t:tg,r:k.rw[tier],p:0,c:false,s:st,txt:k.f.replace('{t}',k.k==='air'?tg.toFixed(1):tg).replace('{s}',st)})}
  E.day={d:t,ms,runs:0,flips:0,coins:0};save();return E.day},
 achNext(a){const c=this.E().ach[a.n]||0;return c},
 canAch(a){const c=this.achNext(a);return c<a.t.length&&a.g()>=a.t[c]},
 dot(){try{const E=this.E(),t=this.dk();this.loginRefresh();
  if(E.login.claimed!==t)return true;
  if(this.dayRefresh().ms.some(m=>!m.c&&m.p>=m.t))return true;
  if(ACH.some(a=>this.canAch(a)))return true;
  if(E.boxDay!==t||E.boxes>0)return true}catch(e){}return false},
 act(id){const E=this.E(),t=this.dk();
  if(id==='x_sc')return;
  if(id==='x_sp'||id==='x_sn'){const n=STAGES.length,si=Math.max(0,STAGES.indexOf(STG));_act('stg_'+((si+(id==='x_sn'?1:-1)+n)%n));return}
  blip(820,560,.05,'square',.05);
  if(id==='x_hub'){this.loginRefresh();this.dayRefresh();this.open=(E.login.claimed!==t)?0:this.lt;return}
  if(id==='x_close'){this.open=-1;return}
  if(id.startsWith('x_tab')){this.open=this.lt=+id.slice(5);return}
  if(id==='x_login'){const L=E.login;if(L.claimed===t)return;const r=LOGIN[((L.streak-1)%7+7)%7];SAVE.coins+=r.c;E.boxes+=r.b||0;L.claimed=t;save();blip(500,1200,.25,'triangle',.2);this.toast={s:'签到成功 +'+r.c+' 金币'+(r.b?' · 宝箱券×'+r.b:''),t:performance.now()};return}
  if(/^x_m[0-9]/.test(id)){const m=this.dayRefresh().ms[+id.slice(3)];if(m&&!m.c&&m.p>=m.t){m.c=true;SAVE.coins+=m.r;save();blip(500,1200,.25,'triangle',.2)}return}
  if(id.startsWith('x_a')){const a=ACH[+id.slice(3)];if(a&&this.canAch(a)){const c=this.achNext(a);E.ach[a.n]=c+1;SAVE.coins+=a.r[c];save();blip(500,1200,.25,'triangle',.2)}return}
  if(id==='x_box'){this.openBox();return}
  if(id.startsWith('x_mode')){E.mode=+id.slice(6);save();return}
 },
 openBox(){const E=this.E(),t=this.dk();
  if(E.boxDay!==t)E.boxDay=t;else if(E.boxes>0)E.boxes--;else if(SAVE.coins>=300)SAVE.coins-=300;else{this.boxMsg='金币不足';return}
  const pick=(own,n)=>{const a=[];for(let i=0;i<n;i++)if(!own.includes(i))a.push(i);return a.length?a[Math.floor(Math.random()*a.length)]:-1};
  const r=Math.random();let msg='';
  const coins=v=>{SAVE.coins+=v;msg='获得 '+v+' 金币'};
  if(r<.5)coins(100+Math.floor(Math.random()*30)*10);
  else if(r<.7)coins(400+Math.floor(Math.random()*50)*10);
  else if(r<.82){const i=pick(SAVE.livOwned,LIVS.length);if(i<0)coins(300);else{SAVE.livOwned.push(i);msg='获得涂装「'+LIVS[i]+'」'}}
  else if(r<.92){const i=pick(SAVE.rimOwned,RIMS.length);if(i<0)coins(300);else{SAVE.rimOwned.push(i);msg='获得轮毂「'+RIMS[i][1]+'」'}}
  else if(r<.98){const i=pick(SAVE.owned,COLORS.length);if(i<0)coins(300);else{SAVE.owned.push(i);msg='获得颜色「'+COLORS[i][3]+'」'}}
  else coins(2000);
  this.boxMsg=msg;save();blip(400,1500,.4,'triangle',.22);this.toast={s:'宝箱：'+msg,t:performance.now()}},
 onReset(){const E=this.E();this.mag=this.dbl=this.shd=0;this.airRun=0;this.f0=SAVE.stats.flips;this.tl=90;
  if(E.mode===2){cap=cap*.5;fuel=cap}
  const wc=WXS[STG.n];this.wx=(wc&&Math.random()<wc[1])?wc[0]:''},
 pre(dt){if(state!=='play')return;
  if(this.mag>0)this.mag=Math.max(0,this.mag-dt);if(this.dbl>0)this.dbl=Math.max(0,this.dbl-dt);
  const m=this.E().mode;
  if(m===3)fuel-=dt*(gas?1.9:.7);
  if(m===1){this.tl-=dt;if(this.tl<=0){this.tl=0;popup('时间到!','','#ffd66b');end('time')}}},
 rescue(){if(this.shd<=0||fuel<=0)return false;this.shd=0;
  car.y=ground(car.x)-(L[0][1]+R+34);car.vy=-380;car.vx=Math.max(car.vx,240);car.w=0;car.a=Math.atan(slope(car.x))*.6;car.rotAcc=0;
  popup('护盾抵挡!','车辆已重置','#8fe1ff');blip(300,1000,.3,'triangle',.2);return true},
 afterEnd(){const E=this.E(),D=this.dayRefresh(),m=E.mode,M=MODES[m];
  let extra=0;if(m>0)extra+=Math.floor(paid*(M.mul-1));if(m===3)extra+=got*10;
  if(extra>0){SAVE.coins+=extra;paid+=extra}
  E.modeBest[m]=Math.max(E.modeBest[m]||0,Math.floor(dist));
  D.runs++;D.coins+=got;D.flips+=Math.max(0,SAVE.stats.flips-this.f0);
  const done=[];
  D.ms.forEach(q=>{const was=q.p>=q.t;
   if(q.k==='dist')q.p=Math.max(q.p,Math.floor(dist));
   else if(q.k==='flip')q.p=D.flips;else if(q.k==='coin')q.p=D.coins;else if(q.k==='runs')q.p=D.runs;
   else if(q.k==='air')q.p=Math.max(q.p,+this.airRun.toFixed(1));
   else if(q.k==='stg'&&STG.n===q.s)q.p=Math.max(q.p,Math.floor(dist));
   if(!was&&q.p>=q.t)done.push(q)});
  if(done.length)this.toast={s:'任务完成：'+done[0].txt+(done.length>1?' 等':''),t:performance.now()};
  save()},
 garageBtn(){if(this.open>=0)return;button('x_hub','🎁 活动',326*S,14*S,78*S,30*S,{fs:12*S,c1:'#5aa9ff'});
  if(this.dot()){ctx.fillStyle='#ff3b30';ctx.beginPath();ctx.arc(326*S+74*S,14*S+5*S,5*S,0,7);ctx.fill()}},
 drawAfter(){ctx.setTransform(1,0,0,1,0,0);const st=state;
  if(st==='play'||st==='ready'||st==='over'){this.drawWx();if(st!=='over')withSafe(()=>this.drawHud())}
  if(st==='ready'&&this.E().tut<2)withSafe(()=>this.drawTut());
  if(st==='garage'){
   if(!this.auto){this.auto=true;this.loginRefresh();this.dayRefresh();if(this.E().login.claimed!==this.dk())this.open=0}
   if(this.open>=0&&!showSet&&!CF)withSafe(()=>this.drawHub())}
  if(this.toast&&st!=='splash'){if(performance.now()-this.toast.t<3500)withSafe(()=>this.drawToast());else this.toast=null}},
 drawToast(){ctx.font=`600 ${14*S}px ${FONT}`;const w=ctx.measureText(this.toast.s).width+36*S,x=(W-w)/2,y=10*S;panel(x,y,w,34*S,10*S);txt(this.toast.s,W/2,y+22*S,14*S,'#ffe082','center')},
 drawHud(){const E=this.E(),M=MODES[E.mode],items=[];
  if(E.mode>0)items.push([M.n+(E.mode===1?' '+Math.ceil(this.tl)+'s':''),'#ffd66b']);
  if(this.wx)items.push([WXN[this.wx],'#9ad0ff']);
  if(this.mag>0)items.push(['磁铁 '+Math.ceil(this.mag)+'s','#ff8a80']);
  if(this.dbl>0)items.push(['金币×2 '+Math.ceil(this.dbl)+'s','#ffd54f']);
  if(this.shd>0)items.push(['护盾','#64b5f6']);
  let x=12*S;const y=84*S;ctx.font=`600 ${12*S}px ${FONT}`;
  items.forEach(it=>{const w=ctx.measureText(it[0]).width;panel(x,y,w+16*S,22*S,6*S);txt(it[0],x+8*S,y+16*S,12*S,it[1]);x+=w+22*S})},
 drawTut(){const pw=Math.min(W*.8,460*S),ph=96*S,x=(W-pw)/2,y=H*.2;panel(x,y,pw,ph,12*S);
  txt('操作提示',W/2,y+22*S,15*S,'#ffd66b','center');
  txt('按住屏幕右侧 = 油门，左侧 = 刹车',W/2,y+44*S,12.5*S,'#dfe6ee','center');
  txt('空中：右侧后空翻，左侧前空翻，稳稳落地得金币',W/2,y+63*S,12.5*S,'#dfe6ee','center');
  txt('路上的 磁 / ×2 / 盾 是限时道具，护盾可抵挡一次翻车',W/2,y+82*S,12.5*S,'#dfe6ee','center')},
 drawWx(){const w=this.wx;if(!w)return;const T=performance.now()/1000,n=Math.round([18,34,56][Math.min(2,SAVE.q|0)]*(perfDrop>0?.6:1)),md=(a,m)=>((a%m)+m)%m;
  ctx.save();
  if(w==='rain'){ctx.fillStyle='rgba(20,35,60,.14)';ctx.fillRect(0,0,W,H);ctx.strokeStyle='rgba(205,225,255,.55)';ctx.lineWidth=DPR;ctx.beginPath();
   for(let k=0;k<n*1.5;k++){const x=md(hash(k+1)*W*1.3-T*120*S,W*1.3)-W*.15,y=md(hash(k+77)*H+T*(650+hash(k)*300)*S*.6,H);ctx.moveTo(x,y);ctx.lineTo(x-5*S,y+18*S)}ctx.stroke()}
  else if(w==='snow'||w==='ash'){ctx.fillStyle=w==='snow'?'rgba(255,255,255,.8)':'rgba(255,150,70,.7)';ctx.beginPath();
   if(w==='ash'){ctx.save();ctx.fillStyle='rgba(60,15,8,.16)';ctx.fillRect(0,0,W,H);ctx.restore();ctx.fillStyle='rgba(255,150,70,.7)';ctx.beginPath()}
   for(let k=0;k<n;k++){const r=(1.2+hash(k+5)*2)*S,x=md(hash(k+3)*W+Math.sin(T+k)*20*S+T*30*S,W),y=md(hash(k+9)*H+T*(40+hash(k)*40)*S,H);ctx.moveTo(x+r,y);ctx.arc(x,y,r,0,7)}ctx.fill()}
  else if(w==='sand'){ctx.fillStyle='rgba(214,170,100,.22)';ctx.fillRect(0,0,W,H);ctx.strokeStyle='rgba(240,210,150,.35)';ctx.lineWidth=DPR;ctx.beginPath();
   for(let k=0;k<n;k++){const x=md(hash(k+2)*W*1.3-T*420*S,W*1.3)-W*.15,y=hash(k+8)*H;ctx.moveTo(x,y);ctx.lineTo(x+60*S,y+2*S)}ctx.stroke()}
  ctx.restore()},
 drawHub(){UI=[];ctx.fillStyle='rgba(0,0,0,.72)';ctx.fillRect(-SAL,0,W+SAL+SAR,H);
  const E=this.E(),t=this.dk(),pw=Math.min(W*.94,540*S),ph=Math.min(H*.96,372*S),x=(W-pw)/2,y=(H-ph)/2;panel(x,y,pw,ph,16*S);
  txt('🎁 活动中心',x+22*S,y+34*S,22*S,'#fff');coinIcon(x+pw-118*S,y+27*S,10*S);txt(SAVE.coins+'',x+pw-102*S,y+34*S,18*S,'#ffd66b');
  const names=['签到','任务','成就','宝箱','模式','专精','杯赛'],tw=(pw-44*S-6*4*S)/7;
  names.forEach((nm,i)=>button('x_tab'+i,nm,x+22*S+i*(tw+4*S),y+48*S,tw,30*S,{fs:13*S,c1:this.open===i?'#ffb300':'#59636e'}));
  const cy=y+92*S,o=this.open;
  if(o===0){
   const L=E.login,cur=((L.streak-1)%7+7)%7,got2=L.claimed===t,cw=(pw-44*S-6*5*S)/7;
   txt('连续登录 '+L.streak+' 天',x+22*S,cy+14*S,15*S,'#ffd66b');
   LOGIN.forEach((r,i)=>{const cx=x+22*S+i*(cw+5*S),yy=cy+26*S,h=96*S;
    ctx.fillStyle=i===cur?'rgba(255,179,0,.18)':'rgba(255,255,255,.05)';ctx.strokeStyle=i===cur?'#ffb300':'rgba(255,255,255,.12)';ctx.lineWidth=DPR*(i===cur?2:1);ctx.beginPath();ctx.roundRect(cx,yy,cw,h,8*S);ctx.fill();ctx.stroke();
    txt('第'+(i+1)+'天',cx+cw/2,yy+20*S,12*S,'#9aa6b2','center');
    txt(r.c+'',cx+cw/2,yy+46*S,16*S,'#ffd66b','center');txt('金币',cx+cw/2,yy+62*S,11*S,'#9aa6b2','center');
    if(r.b)txt('+券×'+r.b,cx+cw/2,yy+78*S,11*S,'#8fe1ff','center');
    if(i<cur||(i===cur&&got2))txt('✓',cx+cw/2,yy+90*S,13*S,'#7ad95a','center')});
   button('x_login',got2?'今日已领取':'领取第'+(cur+1)+'天奖励',x+pw/2-110*S,cy+138*S,220*S,38*S,{dis:got2,c1:'#7ad95a',fs:15*S});
   ctx.font=`500 ${11*S}px ${FONT}`;ctx.fillStyle='#8f9aa6';ctx.textAlign='center';ctx.fillText('断签后从第 1 天重新开始；第 4、7 天附赠宝箱券',x+pw/2,cy+196*S)}
  else if(o===1){
   const D=this.dayRefresh();
   D.ms.forEach((m,i)=>{const yy=cy+i*60*S,pr=Math.min(1,m.p/m.t),ok=m.p>=m.t,bw=pw-210*S;
    panel(x+22*S,yy,pw-44*S,54*S,8*S);txt(m.txt,x+34*S,yy+22*S,14*S);
    ctx.fillStyle='rgba(255,255,255,.1)';ctx.fillRect(x+34*S,yy+32*S,bw,8*S);ctx.fillStyle=ok?'#7ad95a':'#ffb300';ctx.fillRect(x+34*S,yy+32*S,bw*pr,8*S);
    txt((m.k==='air'?m.p.toFixed(1):Math.floor(m.p))+'/'+m.t+'   奖励 '+m.r+' 金币',x+34*S+bw+8*S,yy+40*S,11*S,'#9aa6b2');
    button('x_m'+i,m.c?'已领取':ok?'领取':'进行中',x+pw-132*S,yy+11*S,98*S,32*S,{dis:m.c||!ok,c1:'#7ad95a',fs:13*S})});
   ctx.font=`500 ${11*S}px ${FONT}`;ctx.fillStyle='#8f9aa6';ctx.textAlign='center';ctx.fillText('每天 0 点刷新任务',x+pw/2,cy+196*S)}
  else if(o===2){
   const cw=(pw-44*S-8*S)/2;
   ACH.forEach((a,i)=>{const cx=x+22*S+(i%2)*(cw+8*S),yy=cy+Math.floor(i/2)*52*S,c=this.achNext(a),mx=c>=a.t.length,v=a.g(),can=this.canAch(a);
    panel(cx,yy,cw,46*S,8*S);txt(a.n+(mx?'  (已满)':'  '+(c+1)+'/'+a.t.length),cx+10*S,yy+19*S,12.5*S);
    const tg=mx?a.t[a.t.length-1]:a.t[c];txt(a.d+' '+(a.u==='秒'?(+v).toFixed(1):Math.floor(v))+'/'+tg+a.u,cx+10*S,yy+37*S,10.5*S,'#9aa6b2');
    button('x_a'+i,mx?'满':can?'领'+a.r[c]:'未达成',cx+cw-70*S,yy+8*S,62*S,30*S,{dis:!can,c1:'#7ad95a',fs:11*S})})}
  else if(o===3){
   const free=E.boxDay!==t;
   txt('🎁',x+pw*.2,cy+80*S,70*S,'#fff','center');
   txt(free?'今日免费宝箱可开启':'今日免费已用',x+pw*.4,cy+30*S,16*S,free?'#7ad95a':'#9aa6b2');
   txt('宝箱券：'+E.boxes+' 张   ·   金币开启：300',x+pw*.4,cy+54*S,12.5*S,'#cfd6dd');
   txt('可能获得：金币、涂装、轮毂、颜色，小概率 2000 金币大奖',x+pw*.4,cy+76*S,11*S,'#9aa6b2');
   button('x_box',free?'免费开启':E.boxes>0?'使用宝箱券':'花 300 金币开启',x+pw*.4,cy+92*S,200*S,40*S,{dis:!free&&E.boxes<=0&&SAVE.coins<300,c1:'#ffb300',fs:15*S});
   if(this.boxMsg)txt('上次：'+this.boxMsg,x+pw*.4,cy+156*S,14*S,'#ffe082')}
  else if(o===4){
   MODES.forEach((m,i)=>{const yy=cy+i*34*S,on=E.mode===i;
    button('x_mode'+i,m.n+' ×'+m.mul,x+22*S,yy,150*S,30*S,{fs:13*S,c1:on?'#7ad95a':'#59636e'});
    txt(m.d,x+184*S,yy+16*S,12*S,'#dfe6ee');txt('最远 '+(E.modeBest[i]||0)+' m'+(on?' · 已选择':''),x+184*S,yy+32*S,10.5*S,on?'#7ad95a':'#9aa6b2')});
   ctx.font=`500 ${11*S}px ${FONT}`;ctx.fillStyle='#8f9aa6';ctx.textAlign='center';ctx.fillText('选择后，下一局生效；倍率作用于该局结算金币',x+pw/2,cy+216*S)}
  button('x_close','关闭',x+pw/2-70*S,y+ph-46*S,140*S,34*S,{fs:15*S})}
};
const EXPW={
 ek:'',
 kind(i){if(i<4)return '';if(i%17===5)return 'm';if(i%23===9)return 'd';if(i%29===14)return 's';return ''},
 rng(){return EXT.mag>0?340:110},rad(){return EXT.mag>0?200:48},dbl(){return EXT.dbl>0},
 mu(){return EXT.wx==='rain'?.85:EXT.wx==='snow'?.92:1},
 pick(k,px,py){if(k==='m'){EXT.mag=12;popup('磁铁','12 秒内自动吸取金币','#ff8a80')}else if(k==='d'){EXT.dbl=12;popup('金币 ×2','12 秒','#ffd54f')}else{EXT.shd=1;popup('护盾','可抵挡一次翻车','#64b5f6')}
  blip(500,1300,.25,'triangle',.18,px,py);for(let q=0;q<14;q++)parts.push({x:px,y:py,vx:(Math.random()-.5)*380,vy:(Math.random()-.5)*380,l:.6,m:.6,r:3,c:'spark'})},
 draw(k,px,py,t){const y=py+Math.sin(t*2)*3,c=k==='m'?['#ff6b6b','#b71c1c']:k==='d'?['#ffd54f','#ef6c00']:['#64b5f6','#0d47a1'];
  ctx.save();const gr=ctx.createRadialGradient(px-5,y-6,2,px,y,19);gr.addColorStop(0,'#ffffff');gr.addColorStop(.35,c[0]);gr.addColorStop(1,c[1]);
  ctx.fillStyle=gr;ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(px,y,18,0,7);ctx.fill();ctx.stroke();
  ctx.fillStyle='#fff';ctx.font='700 15px '+FONT;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(k==='m'?'磁':k==='d'?'×2':'盾',px,y+1);ctx.textBaseline='alphabetic';ctx.restore()},
 eng(){const k=SAVE.veh;if(this.ek!==k){this.ek=k;const e=ENG[k]||ENG.rally;try{eo1.type=e[0];eo2.type=e[1]}catch(x){}}},
 pm(){return (ENG[SAVE.veh]||ENG.rally)[2]}
};
const _act=act,_reset=reset,_update=update,_end=end,_landing=landing,_draw=draw,_dg=drawGarage;
act=function(id){if(typeof id==='string'&&id.startsWith('x_')){try{initAudio();EXT.act(id)}catch(e){}return}return _act(id)};
reset=function(){_reset();try{EXT.onReset()}catch(e){}};
update=function(dt){const s0=state;try{EXT.pre(dt)}catch(e){}_update(dt);if(s0==='ready'&&state==='play')try{EXT.E().tut++}catch(e){}};
end=function(why){if(state!=='play')return _end(why);if(why!=='time'){let r=false;try{r=EXT.rescue()}catch(e){}if(r)return}_end(why);try{EXT.afterEnd()}catch(e){}};
landing=function(at){_landing(at);if(at>EXT.airRun)EXT.airRun=at};
draw=function(){_draw();try{EXT.drawAfter()}catch(e){}};
drawGarage=function(){_dg();try{EXT.garageBtn()}catch(e){}};

/* ---------- v1.2.0：每日活动 / 幽灵对比 ---------- */
const EV={
 force:-1,names:['抓地强化','大油箱','双倍金币'],
 info(){const d=EXT.dk();let s=0;for(const c of d)s=(s*31+c.charCodeAt(0)+7)>>>0;
  const m=this.force>=0?this.force:s%3;return {d:d,m:m,goal:[800,1000,1200,1500][(s>>>3)%4]}},
 on(){return EXT.E().mode===4},
 reset(){if(!this.on())return;if(this.info().m===1){cap=cap*1.5;fuel=cap}},
 after(){if(!this.on())return;const E=EXT.E(),i=this.info();
  if(Math.floor(dist)<i.goal||(E.ev&&E.ev.d===i.d))return;
  E.ev={d:i.d};SAVE.coins+=500;paid+=500;E.boxes++;save();
  EXT.toast={s:'每日活动达成 +500 金币 · 宝箱券×1',t:performance.now()}},
 hud(){const E=EXT.E(),items=[];
  if(GH.best){const df=Math.floor(dist)-GH.at(GH.t);items.push(['幽灵 '+(df>=0?'领先 ':'落后 ')+Math.abs(Math.round(df))+' m',df>=0?'#7ad95a':'#ff8a80'])}
  if(this.on()){const i=this.info(),done=E.ev&&E.ev.d===i.d;items.push(['活动·'+this.names[i.m]+' '+Math.min(Math.floor(dist),i.goal)+'/'+i.goal+(done?' ✓':''),'#ffd66b'])}
  let y=112*S;ctx.font=`600 ${12*S}px ${FONT}`;
  items.forEach(it=>{const w=ctx.measureText(it[0]).width;panel(12*S,y,w+16*S,22*S,6*S);txt(it[0],20*S,y+16*S,12*S,it[1]);y+=28*S})}
};
const GH={
 cur:[],t:0,acc:0,best:null,
 reset(){this.cur=[];this.t=0;this.acc=0;const E=EXT.E();E.ghost=E.ghost||{};this.best=E.ghost[STG.n]||null},
 tick(dt){if(state!=='play')return;this.t+=dt;this.acc+=dt;while(this.acc>=.5){this.acc-=.5;if(this.cur.length<1200)this.cur.push(Math.floor(dist))}},
 at(t){const b=this.best;if(!b||!b.s||!b.s.length||t<=0)return 0;const f=t/.5;if(f>=b.s.length)return b.d;const k=Math.floor(f),p=k>=1?b.s[k-1]:0;return p+(b.s[k]-p)*(f-k)},
 finish(){const n=Math.floor(dist);if(n<30||this.cur.length<2)return;const E=EXT.E();E.ghost=E.ghost||{};const b=E.ghost[STG.n];
  if(!b||n>b.d){E.ghost[STG.n]={d:n,s:this.cur.slice(0,1200)};save();EXT.toast={s:'新幽灵纪录 '+n+' m',t:performance.now()}}}
};
MODES.push({n:'每日活动',mul:1.3,get d(){const i=EV.info();return '今日'+EV.names[i.m]+'，跑够'+i.goal+'米首次得500金币+宝箱券'}});
const _x_or=EXT.onReset,_x_pre=EXT.pre,_x_ae=EXT.afterEnd,_x_da=EXT.drawAfter,_x_mu=EXPW.mu,_x_db=EXPW.dbl;
EXT.onReset=function(){_x_or.call(EXT);GH.reset();EV.reset()};
EXT.pre=function(dt){_x_pre.call(EXT,dt);GH.tick(dt)};
EXT.afterEnd=function(){_x_ae.call(EXT);EV.after();GH.finish()};
EXT.drawAfter=function(){_x_da.call(EXT);if(state==='play')withSafe(()=>{EV.hud()})};
EXPW.mu=function(){return _x_mu.call(EXPW)*(EV.on()&&EV.info().m===0?1.15:1)};
EXPW.dbl=function(){return _x_db.call(EXPW)||(EV.on()&&EV.info().m===2)};

/* ---------- v1.3.0：车辆专精 ---------- */
const VXD={
 rally:{n:'越野悬挂',d:'悬挂更稳',e:'+5% 悬挂',f:(p,l)=>{p.k*=1+.05*l;p.c*=1+.05*l}},
 sport:{n:'空力套件',d:'极速更高',e:'+3% 极速',f:(p,l)=>{p.vmax*=1+.03*l}},
 muscle:{n:'强化扭矩',d:'驱动力更强',e:'+4% 驱动力',f:(p,l)=>{p.drive*=1+.04*l}},
 formula:{n:'轻量化',d:'空中更灵',e:'+6% 操控',f:(p,l)=>{p.ctl*=1+.06*l;p.im*=1-.03*l}},
 moto:{n:'平衡调校',d:'空中姿态更灵',e:'+8% 操控',f:(p,l)=>{p.ctl*=1+.08*l}},
 bus:{n:'加大油箱',d:'油量更多',e:'+8% 油量',f:(p,l)=>{p.cap*=1+.08*l}}};
const VXP={
 lv(id){const E=EXT.E();E.vx=E.vx||{};return E.vx[id]|0},
 cost(l){return Math.round(400*Math.pow(1.6,l)/10)*10},
 p(p){const d=VXD[SAVE.veh],l=(SAVE.ext&&SAVE.ext.vx&&SAVE.ext.vx[SAVE.veh])|0;if(d&&l>0)d.f(p,l);return p},
 buy(){const id=SAVE.veh,l=this.lv(id),c=this.cost(l);if(l>=5||SAVE.coins<c||!VXD[id])return false;
  SAVE.coins-=c;EXT.E().vx[id]=l+1;save();blip(500,1200,.25,'triangle',.2);
  EXT.toast={s:VXD[id].n+' 升到 Lv'+(l+1),t:performance.now()};return true},
 draw(){const pw=Math.min(W*.94,540*S),ph=Math.min(H*.96,372*S),x=(W-pw)/2,y=(H-ph)/2,cy=y+92*S,id=SAVE.veh,d=VXD[id],l=this.lv(id),v=V();
  txt('当前车辆：'+v.name,x+22*S,cy+16*S,16*S,'#ffd66b');
  if(d){txt('专精：'+d.n+'（'+d.d+'，每级 '+d.e+'）',x+22*S,cy+40*S,12.5*S,'#dfe6ee');
   txt('等级 '+l+'/5',x+22*S,cy+66*S,13*S,'#cfd6dd');
   ctx.fillStyle='rgba(255,255,255,.1)';ctx.fillRect(x+90*S,cy+56*S,160*S,10*S);ctx.fillStyle='#ffb300';ctx.fillRect(x+90*S,cy+56*S,160*S*l/5,10*S);
   button('x_vx',l>=5?'已满级':'升级 '+this.cost(l)+' 金币',x+22*S,cy+78*S,200*S,38*S,{dis:l>=5||SAVE.coins<this.cost(l),c1:'#ffb300',fs:14*S})}
  VEHS.forEach((q,i)=>{if(!SAVE.vehOwned.includes(q.id))return;const dd=VXD[q.id];if(!dd)return;
   txt(q.name+' · '+dd.n+' Lv'+this.lv(q.id),x+22*S+(i%2)*(pw/2-10*S),cy+138*S+Math.floor(i/2)*22*S,12*S,q.id===id?'#7ad95a':'#9aa6b2')});
  txt('在车库切换车辆后，这里显示对应车辆的专精',x+pw/2,cy+208*S,11*S,'#8f9aa6','center')}
};
const _x_act=EXT.act,_x_dh=EXT.drawHub;
EXT.act=function(id){if(id==='x_vx'){VXP.buy();return}return _x_act.call(EXT,id)};
EXT.drawHub=function(){_x_dh.call(EXT);if(EXT.open===5)VXP.draw()};

/* ---------- v1.4.0：杯赛 / 段位 / 冒险赛 ---------- */
const CUPS=[
 {n:'青铜杯',r:[['草原',600],['沙漠',700],['雪山',800]],coin:800,box:1,pt:1},
 {n:'白银杯',r:[['森林',1000],['月球',1100],['沙漠',1300]],coin:1500,box:1,pt:2},
 {n:'黄金杯',r:[['雪山',1500],['火山',1500],['月球',1800]],coin:2500,box:2,pt:3},
 {n:'传奇杯',r:[['火山',2200],['森林',2500],['月球',3000]],coin:5000,box:3,pt:4}];
const RANKS=[[0,'新秀'],[1,'青铜'],[3,'白银'],[6,'黄金'],[10,'传奇']];
const ADV={next:500};
const CUPX={
 d(){const E=EXT.E();E.cupDone=E.cupDone||{};return E.cupDone},
 pts(){const d=this.d();return CUPS.reduce((s,c,i)=>s+(d[i]?c.pt:0),0)},
 rank(){const p=this.pts();let n=RANKS[0][1];for(const r of RANKS)if(p>=r[0])n=r[1];return n},
 unlocked(i){return i===0||!!this.d()[i-1]},
 start(i){const E=EXT.E();if(!CUPS[i]||!this.unlocked(i))return;if(E.cup&&E.cup.id===i)return;E.cup={id:i,r:0};save();EXT.toast={s:'已参加'+CUPS[i].n,t:performance.now()}},
 go(){const c=EXT.E().cup;if(!c)return;const rd=CUPS[c.id].r[c.r];if(!rd)return;const si=STAGES.findIndex(s=>s.n===rd[0]);if(si>=0)_act('stg_'+si);EXT.open=-1},
 after(){const E=EXT.E(),c=E.cup;if(!c)return;const cp=CUPS[c.id],rd=cp.r[c.r];
  if(!rd||STG.n!==rd[0]||Math.floor(dist)<rd[1])return;
  c.r++;
  if(c.r>=cp.r.length){const d=this.d(),first=!d[c.id],rw=first?cp.coin:Math.floor(cp.coin/4);
   SAVE.coins+=rw;paid+=rw;if(first){E.boxes+=cp.box;d[c.id]=1}E.cup=null;save();
   EXT.toast={s:cp.n+'通关 +'+rw+' 金币'+(first?' · 宝箱券×'+cp.box:''),t:performance.now()}}
  else{save();EXT.toast={s:cp.n+' 第 '+c.r+' 轮完成',t:performance.now()}}},
 hud(){const E=EXT.E(),items=[];
  if(E.cup){const cp=CUPS[E.cup.id],rd=cp.r[E.cup.r];if(rd){const ok=STG.n===rd[0];items.push([cp.n+' 第'+(E.cup.r+1)+'轮 '+rd[0]+' '+Math.min(Math.floor(dist),rd[1])+'/'+rd[1]+(ok?'':' (关卡不符)'),ok?'#8fe1ff':'#ff8a80'])}}
  if(E.mode===5)items.push(['冒险 下个补给 '+ADV.next+' m','#ffd66b']);
  let y=168*S;ctx.font=`600 ${12*S}px ${FONT}`;
  items.forEach(it=>{const w=ctx.measureText(it[0]).width;panel(12*S,y,w+16*S,22*S,6*S);txt(it[0],20*S,y+16*S,12*S,it[1]);y+=28*S})},
 draw(){const pw=Math.min(W*.94,540*S),ph=Math.min(H*.96,372*S),x=(W-pw)/2,y=(H-ph)/2,cy=y+92*S,E=EXT.E(),d=this.d(),c=E.cup;
  txt('段位：'+this.rank()+'   积分 '+this.pts()+'/10',x+22*S,cy+14*S,15*S,'#ffd66b');
  CUPS.forEach((cp,i)=>{const yy=cy+26*S+i*34*S,lock=!this.unlocked(i),on=c&&c.id===i;
   txt(cp.n+(d[i]?' ✓':''),x+22*S,yy+14*S,13*S,lock?'#7b8794':'#fff');
   txt(cp.r.map(q=>q[0]+q[1]+'米').join(' · ')+'  奖励 '+cp.coin+(d[i]?'（重打 1/4）':''),x+22*S,yy+29*S,10.5*S,'#9aa6b2');
   button('x_cup'+i,lock?'未解锁':on?'进行中':d[i]?'重打':'参加',x+pw-132*S,yy+2*S,98*S,28*S,{dis:lock||on,c1:'#ffb300',fs:12*S})});
  if(c){const cp=CUPS[c.id],rd=cp.r[c.r];txt(cp.n+' 第 '+(c.r+1)+'/'+cp.r.length+' 轮：'+rd[0]+' 跑够 '+rd[1]+' 米',x+22*S,cy+184*S,13*S,'#7ad95a');
   button('x_cupgo','前往本轮关卡',x+22*S,cy+192*S,160*S,30*S,{c1:'#7ad95a',fs:13*S})}
  else txt('选择一个杯赛参加，按顺序打完 3 轮',x+22*S,cy+190*S,12*S,'#8f9aa6')}
};
MODES.push({n:'冒险赛',mul:1.4,d:'每 500 米有补给点回油，油耗更高，看谁开得远'});
const _x4_act=EXT.act,_x4_dh=EXT.drawHub,_x4_or=EXT.onReset,_x4_pre=EXT.pre,_x4_ae=EXT.afterEnd,_x4_da=EXT.drawAfter;
EXT.act=function(id){if(typeof id==='string'&&id.startsWith('x_cup')){if(id==='x_cupgo')CUPX.go();else CUPX.start(+id.slice(5));return}return _x4_act.call(EXT,id)};
EXT.drawHub=function(){_x4_dh.call(EXT);if(EXT.open===6)CUPX.draw()};
EXT.onReset=function(){_x4_or.call(EXT);ADV.next=500};
EXT.pre=function(dt){_x4_pre.call(EXT,dt);
 if(state==='play'&&EXT.E().mode===5){fuel-=dt*(gas?.8:.25);
  if(dist>=ADV.next){fuel=Math.min(cap,fuel+cap*.4);got+=15;ADV.next+=500;popup('补给点','油量 +40% · 金币 +15','#7ad95a');blip(500,1200,.25,'triangle',.2)}}};
EXT.afterEnd=function(){_x4_ae.call(EXT);CUPX.after()};
EXT.drawAfter=function(){_x4_da.call(EXT);if(state==='play')withSafe(()=>{CUPX.hud()})};

/* ---------- v1.5.0：极光关卡 / 性能优化 ---------- */
STAGES.push({n:'极光',sky:['#0b1233','#1f4e79','#5fd6c6'],mt:['#2b4a7a','#223d66','#1a3254'],fog:'#a8f0e0',top:['#bfe8f2','#e6f8fc','#ffffff'],soil:['#4a6a88','#1f3248'],g:.9,amp:1.1,mu:.6,cost:0,tint:'rgba(120,255,210,.12)'});
GOALS.push(4500);
MUS['极光']={bpm:100,base:64,bass:'sine',lead:'triangle',prog:[[0,0],[-3,0],[-5,1],[-7,0]],pad:.07};
WXS['极光']=['snow',.7];
SAVE.stOwned=STAGES.map((s,i)=>i);
const PERF={
 last:0,acc:0,n:0,bad:0,floor:.65,force:false,
 tick(){const t=performance.now();
  if(this.last){const d=t-this.last;
   if(d<200&&(state==='play'||this.force)){this.acc+=d;this.n++;
    if(this.n>=90){const avg=this.acc/this.n;this.acc=0;this.n=0;
     if(avg>28){this.bad++;
      if(this.bad>=3&&typeof RS==='number'&&RS>this.floor+.01){RS=Math.max(this.floor,+(RS-.1).toFixed(2));this.bad=0;resize();EXT.toast={s:'已自动降低画面分辨率以保持流畅',t:t}}}
     else this.bad=0}}}
  this.last=t},
 trim(){if(parts.length>320)parts.splice(0,parts.length-320);if(skids.length>240)skids.splice(0,skids.length-240)}
};
const _x5_e=EXT.E,_x5_ok=new WeakSet();
EXT.E=function(){const s=SAVE.ext;if(s&&_x5_ok.has(s))return s;const r=_x5_e.call(EXT);_x5_ok.add(r);return r};
const _x5_dot=EXT.dot;let _x5_dc=-1e9,_x5_dv=false;
EXT.dot=function(){const n=performance.now();if(n-_x5_dc>400){_x5_dc=n;_x5_dv=_x5_dot.call(EXT)}return _x5_dv};
const _x5_up=update,_x5_dr=draw;
update=function(dt){_x5_up(dt);PERF.trim()};
draw=function(){_x5_dr();PERF.tick()};

/* ---------- v1.5.2：皮卡 / 各车专属起步音 / 引擎音重调 / 车辆界面只显示车名 ---------- */
const PICKUP={id:'pickup',name:'皮卡',cost:2800,L:[[-50,22],[50,22]],R:21,HEAD:[-10,-36],dm:1.1,vm:.95,km:1.05,im:1.3,ro:0,fx:0,fy:0,rx:0,ry:0,ho:0,ex:[-82,12],hl:[78,-2],tl:[-76,-2],hd:[6,10],hr:8,info:'',lb:[-76,-32,80,22],wins:[[[-20,-14],[-16,-29],[4,-29],[17,-14]]],skip:['wing','rack','scoop','lip','carbon','diffuser','lightbar']};
if(!VEHS.some(q=>q.id==='pickup'))VEHS.push(PICKUP);
VEHS.forEach(function(q){q.info=''});
VXD.pickup={n:'加固货斗',d:'油量更多',e:'+6% 油量',f:(p,l)=>{p.cap*=1+.06*l}};
ENG.sport=['sawtooth','sawtooth',1.35];
ENG.muscle=['square','sawtooth',.72];
ENG.formula=['sawtooth','square',1.7];
ENG.moto=['sawtooth','sawtooth',1.6];
ENG.pickup=['triangle','square',.85];
const SFXV={
 rally:[[0,330,392,.10,'square'],[120,392,523,.16,'square']],
 sport:[[0,300,900,.35,'sawtooth']],
 muscle:[[0,140,90,.45,'sawtooth'],[200,120,80,.4,'square']],
 formula:[[0,500,700,.07,'sawtooth'],[90,600,800,.07,'sawtooth'],[180,700,1100,.18,'sawtooth']],
 moto:[[0,180,200,.05,'square'],[70,190,210,.05,'square'],[130,200,230,.05,'square'],[180,210,260,.06,'square'],[225,230,320,.08,'sawtooth'],[270,300,900,.35,'sawtooth']],
 bus:[[0,196,180,.5,'triangle']],
 pickup:[[0,233,208,.22,'square'],[230,294,262,.3,'square']]};
const _x6_rs=reset;
reset=function(){_x6_rs();const a=SFXV[SAVE.veh];if(a)a.forEach(function(n){setTimeout(function(){try{blip(n[1],n[2],n[3],n[4],.12)}catch(e){}},n[0])})};
const _x6_bp=bodyPath;
bodyPath=function(c,id){
 if(id!=='pickup')return _x6_bp(c,id);
 c.beginPath();
 c.moveTo(-76,20);c.lineTo(-76,-6);c.lineTo(-30,-6);c.lineTo(-28,-14);c.lineTo(-22,-32);c.lineTo(8,-32);c.lineTo(24,-12);
 c.lineTo(30,-12);c.lineTo(70,-10);c.quadraticCurveTo(78,-8,80,0);c.lineTo(80,20);c.closePath()};
const _x6_ve=vehExtras;
vehExtras=function(id,v,c1,c2,c3){
 _x6_ve(id,v,c1,c2,c3);
 if(id!=='pickup')return;
 ctx.save();
 ctx.fillStyle='rgba(0,0,0,.28)';ctx.fillRect(-74,-6,44,6);
 ctx.strokeStyle='rgba(0,0,0,.45)';ctx.lineWidth=1.4;ctx.beginPath();
 ctx.moveTo(-6,-14);ctx.lineTo(-6,18);ctx.moveTo(-30,-6);ctx.lineTo(-30,18);ctx.moveTo(-76,2);ctx.lineTo(-30,2);ctx.stroke();
 ctx.fillStyle=c3;ctx.fillRect(-76,-8,46,2);
 ctx.restore()};

requestAnimationFrame(loop);
