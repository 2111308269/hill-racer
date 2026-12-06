import sys,pathlib
root=pathlib.Path(__file__).resolve().parent.parent
b=root/'build'
ext=(root/'tools'/'ext_151.js').read_text(encoding='utf-8')
for name in ('game_1.1.0.js','game_test.js'):
    p=b/name
    s=p.read_text(encoding='utf-8')
    if 'const PICKUP=' in s:
        print('ALREADY BUILT');sys.exit(1)
    k=s.rindex('requestAnimationFrame(loop);')
    s=s[:k]+ext+'\n'+s[k:]
    p.write_text(s,encoding='utf-8')
print('BUILD 151 OK')
