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
  if(id.startsWith('x_m')){const m=this.dayRefresh().ms[+id.slice(3)];if(m&&!m.c&&m.p>=m.t){m.c=true;SAVE.coins+=m.r;save();blip(500,1200,.25,'triangle',.2)}return}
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
  const names=['签到','任务','成就','宝箱','模式'],tw=(pw-44*S-4*4*S)/5;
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
   MODES.forEach((m,i)=>{const yy=cy+i*46*S,on=E.mode===i;
    button('x_mode'+i,m.n+' ×'+m.mul,x+22*S,yy,150*S,36*S,{fs:13*S,c1:on?'#7ad95a':'#59636e'});
    txt(m.d,x+184*S,yy+16*S,12*S,'#dfe6ee');txt('最远 '+(E.modeBest[i]||0)+' m'+(on?' · 已选择':''),x+184*S,yy+32*S,10.5*S,on?'#7ad95a':'#9aa6b2')});
   ctx.font=`500 ${11*S}px ${FONT}`;ctx.fillStyle='#8f9aa6';ctx.textAlign='center';ctx.fillText('选择后，下一局生效；倍率作用于该局结算金币',x+pw/2,cy+200*S)}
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
