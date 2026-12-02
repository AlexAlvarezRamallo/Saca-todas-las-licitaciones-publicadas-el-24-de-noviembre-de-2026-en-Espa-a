import{readFile,writeFile}from'node:fs/promises';
const log=JSON.parse(await readFile('evidence/link-checks.json','utf8'));const pages=JSON.parse(await readFile('evidence/feeds/individual-pages.json','utf8'));
for(const p of pages){const row=log.find(r=>r.url===p.url);if(row&&/Request Rejected/.test(p.text??'')){row.status='pendiente';row.note='HTTP 200 con página Request Rejected; no es el anuncio. Exclusión respaldada por el feed oficial conservado.';}}
await writeFile('evidence/link-checks.json',JSON.stringify(log,null,2));
console.log({links:log.length,accessible:log.filter(r=>r.status==='superada').length,pending:log.filter(r=>r.status==='pendiente').length});
