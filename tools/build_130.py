import sys,pathlib
root=pathlib.Path(__file__).resolve().parent.parent
b=root/'build'
ext=(root/'tools'/'ext_130.js').read_text(encoding='utf-8')
P=[("const P=()=>({drive:950","const P0=()=>({drive:950"),
("\n\n/* ---------- 地形 ---------- */","\nconst P=()=>{const p=P0();try{return VXP.p(p)}catch(e){return p}};\n\n/* ---------- 地形 ---------- */"),
("const names=['签到','任务','成就','宝箱','模式'],tw=(pw-44*S-4*4*S)/5;","const names=['签到','任务','成就','宝箱','模式','专精'],tw=(pw-44*S-5*4*S)/6;")]
for name in ('game_1.1.0.js','game_test.js'):
    p=b/name
    s=p.read_text(encoding='utf-8')
    if 'const VXP=' in s:
        print('ALREADY BUILT');sys.exit(1)
    for i,(a,c) in enumerate(P):
        n=s.count(a)
        if n!=1:
            print('PATCH FAIL',name,i,n);sys.exit(1)
        s=s.replace(a,c)
    k=s.rindex('requestAnimationFrame(loop);')
    s=s[:k]+ext+'\n'+s[k:]
    p.write_text(s,encoding='utf-8')
print('BUILD 130 OK')
