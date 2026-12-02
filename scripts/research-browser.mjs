import { chromium } from '@playwright/test';
import { writeFile, mkdir } from 'node:fs/promises';
const browser = await chromium.launch({channel:'msedge',headless:true});
const page = await browser.newPage();
await mkdir('evidence/research',{recursive:true});
const urls=[
['blanes','https://contractaciopublica.cat/ca/detall-publicacio/fe8fbff7-5ea7-4921-9a12-14f4e9994adb/300939523'],
['euskadi','https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso766292/es_doc/index.html']];
for(const [id,url] of urls){try{await page.goto(url,{waitUntil:'networkidle',timeout:30000});await writeFile(`evidence/research/${id}.txt`,await page.locator('body').innerText());await page.screenshot({path:`evidence/research/${id}.png`,fullPage:true});console.log(id, (await page.locator('body').innerText()).slice(0,12000));}catch(e){console.log(id,String(e));}}
await browser.close();
