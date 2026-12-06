import sys,pathlib
root=pathlib.Path(__file__).resolve().parent.parent
out=root/'build'
out.mkdir(exist_ok=True)
NL=chr(10)
src=(root/'update'/'game.js').read_text(encoding='utf-8')
mod=(root/'tools'/'ext_module.js').read_text(encoding='utf-8')
if 'const EXT=' in src:
    print('ALREADY BUILT');sys.exit(1)
while src.startswith('/* HC-'):
    src=src.split(NL,1)[1]
NOTES='新增：每日签到、任务、成就、宝箱、挑战模式、场上道具、天气、森林和火山关卡'
P=[]
P.append((r'''tint:'rgba(120,130,200,.1)'}];''',r'''tint:'rgba(120,130,200,.1)'},
 {n:'森林',sky:['#1f6f5c','#7fc8a9','#e3f5e8'],mt:['#4f8a6a','#3f7656','#2f6347'],fog:'#e6f5ea',top:['#1e6b2a','#2f8f3a','#6fcf6a'],soil:['#6b4a2a','#33210f'],g:1,amp:1.05,mu:.8,cost:0,tint:'rgba(120,220,160,.12)'},
 {n:'火山',sky:['#2a0f0f','#7a2a14','#e0742a'],mt:['#4a2a28','#3a2020','#2a1616'],fog:'#3a1a12',top:['#3b3b3b','#5a4a46','#d4562a'],soil:['#3a2c2a','#150c0b'],g:1,amp:1.35,mu:.95,cost:0,tint:'rgba(255,90,40,.12)'}];'''))
P.append((r'''const GOALS=[1500,2000,2500,3000]''',r'''const GOALS=[1500,2000,2500,3000,3500,4000]'''))
P.append((r'''pad:.08}};''',r'''pad:.08},
 '森林':{bpm:112,base:60,bass:'triangle',lead:'sine',prog:[[0,0],[-5,0],[-3,1],[-7,0]],pad:.045},
 '火山':{bpm:132,base:55,bass:'sawtooth',lead:'square',prog:[[0,1],[-2,0],[-4,1],[-7,1]],pad:.03}};'''))
P.append((r'''for(let i=Math.floor((car.x-110)/260);i<=Math.floor((car.x+110)/260);i++){''',r'''const _rg=EXPW.rng();for(let i=Math.floor((car.x-_rg)/260);i<=Math.floor((car.x+_rg)/260);i++){'''))
P.append((r'''if(Math.hypot(car.x-px,car.y-py)<48){
        taken.add(i);
        if(i%11===0){fuel=cap;blip(300,900,0.3,'triangle',0.2,px,py)}else{got++;metalClink(px,py)}''',r'''if(Math.hypot(car.x-px,car.y-py)<EXPW.rad()){
        taken.add(i);
        if(i%11===0){fuel=cap;blip(300,900,0.3,'triangle',0.2,px,py)}else if(EXPW.kind(i)){EXPW.pick(EXPW.kind(i),px,py)}else{got+=EXPW.dbl()?2:1;metalClink(px,py)}'''))
P.append((r'''i%11===0?drawFuelCan(px,py):drawCoin(px,py,t+i);''',r'''i%11===0?drawFuelCan(px,py):(EXPW.kind(i)?EXPW.draw(EXPW.kind(i),px,py,t+i):drawCoin(px,py,t+i));'''))
P.append((r'''*STG.mu;Ft=Math.max(-mu*Fn''',r'''*STG.mu*EXPW.mu();Ft=Math.max(-mu*Fn'''))
P.append((r'''const t=AC.currentTime,f=38+rpm*150;''',r'''EXPW.eng();const t=AC.currentTime,f=(38+rpm*150)*EXPW.pm();'''))
for i,(a,b) in enumerate(P):
    n=src.count(a)
    if n!=1:
        print('PATCH FAIL',i,n,a[:60]);sys.exit(1)
    src=src.replace(a,b)
a=src.index("{const sw2=(lw-3*6*S)/4;STAGES.forEach")
endk="dis:!own&&SAVE.coins<st.cost})})}"
b=src.index(endk,a)+len(endk)
newp=r'''{const si=Math.max(0,STAGES.indexOf(STG)),stn=STAGES[si],bw=34*S,mw=lw-2*bw-8*S;
    button('x_sp','◀',22*S,58*S,bw,32*S,{fs:14*S});
    button('x_sc','关卡 '+stn.n+' '+starStr(starsOf(stn.n,GOALS[si]))+'  '+(si+1)+'/'+STAGES.length,22*S+bw+4*S,58*S,mw,32*S,{fs:12*S,c1:'#7ad95a'});
    button('x_sn','▶',22*S+bw+mw+8*S,58*S,bw,32*S,{fs:14*S})}'''
src=src[:a]+newp+src[b:]
k=src.rindex('requestAnimationFrame(loop);')
full=src[:k]+mod+NL+src[k:]
test=src[:k]+mod.replace('catch(e){}','catch(e){__err(e)}').replace('catch(x){}','catch(x){__err(x)}')+NL+src[k:]
head='/* HC-VERSION: 1.1.0 */'+NL+'/* HC-NOTES: '+NOTES+' */'+NL
(out/'game_1.1.0.js').write_text(head+full,encoding='utf-8')
(out/'game_test.js').write_text(head+test,encoding='utf-8')
print('BUILD OK',len(full))
