import sys,pathlib
root=pathlib.Path(__file__).resolve().parent.parent
b=root/'build'
ext=(root/'tools'/'ext_140.js').read_text(encoding='utf-8')
P=[("const names=['签到','任务','成就','宝箱','模式','专精'],tw=(pw-44*S-5*4*S)/6;","const names=['签到','任务','成就','宝箱','模式','专精','杯赛'],tw=(pw-44*S-6*4*S)/7;"),
("const yy=cy+i*40*S,on=E.mode===i;","const yy=cy+i*34*S,on=E.mode===i;"),
("x+22*S,yy,150*S,32*S,","x+22*S,yy,150*S,30*S,"),
("x+pw/2,cy+208*S)","x+pw/2,cy+216*S)")]
for name in ('game_1.1.0.js','game_test.js'):
    p=b/name
    s=p.read_text(encoding='utf-8')
    if 'const CUPX=' in s:
        print('ALREADY BUILT');sys.exit(1)
    for i,(a,c) in enumerate(P):
        n=s.count(a)
        if n!=1:
            print('PATCH FAIL',name,i,n);sys.exit(1)
        s=s.replace(a,c)
    k=s.rindex('requestAnimationFrame(loop);')
    s=s[:k]+ext+'\n'+s[k:]
    p.write_text(s,encoding='utf-8')
print('BUILD 140 OK')
