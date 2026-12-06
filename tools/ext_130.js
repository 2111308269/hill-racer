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
