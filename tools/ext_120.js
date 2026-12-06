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
