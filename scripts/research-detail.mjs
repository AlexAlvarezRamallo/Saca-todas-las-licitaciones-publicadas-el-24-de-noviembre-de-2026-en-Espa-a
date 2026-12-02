import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
const b=await chromium.launch({channel:'msedge',headless:true});const p=await b.newPage();
for(const [id,url] of [
['blanes','https://contractaciopublica.cat/ca/detall-publicacio/fe8fbff7-5ea7-4921-9a12-14f4e9994adb/300939523'],
['pscp-web','https://contractaciopublica.cat/ca/detall-publicacio/7598498a-550b-41d9-8b3b-aa3e7b1e47ca/300949495'],
['e2688','https://contractaciopublica.cat/ca/detall-publicacio/04ba034e-e4fd-455b-ba5b-7969dfde14e2/300947206']]){
try{await p.goto(url,{waitUntil:'networkidle',timeout:30000});const links=await p.locator('a').evaluateAll(as=>as.map(a=>({text:a.textContent.trim(),href:a.href})));await writeFile(`evidence/research/${id}-links.json`,JSON.stringify(links,null,2));
await writeFile(`evidence/research/${id}-detail.txt`,await p.locator('body').innerText());console.log(id,JSON.stringify(links.filter(a=>/licitació|descarrega|json|pdf/i.test(a.text+' '+a.href))));console.log((await p.locator('body').innerText()).slice(0,8000));
}catch(e){console.log(id,String(e));}}
await b.close();
