export type Status='incluido'|'excluido'|'pendiente';
export type Evidence={field:string;document:string;locator:string;url:string;state:'verificado'|'pendiente'|'ausente'|'inaccesible';note?:string};
export type Publication={kind:'licitacion'|'rectificacion'|'adjudicacion'|'formalizacion'|'evaluacion'|'desconocido';date:string|null;original:string;timezone:string|null;url:string};
export type Criterion={name:string;points:number;calculation:string;type:'automatico'|'juicio';evidence:string};
export type Candidate={publicationReview?:'no-inicial-confirmado';id:string;expediente:string;authority:string;authorityId:string|null;title:string;status:Status;reason:string;source:string;officialUrl:string|null;discoveryUrl?:string;initialDate:string|null;budgetNet:number|null;budgetGross:number|null;estimatedValue:number|null;originalAmounts:Record<string,string>;scope:'si'|'no'|'pendiente';summary:string;duration:string;extensions:string;payment:string;deadline:{original:string;local:string|null;timezone:string|null;platform:string;url:string|null};publications:Publication[];lots:{id:string;title:string;budgetNet:number|null;relevant:boolean|null}[];criteria:Criterion[];priceFormula:string;variables:string;formulaCaveat:string;abnormality:string[];documents:{name:string;url:string|null;state:string}[];evidence:Evidence[];discrepancies:string[];pending:string[];version:string};
export type Source={id:string;name:string;territory:string;url:string;status:'limitada'|'completa'|'no consultada';access:string;aggregation:string;limitations:string};
export type Search={id:string;source:string;query:string;pass:1|2;date:string;pages:number[];paginationComplete:boolean;candidateIds:string[];errors:string[];channel:string};
export type Dataset={targetDate:string;checkedAt:string;coverage:'incompleta'|'completa';methodology:string[];sources:Source[];searches:Search[];candidates:Candidate[];limitations:string[]};
export function validDate(s:string):boolean{return /^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s+'T00:00:00Z'))&&new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s;}
export function safeUrl(s:string):string{const u=new URL(s);if(u.protocol!=='https:'||u.username||u.password)throw Error('URL HTTPS requerida');return u.href;}
export function amount(n:unknown):n is number{return typeof n==='number'&&Number.isFinite(n)&&n>=0&&Number.isSafeInteger(Math.round(n*100))&&Math.abs(n*100-Math.round(n*100))<1e-5;}
export function classify(c:Candidate,target='2026-11-24'):Status{
 if(c.publicationReview==='no-inicial-confirmado')return 'excluido';
 if(c.initialDate!==null&&c.initialDate!==target)return 'excluido';
 if(c.budgetNet!==null&&c.budgetNet>=70000)return 'excluido';
 if(c.scope==='no')return 'excluido';
 if(!c.initialDate||c.budgetNet===null||c.scope==='pendiente'||!c.publications.some(p=>p.kind==='licitacion'&&p.date===target)||!c.officialUrl)return 'pendiente';
 return 'incluido';
}
export function lotScopeReview(c:Candidate):boolean{return c.budgetNet!==null&&c.budgetNet>=70000&&c.lots.some(l=>l.relevant&&l.budgetNet!==null&&l.budgetNet<70000);}
export function deduplicate(rows:Candidate[]):Candidate[]{
 const result:Candidate[]=[];const normalize=(s:string)=>s.normalize('NFKC').trim().toLowerCase();
 for(const c of rows){const old=result.find(r=>normalize(r.expediente)===normalize(c.expediente)&&((r.authorityId&&c.authorityId)?r.authorityId===c.authorityId:normalize(r.authority)===normalize(c.authority)));
 if(!old){result.push(structuredClone(c));continue;}old.authorityId??=c.authorityId;
 if(old.budgetNet!==null&&c.budgetNet!==null&&old.budgetNet!==c.budgetNet){old.budgetNet=null;old.status='pendiente';old.pending.push('Presupuestos discrepantes entre plataformas');}
 old.publications=[...new Map([...old.publications,...c.publications].map(p=>[p.url+'|'+p.kind+'|'+p.original,p])).values()];old.evidence.push(...c.evidence);
 }return result;
}
export function priceScore(bid:number,budget:number,bestDiscount:number):number{if(!amount(bid)||!amount(budget)||budget<=0||bid>budget||bestDiscount<=0||bestDiscount>100)throw Error('Fórmula no definida o parámetros inválidos');const discount=(budget-bid)/budget*100;if(discount>bestDiscount+1e-8)throw Error('Baja mayor que BMax');return 50*discount/bestDiscount;}
export function csvCell(value:string|number|null):string{if(typeof value==='number'){if(!amount(value))throw Error('Importe inválido');return String(value);}let s=value??'';if(/^[\s\u0000-\u0020]*[=+@-]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"';}
// Operación matemática común a Reus e ICUB; no resuelve ambigüedades de aplicación del pliego.
export function proportionalPriceScore(bid:number,maximum:number,best:number,points:number):number{
 if(!amount(bid)||!amount(maximum)||!amount(best)||best>=maximum||bid<best||bid>maximum||!Number.isFinite(points)||points<0||points>100)throw Error('Fórmula no definida o parámetros inválidos');
 return points*(maximum-bid)/(maximum-best);
}
export function counts(rows:Candidate[]):Record<Status,number>{return {incluido:rows.filter(c=>c.status==='incluido').length,excluido:rows.filter(c=>c.status==='excluido').length,pendiente:rows.filter(c=>c.status==='pendiente').length};}
export function validate(data:Dataset):void{
 if(!validDate(data.targetDate)||!validDate(data.checkedAt.slice(0,10))||!['incompleta','completa'].includes(data.coverage)||!Array.isArray(data.candidates)||!Array.isArray(data.sources)||!Array.isArray(data.searches))throw Error('Esquema de conjunto inválido');
 const ids=new Set<string>();for(const c of data.candidates){if(!c.id||ids.has(c.id)||!c.expediente||!c.authority||!c.title||!['incluido','excluido','pendiente'].includes(c.status)||!['si','no','pendiente'].includes(c.scope))throw Error('Identidad/estado inválido');ids.add(c.id);
 if(c.publicationReview!==undefined&&(c.publicationReview!=='no-inicial-confirmado'||!c.evidence.some(e=>e.field==='noticeEligibility'&&e.state==='verificado')))throw Error('Revisión de publicación sin evidencia');
 for(const key of ['budgetNet','budgetGross','estimatedValue'] as const)if(c[key]!==null&&!amount(c[key]))throw Error('Importe inválido');
 if(c.initialDate!==null&&!validDate(c.initialDate))throw Error('Fecha inválida');
 if(c.officialUrl)safeUrl(c.officialUrl);if(c.discoveryUrl)safeUrl(c.discoveryUrl);if(c.deadline.url)safeUrl(c.deadline.url);
 for(const p of c.publications){safeUrl(p.url);if(p.date!==null&&!validDate(p.date))throw Error('Fecha de anuncio inválida');}
 for(const d of c.documents)if(d.url)safeUrl(d.url);
 for(const e of c.evidence){safeUrl(e.url);if(!e.field||!e.document||!e.locator||!['verificado','pendiente','ausente','inaccesible'].includes(e.state))throw Error('Evidencia inválida');}
 for(const l of c.lots)if(l.budgetNet!==null&&!amount(l.budgetNet))throw Error('Lote inválido');
 for(const k of c.criteria)if(!Number.isFinite(k.points)||k.points<0||k.points>100||!k.calculation||!k.evidence)throw Error('Criterio inválido');
 if(c.status!==classify(c,data.targetDate))throw Error('Clasificación inconsistente: '+c.id);
 if(c.status==='incluido'&&(!c.evidence.some(e=>e.field==='scope'&&e.state==='verificado')||!c.evidence.some(e=>e.field==='budgetNet'&&e.state==='verificado')||!c.evidence.some(e=>e.field==='initialDate'&&e.state==='verificado')))throw Error('Inclusión sin evidencia');
 }
 for(const s of data.sources)safeUrl(s.url);
 for(const s of data.searches){if(!validDate(s.date)||s.candidateIds.some(id=>!ids.has(id)))throw Error('Registro de búsqueda inválido');}
 if(data.coverage==='completa'&&(data.sources.some(s=>s.status!=='completa')||data.searches.some(s=>!s.paginationComplete)))throw Error('Cobertura no acreditada');
}
