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
