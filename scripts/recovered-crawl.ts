import{download,officialUrl}from'../src/acquire.ts';import{XMLParser}from'fast-xml-parser';import{readFile,writeFile,mkdir}from'node:fs/promises';import{createHash}from'node:crypto';
import{inflateRawSync,crc32}from'node:zlib';
const localZip=await readFile('evidence/national/placsp.zip.part');const cached=new Map<string,{start:number,end:number,size:number,crc:number,method:number}>();let zipOffset=0;
while(zipOffset+30<localZip.length&&localZip.readUInt32LE(zipOffset)===0x04034b50){const flags=localZip.readUInt16LE(zipOffset+6),method=localZip.readUInt16LE(zipOffset+8),crc=localZip.readUInt32LE(zipOffset+14),compressed=localZip.readUInt32LE(zipOffset+18),size=localZip.readUInt32LE(zipOffset+22),n=localZip.readUInt16LE(zipOffset+26),e=localZip.readUInt16LE(zipOffset+28),start=zipOffset+30+n+e,end=start+compressed,name=localZip.toString('utf8',zipOffset+30,zipOffset+30+n);if(flags&8)throw Error('Descriptor no admitido');if(end>localZip.length)break;if(size>67108864)throw Error('Miembro excesivo');cached.set(name,{start,end,size,crc,method});zipOffset=end;}
console.log('Miembros locales verificables',cached.size);
async function recoveredDownload(value:string){const name=new URL(value).pathname.split('/').at(-1)!;if(!/^licitacionesPerfilesContratanteCompleto3(?:_\d{8}_\d{6}(?:_\d+)?)?\.atom$/.test(name))throw Error('Nombre no permitido');const item=cached.get(name);if(item){const input=localZip.subarray(item.start,item.end),body=item.method===8?inflateRawSync(input,{maxOutputLength:67108864}):input;if(body.length!==item.size||crc32(body)!==item.crc)throw Error('CRC/tamaño no coincide');return{body,url:value,status:200};}try{return{body:await readFile('evidence/national/recovered/cache/'+name),url:value,status:200};}catch(e){if((e as NodeJS.ErrnoException).code!=='ENOENT')throw e;}const result=await download(value,(u,opts)=>fetch(u,{...opts,signal:AbortSignal.timeout(180000)}),undefined,{timeoutMs:60000,maxBytes:33554432});await writeFile('evidence/national/recovered/cache/'+name,result.body);return result;}

const parser=new XMLParser({ignoreAttributes:false,removeNSPrefix:true,parseTagValue:false,processEntities:false});
const arr=(v:any):any[]=>v==null?[]:Array.isArray(v)?v:[v];const txt=(v:any):string=>v==null?'':typeof v==='object'?String(v['#text']??''):String(v);
const money=(v:any)=>{const s=txt(v).replace(',','.');return s&&Number.isFinite(Number(s))?Number(s):null;};
function cpvs(o:any):string[]{if(!o||typeof o!=='object')return [];return Object.entries(o).flatMap(([k,v])=>k==='ItemClassificationCode'?arr(v).map(txt):cpvs(v));}
const keywords=/software|programari|programación|programacion|programazio|desarroll|desenvolup|desenvolve|web|portal|aplicaci[oó]|aplica[cç]|inteligencia|intel·lig[eè]ncia|intelixencia|adimen|aprendizaje|autom[aá]ti|aprendiza|machine.learning|digital|inform[aá]tic/i;
await mkdir('evidence/national/recovered',{recursive:true});
const logs:any[]=[];const candidates:any[]=[];const platformAgents=new Set<string>();
for(const name of ['placsp']){
let url=`https://contrataciondelsectorpublico.gob.es/sindicacion/${name==='placsp'?'sindicacion_643/licitacionesPerfilesContratanteCompleto3.atom':'sindicacion_1044/PlataformasAgregadasSinMenores.atom'}`;
const seen=new Set<string>();let complete=false;
for(let page=1;page<=150;page++){
 if(seen.has(url)){logs.push({name,page,url,error:'Bucle de paginación'});break;}seen.add(url);
 try{
 let bytes;const attempts=[];for(let attempt=1;attempt<=2;attempt++){try{bytes=(await recoveredDownload(url)).body;break;}catch(e){attempts.push({attempt,at:new Date().toISOString(),error:String(e)});console.log(name,page,'intento',attempt,String(e));}}if(!bytes){logs.push({name,page,url,attempts});throw Error('Dos intentos fallidos');}await writeFile('evidence/national/recovered/'+name+'-'+page+'.atom',bytes);
 const xml=new TextDecoder().decode(bytes);if(/<!DOCTYPE|<!ENTITY/i.test(xml))throw Error('DTD/entidades no permitidas');
 const feed=parser.parse(xml).feed;const entries=arr(feed.entry);const dates=entries.map(e=>txt(e.updated));let hits=0;
 for(const e of entries){const c=e.ContractFolderStatus;if(!c)continue;const project=c.ProcurementProject??{};const cpv=cpvs(c);const title=txt(e.title);const party=c.LocatedContractingParty?.Party??{};if(party.AgentParty?.PartyName?.Name)platformAgents.add(txt(party.AgentParty.PartyName.Name));
 const notices=arr(c.ValidNoticeInfo).flatMap(n=>arr(n.AdditionalPublicationStatus).flatMap(s=>arr(s.AdditionalPublicationDocumentReference).map(d=>({kind:txt(n.NoticeTypeCode),date:txt(d.IssueDate),media:txt(s.PublicationMediaName),url:txt(d.Attachment?.ExternalReference?.URI)}))));
 const target=notices.some(n=>n.date==='2026-11-24');const relevant=cpv.some(x=>/^(72|48)/.test(x))||keywords.test(title);
 if(!target||!relevant)continue;hits++;
 const b=project.BudgetAmount??{};const id=txt(c.ContractFolderID);
 const row={feed:name,page,entryId:txt(e.id),updated:txt(e.updated),expediente:id,authority:txt(party.PartyName?.Name),authorityIds:arr(party.PartyIdentification).map(i=>({scheme:i.ID?.['@_schemeName'],id:txt(i.ID)})),title,status:txt(c.ContractFolderStatusCode),url:arr(e.link)[0]?.['@_href'],cpv,budgetNet:money(b.TaxExclusiveAmount),budgetGross:money(b.TotalAmount),estimatedValue:money(b.EstimatedOverallContractAmount),notices,initialCN:notices.filter(n=>n.kind==='DOC_CN').map(n=>n.date).sort()[0]??null,folder:c};candidates.push(row);
 }
 const min=dates.slice().sort()[0]??'';const max=dates.slice().sort().at(-1)??'';const next=arr(feed.link).find(l=>l['@_rel']==='next')?.['@_href'];
 const record={name,page,url,at:new Date().toISOString(),feedUpdated:txt(feed.updated),entries:entries.length,min,max,candidates:hits,next,sha256:createHash('sha256').update(bytes).digest('hex')};logs.push(record);
 await writeFile('evidence/national/recovered/pages.json',JSON.stringify(logs,null,2));await writeFile('evidence/national/recovered/candidates-full.json',JSON.stringify(candidates,null,2));console.log(name,page,entries.length,min,max,'candidatos',hits);
 // Se recorre hasta cruzar el día anterior. Los candidatos publicados el 24 y actualizados después se han examinado antes.
 if(min.slice(0,10)<'2026-11-24'){complete=true;break;}
 if(!next){complete=true;break;}
 const parsed=officialUrl(new URL(next,url).href);if(parsed.hostname==='contrataciondelestado.es')parsed.hostname='contrataciondelsectorpublico.gob.es';url=parsed.href;
 }catch(e){logs.push({name,page,url,at:new Date().toISOString(),error:String(e)});console.log(name,'ERROR',String(e));break;}
 }
 logs.push({name,coverageWindowComplete:complete,note:'Solo ventana de actualizaciones desde la cabecera recibida hasta el 23/11. No acredita integridad territorial ni menores.'});
}
await writeFile('evidence/national/recovered/pages.json',JSON.stringify(logs,null,2));await writeFile('evidence/national/recovered/candidates-full.json',JSON.stringify(candidates,null,2));await writeFile('evidence/national/recovered/agents.json',JSON.stringify([...platformAgents].sort(),null,2));
const unique=new Map();for(const c of candidates){const key=c.authority+'|'+c.expediente;if(!unique.has(key)||unique.get(key).updated<c.updated)unique.set(key,c);}const summary=[...unique.values()].map(({folder,...c})=>c);await writeFile('evidence/national/recovered/candidates-summary.json',JSON.stringify(summary,null,2));console.log('RESUMEN',JSON.stringify(summary.map(c=>({exp:c.expediente,title:c.title,net:c.budgetNet,initialCN:c.initialCN,source:c.feed,url:c.url}))));
