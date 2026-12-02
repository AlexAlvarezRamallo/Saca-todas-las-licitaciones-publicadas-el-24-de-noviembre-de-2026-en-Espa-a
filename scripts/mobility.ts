import {download} from '../src/acquire.ts';import {writeFile} from 'node:fs/promises';
const url='https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso744343/es_doc/index.html';
const r=await download(url);await writeFile('evidence/raw/mobility.html',r.body);console.log(new TextDecoder().decode(r.body).split('\n').filter(l=>/descargarFichero\('|\.pdf<|hist[oó]rico/i.test(l)).join('\n'));
