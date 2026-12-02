import{readFile}from'node:fs/promises';
const schema=JSON.parse(await readFile('evidence/recheck/open/cat-schema.txt','utf8'));console.log('CAT',JSON.stringify({name:schema.name,modified:schema.rowsUpdatedAt,columns:schema.columns.filter(c=>!c.fieldName.startsWith(':')).map(c=>({name:c.name,field:c.fieldName,type:c.dataTypeName}))},null,2));
const eu=JSON.parse(await readFile('evidence/recheck/open/eu-recent.txt','utf8'));console.log('EU',eu.length,JSON.stringify(eu[0],null,2));
for(const name of ['eu-api','eu-events','hacienda-zip']){const raw=await readFile(`evidence/recheck/open/${name}.txt`,'utf8');console.log(name,raw.split('\n').filter(l=>/swagger|openapi|\.zip|api\.json|definition|url:|url :|swaggerUrl|api-docs/i.test(l)).join('\n').slice(-22000));}
