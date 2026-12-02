import { chromium } from '@playwright/test';import { writeFile } from 'node:fs/promises';
const b=await chromium.launch({channel:'msedge',headless:true});const p=await b.newPage({timezoneId:'Europe/Madrid'});
for(const [id,url] of [
['blanes-initial','https://contractaciopublica.cat/ca/detall-publicacio/fe8fbff7-5ea7-4921-9a12-14f4e9994adb/300916671'],
['e2688-initial','https://contractaciopublica.cat/ca/detall-publicacio/04ba034e-e4fd-455b-ba5b-7969dfde14e2/300933123']]){try{await p.goto(url,{waitUntil:'networkidle',timeout:30000});await writeFile(`evidence/research/${id}.txt`,await p.locator('body').innerText());console.log(id,(await p.locator('body').innerText()).slice(0,8000));}catch(e){console.log(String(e));}}
await b.close();
