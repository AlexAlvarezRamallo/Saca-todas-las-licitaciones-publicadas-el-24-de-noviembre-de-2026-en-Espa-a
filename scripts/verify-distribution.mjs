import{spawn}from'node:child_process';import{readFile,mkdir,writeFile}from'node:fs/promises';import{resolve}from'node:path';import assert from'node:assert/strict';
const root=resolve(process.argv[2]??'.'),port=Number(process.env.PORT??4182),url=`http://127.0.0.1:${port}/`;
const child=spawn(process.execPath,['scripts/server.mjs'],{cwd:root,env:{...process.env,PORT:String(port)},stdio:['ignore','pipe','pipe'],windowsHide:true});
let message='';child.stdout.on('data',b=>message+=b);child.stderr.on('data',b=>message+=b);
const result={at:new Date().toISOString(),status:'pendiente',test:'Distribución: servidor y datos sin dependencias instaladas',port};
try{
 for(let i=0;i<50&&!message.includes('Web local:')&&child.exitCode===null;i++)await new Promise(r=>setTimeout(r,100));
 assert.ok(message.includes('Web local:'),'El servidor no pudo arrancar: '+message);
 for(const path of ['','app.js','style.css','assets/model.js','licitaciones.json','licitaciones.csv','informe.md'])assert.equal((await fetch(url+path)).status,200,path);
 const remote=await(await fetch(url+'licitaciones.json')).text(),local=await readFile(resolve(root,'output/licitaciones.json'),'utf8');assert.equal(remote,local);
 const data=JSON.parse(remote);assert.equal(data.candidates.length,Object.values(data.counts).reduce((a,b)=>a+b,0));
 assert.equal((await fetch(url+'no-existe')).status,404);result.status='superada';result.candidates=data.candidates.length;result.counts=data.counts;
}catch(error){result.status='fallida';result.error=String(error);process.exitCode=1;}
finally{child.kill();await mkdir('evidence',{recursive:true});await writeFile('evidence/repository-check.json',JSON.stringify(result,null,2));console.log(JSON.stringify(result));}
