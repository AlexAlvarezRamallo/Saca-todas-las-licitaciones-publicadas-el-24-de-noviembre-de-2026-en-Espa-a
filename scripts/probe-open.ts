import{download}from'../src/acquire.ts';import{writeFile,mkdir}from'node:fs/promises';
await mkdir('evidence/recheck/open',{recursive:true});const log=[];
for(const [id,url]of [
['cat-schema','https://analisi.transparenciacatalunya.cat/api/views/ybgg-dgi6.json'],
['eu-api','https://opendata.euskadi.eus/webopd00-apicontract/es/?api=procurements'],
['eu-events','https://opendata.euskadi.eus/api-administration/?api=administration_events'],
['eu-recent','https://opendata.euskadi.eus/contenidos/ds_contrataciones/ultimas_contrataciones_admin/opendata/contratos.json'],
['hacienda-zip','https://www.hacienda.gob.es/es-ES/GobiernoAbierto/Datos%20Abiertos/Paginas/LicitacionesContratante.aspx']
]){try{const r=await download(url,fetch,undefined,{timeoutMs:30000,maxBytes:16777216});await writeFile(`evidence/recheck/open/${id}.txt`,r.body);log.push({id,url,at:new Date().toISOString(),status:r.status,bytes:r.body.length});console.log(id,r.body.length,new TextDecoder().decode(r.body).slice(0,200));}catch(e){log.push({id,url,at:new Date().toISOString(),error:String(e)});console.log(id,String(e));}await writeFile('evidence/recheck/open/access.json',JSON.stringify(log,null,2));}
