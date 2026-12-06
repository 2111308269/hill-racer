const fs=require('fs'),cp=require('child_process');
let s=fs.readFileSync('tools/smoke_test.js','utf8');
const reps=[["names.length===6&&","names.length>=6&&"],["chk('prev stage is volcano',STG.n==='火山')","chk('prev stage is last',STG.n===STAGES[STAGES.length-1].n)"]];
for(const r of reps){if(s.split(r[0]).length!==2){console.log('patch missing',r[0]);process.exit(2)}s=s.replace(r[0],function(){return r[1]})}
const extra=['tools/smoke_120_body.txt','tools/smoke_130_body.txt','tools/smoke_140_body.txt','tools/smoke_150_body.txt','tools/smoke_151_body.txt'].map(f=>fs.existsSync(f)?fs.readFileSync(f,'utf8'):'').join('\n');
const mk="chk('bus engine pitch'";
if(s.split(mk).length!==2){console.log('marker missing');process.exit(2)}
s=s.replace(mk,function(){return extra+mk});
fs.mkdirSync('build',{recursive:true});
fs.writeFileSync('build/smoke_run.js',s);
const r=cp.spawnSync('node',['build/smoke_run.js',process.argv[2]],{stdio:'inherit'});
process.exit(r.status===null?1:r.status);
