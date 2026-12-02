import { download } from '../src/acquire.ts';
import { writeFile } from 'node:fs/promises';
const urls=[['euskadi-ppt','https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6559819&R01HNoPortal=true'],['euskadi-pcap','https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6559794&R01HNoPortal=true']];
const log=[];for(const [id,url] of urls){try{const r=await download(url);await writeFile(`evidence/raw/${id}.pdf`,r.body);log.push({id,url,status:r.status,bytes:r.body.length});}catch(e){log.push({id,url,error:String(e)});}}
await writeFile('evidence/documents.json',JSON.stringify(log,null,2));console.log(log);
