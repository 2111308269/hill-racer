import sys,pathlib
root=pathlib.Path(__file__).resolve().parent.parent
b=root/'build'
ext=(root/'tools'/'ext_120.js').read_text(encoding='utf-8')
P=[("const yy=cy+i*46*S,on=E.mode===i;","const yy=cy+i*40*S,on=E.mode===i;"),("x+22*S,yy,150*S,36*S,","x+22*S,yy,150*S,32*S,"),("x+pw/2,cy+200*S)","x+pw/2,cy+208*S)")]
for name in ('game_1.1.0.js','game_test.js'):
    p=b/name
    s=p.read_text(encoding='utf-8')
    if 'const EV=' in s:
        print('ALREADY BUILT');sys.exit(1)
    for i,(a,c) in enumerate(P):
        n=s.count(a)
        if n!=1:
            print('PATCH FAIL',name,i,n);sys.exit(1)
        s=s.replace(a,c)
    k=s.rindex('requestAnimationFrame(loop);')
    s=s[:k]+ext+'\n'+s[k:]
    p.write_text(s,encoding='utf-8')
print('BUILD 120 OK')
