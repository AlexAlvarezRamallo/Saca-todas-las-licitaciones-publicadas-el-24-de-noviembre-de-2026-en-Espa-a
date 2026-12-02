import { mkdir, writeFile } from 'node:fs/promises';
import { lookup } from 'node:dns/promises';
import { isIP } from 'node:net';
export const officialHosts = ['contrataciondelestado.es','contrataciondelsectorpublico.gob.es','www.contratacion.euskadi.eus','contractaciopublica.cat','www.hacienda.gob.es','econtra.ugr.es','www.juntadeandalucia.es','contratosdegalicia.gal','www.contratosdegalicia.gal','contratos-publicos.comunidad.madrid','www.navarra.es','hacienda.navarra.es','contrataciones.navarra.es'];
officialHosts.push('opendata.euskadi.eus','api.euskadi.eus','ias1.larioja.org','analisi.transparenciacatalunya.cat','datos.gob.es');
export function officialUrl(value: string): URL {
  const u = new URL(value);
  if(u.protocol !== 'https:' || u.username || u.password || (u.port && u.port !== '443') || !officialHosts.includes(u.hostname) || isIP(u.hostname)) throw new Error('URL oficial no permitida');
  return u;
}
export function publicAddress(ip: string): boolean {
  if(ip.includes(':')) return /^2[0-9a-f]{3}:/i.test(ip);
  const [a,b] = ip.split('.').map(Number);
  return !(a===0 || a===10 || a===127 || a>=224 || (a===169&&b===254) || (a===172&&b>=16&&b<=31) || (a===192&&(b===168||b===0)) || (a===100&&b>=64&&b<=127) || (a===198&&(b===18||b===19)));
}
// Secuencial, 15 s por intento, 8 MiB, máximo 4 redirecciones, sin reintentos.
export async function download(value: string, fetcher: typeof fetch = fetch, resolver = lookup, limits={timeoutMs:15000,maxBytes:8388608}): Promise<{body:Uint8Array,url:string,status:number}> {
  if(!Number.isInteger(limits.timeoutMs)||limits.timeoutMs<1||limits.timeoutMs>60000||!Number.isInteger(limits.maxBytes)||limits.maxBytes<1||limits.maxBytes>67108864)throw new Error('Límites de descarga inválidos');
  let u = officialUrl(value);
  for(let hop=0;hop<=4;hop++) {
    const addresses = await resolver(u.hostname,{all:true});
    if(!addresses.length || addresses.some(a=>!publicAddress(a.address))) throw new Error('Destino interno o no global');
    const response = await fetcher(u,{redirect:'manual',signal:AbortSignal.timeout(limits.timeoutMs)});
    if([301,302,303,307,308].includes(response.status)) {
      await response.body?.cancel(); const location=response.headers.get('location');
      if(!location) throw new Error('Redirección sin destino');
      u=officialUrl(new URL(location,u).href); continue;
    }
    if(!response.ok) {await response.body?.cancel();throw new Error(`HTTP ${response.status}`);}
    if(Number(response.headers.get('content-length'))>limits.maxBytes) {await response.body?.cancel();throw new Error('Tamaño excedido');}
    const reader=response.body?.getReader();const chunks:Uint8Array[]=[];let size=0;
    if(reader) try {while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>limits.maxBytes)throw new Error('Tamaño excedido');chunks.push(value);}} finally {await reader.cancel();}
    const body=new Uint8Array(size);let offset=0;for(const c of chunks){body.set(c,offset);offset+=c.length;}
    const prefix=new TextDecoder().decode(body.slice(0,2000));
    if(/<title>\s*Request Rejected|The requested URL was rejected/i.test(prefix))throw new Error('Respuesta intermedia Request Rejected (HTTP 200); documento inaccesible');
    return {body,url:u.href,status:response.status};
  }
  throw new Error('Demasiadas redirecciones');
}
if(process.argv[1]?.endsWith('acquire.ts')) {
  await mkdir('evidence/raw',{recursive:true});
  const sources=[
    ['euskadi','https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso766292/es_doc/index.html'],
    ['placsp','https://contrataciondelestado.es/sindicacion/sindicacion_643/licitacionesPerfilesContratanteCompleto3.atom'],
    ['agregadas','https://contrataciondelestado.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores.atom'],
    ['catalunya','https://contractaciopublica.cat/ca/detall-publicacio/fe8fbff7-5ea7-4921-9a12-14f4e9994adb/300939523']];
  const log=[];
  for(const [id,url] of sources){const at=new Date().toISOString();try{const r=await download(url);await writeFile(`evidence/raw/${id}.txt`,r.body);log.push({id,url,at,finalUrl:r.url,bytes:r.body.length,status:r.status});}catch(e){log.push({id,url,at,error:String(e)});}}
  await writeFile('evidence/acquisition.json',JSON.stringify(log,null,2));console.log(JSON.stringify(log,null,2));
}
