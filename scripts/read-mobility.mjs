import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';import {readFile,writeFile} from 'node:fs/promises';
for(const name of ['mobility-ppt','mobility-cuadro','mobility-pcap','mobility-anexos']){const doc=await getDocument({data:new Uint8Array(await readFile(`evidence/raw/${name}.pdf`)),useSystemFonts:true}).promise;let text='';for(let i=1;i<=doc.numPages;i++){const p=await doc.getPage(i);text+=`\n\nPÃGINA ${i}\n`+(await p.getTextContent()).items.map(x=>x.str??'').join(' ');}await writeFile(`evidence/research/${name}.txt`,text);console.log(name,doc.numPages,text.slice(0,25000));}

