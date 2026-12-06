const fs=require('fs'),cp=require('child_process');
let s=fs.readFileSync('tools/smoke_test.js','utf8');
const extra=['tools/smoke_120_body.txt','tools/smoke_130_body.txt','tools/smoke_140_body.txt'].map(f=>fs.existsSync(f)?fs.readFileSync(f,'utf8'):'').join('\n');
const mk="chk('bus engine pitch'";
if(s.split(mk).length!==2){console.log('marker missing');process.exit(2)}
s=s.replace(mk,function(){return extra+mk});
fs.mkdirSync('build',{recursive:true});
fs.writeFileSync('build/smoke_run.js',s);
const r=cp.spawnSync('node',['build/smoke_run.js',process.argv[2]],{stdio:'inherit'});
process.exit(r.status===null?1:r.status);
