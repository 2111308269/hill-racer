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
