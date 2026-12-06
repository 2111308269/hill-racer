const fs=require('fs');
const code=fs.readFileSync(process.argv[2],'utf8');
const G=globalThis,noop=function(){};
const def=(k,v)=>Object.defineProperty(G,k,{value:v,configurable:true,writable:true});
G.tt=1000;G.__errs=[];G.__err=function(e){G.__errs.push(String((e&&e.stack)||e).slice(0,400))};
const ctxFn=new Proxy(function(){},{get(t,p){return p==='addColorStop'?noop:ctxFn},apply(){return ctxFn},set(){return true}});
const cvStub={width:0,height:0,style:{},addEventListener:noop,getBoundingClientRect(){return{left:0,top:0,width:2200,height:1000}},getContext(){return ctxP},toDataURL(){return ''}};
const ctxP=new Proxy(function(){},{get(t,p){if(p==='measureText')return s=>({width:String(s).length*8});if(p==='canvas')return cvStub;if(p==='getImageData'||p==='createImageData')return()=>({data:new Uint8ClampedArray(4)});return ctxFn},set(){return true}});
def('window',G);
def('document',{getElementById:()=>cvStub,createElement:()=>Object.assign({},cvStub,{style:{},appendChild:noop,setAttribute:noop}),querySelector:()=>null,head:{appendChild:noop},body:{appendChild:noop,removeChild:noop,style:{}},documentElement:{style:{}},addEventListener:noop,hidden:false,fullscreenElement:null});
def('innerWidth',2200);def('innerHeight',1000);def('devicePixelRatio',2);def('addEventListener',noop);
def('navigator',{hardwareConcurrency:4,userAgent:'',storage:null});
const store={};
def('localStorage',new Proxy(store,{get(t,p){if(p==='getItem')return k=>t[k]===undefined?null:t[k];if(p==='setItem')return(k,v)=>{t[k]=String(v)};return t[p]},set(t,p,v){t[p]=String(v);return true}}));
def('performance',{now:()=>G.tt});
def('requestAnimationFrame',noop);
def('getComputedStyle',()=>({paddingTop:'0',paddingRight:'0',paddingBottom:'0',paddingLeft:'0'}));
def('matchMedia',()=>({matches:false}));
def('screen',{orientation:{lock:()=>Promise.resolve()}});
def('Image',function(){});def('scrollTo',noop);
const body=String.raw`
;(function(){
 const out=[];
 const L=function(){out.push([].slice.call(arguments).map(function(x){return typeof x==='object'?JSON.stringify(x):String(x)}).join(' '))};
 const chk=function(n,c){out.push((c?'PASS ':'FAIL ')+n);if(!c)__errs.push('check failed: '+n)};
 function frames(n,dt){for(let i=0;i<n;i++){tt+=dt*1000;update(dt);draw()}}
 try{
 act('start');frames(3,.016);
 chk('hub auto open on first garage visit',EXT.open===0&&state==='garage');
 const c0=SAVE.coins;act('x_login');chk('login reward 200',SAVE.coins-c0===200);
 act('x_tab1');frames(2,.016);chk('3 daily missions',SAVE.ext.day.ms.length===3);L('missions',SAVE.ext.day.ms.map(function(m){return m.txt+'|'+m.t+'|'+m.r}));
 act('x_tab2');frames(2,.016);
 act('x_tab3');frames(2,.016);act('x_box');frames(1,.016);chk('box result message',typeof EXT.boxMsg==='string'&&EXT.boxMsg.length>0);L('box',EXT.boxMsg);
 act('x_tab4');frames(2,.016);act('x_mode1');chk('mode select',SAVE.ext.mode===1);act('x_mode0');frames(1,.016);
 act('x_close');frames(2,.016);chk('hub closed',EXT.open===-1);
 const names=[];for(let i=0;i<STAGES.length;i++){names.push(STG.n);act('x_sn');frames(1,.016)}
 L('stages',names.join(','));chk('6 stages incl forest and volcano',names.length===6&&names.indexOf('森林')>=0&&names.indexOf('火山')>=0);
 act('x_sp');chk('prev stage is volcano',STG.n==='火山');frames(2,.016);
 act('go');frames(3,.016);chk('ready after go',state==='ready');const cap0=cap;
 gas=1;frames(60,.016);chk('playing',state==='play');L('dist',Math.round(dist),'wx',EXT.wx);
 const ki={m:-1,d:-1,s:-1};for(let i=4;i<400;i++){const k=EXPW.kind(i);if(k&&i%11!==0&&ki[k]<0)ki[k]=i}
 L('kinds',ki);
 ['m','d','s'].forEach(function(k){const i=ki[k],px=i*260+hash(i)*60,py=ground(px)-72;car.x=px;car.y=py;frames(2,.016)});
 chk('magnet picked',EXT.mag>0);chk('double picked',EXT.dbl>0);chk('shield picked',EXT.shd===1);
 ['rain','snow','sand','ash'].forEach(function(w){EXT.wx=w;frames(2,.016)});
 end();chk('shield rescued crash',state==='play'&&EXT.shd===0);
 frames(3,.016);end();chk('run over',state==='over');L('paid',paid);
 chk('day runs counted',SAVE.ext.day.runs===1);L('progress',SAVE.ext.day.ms.map(function(m){return m.p}));
 frames(5,.016);act('garage');frames(2,.016);
 act('x_hub');frames(2,.016);chk('hub opens manually',EXT.open>=0);act('x_close');
 act('x_hub');act('x_mode1');act('x_close');act('go');frames(2,.016);gas=1;frames(5,.016);EXT.tl=.02;frames(5,.016);chk('timed mode ends',state==='over');
 act('garage');frames(1,.016);
 act('x_hub');act('x_mode2');act('x_close');act('go');frames(2,.016);chk('limited fuel halves tank',Math.abs(cap-cap0*.5)<cap0*.02);
 act('garage');frames(1,.016);
 act('x_hub');act('x_mode3');act('x_close');act('go');frames(2,.016);gas=1;frames(3,.016);const f1=fuel;frames(30,.016);chk('frenzy burns more fuel',(f1-fuel)>2.0);L('drain',(f1-fuel).toFixed(2));
 chk('bus engine pitch',ENG.bus[2]===.6);chk('ext saved',JSON.stringify(SAVE.ext).length>20);
 }catch(e){__errs.push('exception: '+((e&&e.stack)||e))}
 globalThis.__out=out;
})();
`;
let fail=false;
try{(0,eval)(code+String.fromCharCode(10)+body)}catch(e){G.__errs.push('load exception: '+((e&&e.stack)||e))}
const NL=String.fromCharCode(10);
const lines=(G.__out||[]).concat(['errors: '+G.__errs.length]).concat(G.__errs);
fs.mkdirSync('build',{recursive:true});
fs.writeFileSync('build/smoke_report.txt',lines.join(NL)+NL);
console.log(lines.join(NL));
process.exit(G.__errs.length?1:0);
