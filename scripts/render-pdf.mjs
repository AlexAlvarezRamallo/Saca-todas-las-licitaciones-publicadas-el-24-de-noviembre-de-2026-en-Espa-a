import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';import {createCanvas} from '@napi-rs/canvas';import {readFile,writeFile} from 'node:fs/promises';
for(const [name,pages] of [['mobility-cuadro',[1,6,8]],['mobility-ppt',[7,8,11]]]){
const doc=await getDocument({data:new Uint8Array(await readFile(`evidence/raw/${name}.pdf`)),useSystemFonts:true}).promise;
for(const n of pages){const p=await doc.getPage(n);const viewport=p.getViewport({scale:1.5});const canvas=createCanvas(Math.ceil(viewport.width),Math.ceil(viewport.height));await p.render({canvasContext:canvas.getContext('2d'),viewport,canvas}).promise;await writeFile(`evidence/research/${name}-page-${n}.png`,canvas.toBuffer('image/png'));}}
