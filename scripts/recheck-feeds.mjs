import{readFile,writeFile,mkdir}from'node:fs/promises';import{execFile}from'node:child_process';
await mkdir('evidence/recheck',{recursive:true});
let code=await readFile('scripts/crawl-feeds.ts','utf8');
code=code.replaceAll('evidence/feeds','evidence/recheck/feeds');
code=code.replace("const bytes=page===1?new Uint8Array(await readFile(`evidence/raw/alternate-${name}.atom`)):(await download(url)).body;",`let bytes;const attempts=[];for(let attempt=1;attempt<=2;attempt++){try{bytes=(await download(url,fetch,undefined,{timeoutMs:45000,maxBytes:16777216})).body;break;}catch(e){attempts.push({attempt,at:new Date().toISOString(),error:String(e)});console.log(name,page,'intento',attempt,String(e));}}if(!bytes){logs.push({name,page,url,attempts});throw Error('Dos intentos fallidos');}await writeFile('evidence/recheck/feeds/'+name+'-'+page+'.atom',bytes);`);
await writeFile('scripts/crawl-recheck.ts',code);console.log('Recolector de revisión preparado. Ejecutar node --experimental-strip-types scripts/crawl-recheck.ts');
