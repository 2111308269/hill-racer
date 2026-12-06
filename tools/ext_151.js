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
