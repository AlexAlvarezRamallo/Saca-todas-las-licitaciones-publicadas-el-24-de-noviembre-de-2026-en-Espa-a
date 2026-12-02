# Licitaciones de desarrollo web, software e IA

Fecha objetivo: **2026-11-24**. Consulta: **02/12/2026**.

**3 incluido · 103 excluidos · 13 pendientes. Cobertura incompleta.**

No se acredita una lista exhaustiva ni ausencia de otras coincidencias. Se completaron el procesamiento del archivo mensual agregado y una consulta concreta de datos abiertos catalana; la cobertura territorial nacional sigue incompleta. Los descartes documentales sí se han cerrado en los casos indicados.

## Metodología

- Ámbito: anuncios iniciales de licitación publicados oficialmente el 24/11/2026 en España, relacionados con desarrollo web, desarrollo de software o IA. La formación o la compra de licencias/hardware sin desarrollo confirmado no bastan.
- Umbral estrictamente inferior a 70.000 € aplicado al presupuesto base de licitación total sin IVA, no al valor estimado ni al importe de adjudicación. Importes exactos en euros, con dos decimales como máximo; no se infiere IVA cuando falta.
- Se registran por separado PBL con IVA y valor estimado. Un lote inferior al umbral con PBL total >=70.000 € queda como caso de alcance para revisión; no se incluye automáticamente.
- Fecha decisoria: publicación del anuncio inicial, no actualización del feed, firma de memoria, comienzo de ejecución, cierre, adjudicación o formalización. Se conservan publicaciones y horas originales; zona oficial no confirmada queda pendiente.
- Fuentes oficiales como evidencia. Resultados de buscadores y agregadores solo para descubrimiento. Pistas no verificadas permanecen pendientes y sin importes oficiales atribuidos.
- Mobility Lab: anuncio, PCAP, cuadro, PPT y anexos examinados. La prórroga eleva el VEC documental a 84.000 €, sin alterar el PBL inicial de 42.000 €. Discrepancias y ambigüedades se muestran sin inventar aclaraciones.
- Las páginas citadas de PDF son ordinales del archivo salvo mención de página impresa. PDF con texto extraíble en documentos revisados; no se detectó necesidad de OCR. Prueba simulada de escaneado solo verifica su derivación a revisión manual.
- Fecha de trabajo 02/12/2026, Europe/Madrid. Instantes de descarga reales en evidence/*.json; checkedAt es fecha de corte de esta entrega, no hora exacta de cada consulta. No se publica ni se presenta oferta.
- Revisión ampliada: procesado íntegro del ZIP oficial de noviembre de plataformas agregadas sin menores: 52 ficheros ATOM, 24.245 entradas/versiones; 102 candidatos distintos por CPV 48/72 o texto amplio con alguna publicación el 24/11. Son registros/versiones, no 24.245 licitaciones nuevas del día. Se registra cada candidato y se deduplica con los perfiles ya identificados.
- Datos abiertos PSCP: consulta completa del campo data_publicacio_anunci del día objetivo, 257 filas recuperadas de 257 (incluye lotes). Cribado CPV y texto: 20 filas / 19 expedientes. Se revisó el histórico inicial para evitar contar rectificaciones. Este conjunto puede no conservar todas las versiones históricas; no sustituye un histórico íntegro.
- Fuente oficial Euskadi de procedimientos recientes: 524 registros, 36 fechados el 24/11; es una ventana limitada, no un archivo exhaustivo.
- El alcance incluye consultoría técnica directamente relacionada con el desarrollo web, identificada expresamente como tal (ICUB). Las compras de licencias estándar requieren desarrollo confirmado en el PPT; no basta con que sean software.
- Instantes UTC con Z en JSON PSCP se conservan; se calcula Europe/Madrid (CET, UTC+1 en estas fechas) y se contrasta la visualización del navegador. Las zonas sin respaldo siguen pendientes.

## Limitaciones

- Cobertura nacional incompleta: haber agotado un ZIP y una consulta concreta no demuestra exhaustividad de España ni recepción íntegra de todas las plataformas en PLACSP.
- Archivo mensual de licitaciones alojadas en PLACSP: nuevos intentos agotaron 60 s. El canal de contratos menores no está procesado íntegramente. Otras comunidades y ciudades autónomas siguen sin consulta independiente completa.
- Agregadas: archivo mensual completo, pero el anuncio inicial más antiguo conservado puede no ser el histórico íntegro del origen. Feeds incrementales y ZIP no se interpretan como censo de licitaciones iniciales del día.
- La consulta completa de datos abiertos catalana filtra el campo de anuncio vigente: puede reflejar rectificaciones y modificaciones posteriores. No prueba ausencia de otros anuncios iniciales del día que hayan cambiado de fecha en el conjunto.
- Persisten candidatos sin PCAP/PPT o sin fecha inicial confirmada; Burgos, Calvià y Gesplan no se elevan a incluidos. RTVA se resuelve: el perfil oficial confirma publicación inicial del 25/11, por lo que queda excluido.
- ICUB: contraste TED del cierre pendiente; Mobility: VEC discrepante, zona y fórmulas abiertas; Reus: fórmula por componentes frente a oferta total y denominador cero. La inclusión acredita los filtros del objetivo, no que todos los campos carezcan de dudas.

## Cobertura de fuentes

| Fuente / territorio | Estado | Acceso real | Agregación | Limitaciones |
| --- | --- | --- | --- | --- |
| PLACSP: perfiles alojados / Estatal y entidades alojadas | limitada | Portada y datos abiertos consultados. Feed en dominio contrataciondelestado.es: timeout. Dominio alternativo oficial .gob.es: raíz recibida (183 entradas); página next: timeout. Los dos enlaces individuales revisados devolvieron Request Rejected pese a HTTP 200. Reintentos: next con 45 s e intento de ZIP mensual con 60 s agotados. https://contrataciondelestado.es/wps/portal/plataforma | Perfiles alojados y agregados son conjuntos distintos según la página oficial de datos abiertos. | Solo raíz del feed (cabecera 30/11/2026), sin completar paginación hasta el día objetivo. Dos descartes adicionales por fecha. Sin cobertura nacional acreditada. |
| PLACSP: plataformas agregadas / Interconexión autonómica | limitada | Dominio original: timeout. Raíz en contrataciondelsectorpublico.gob.es recibida (161 entradas, cabecera 02/12/2026); siguiente página: timeout. Revisión ampliada: páginas incrementales 2–8 accesibles; se pasa al ZIP mensual completo, documentado como canal separado. https://contrataciondelestado.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores.atom | Raíz agregada recibida con identificador de agente Gobierno de Navarra. No se verificó lista completa de plataformas en páginas históricas; el conjunto excluye menores. | Feed incremental sin agotar; ZIP mensual procesado íntegramente como fuente separada, sin equivaler a censo nacional. |
| Contratación Pública en Euskadi / País Vasco | limitada | Búsquedas indexadas, perfiles, fichas PDF y pliegos descargados. https://www.contratacion.euskadi.eus/ | Hay canal agregado estatal; correspondencia de los anuncios revisados con PLACSP no contrastada. | Revisión documental de candidatos completada; búsqueda territorial y paginación incompletas. |
| Plataforma de Serveis de Contractació Pública / Cataluña | limitada | Índice web y Playwright con JavaScript; fases iniciales contrastadas en tres candidatos. https://contractaciopublica.cat/ | Interconexión prevista en marco general; transmisión efectiva del día no comprobada. | No se completó el buscador territorial. Índice y navegador difieren una hora; zona oficial pendiente. |
| Junta de Andalucía: perfiles y licitaciones / Andalucía | limitada | Frontend público accesible. Buscador repetido incluyendo menores: RTVA localizado; perfil y anuncio confirman 25/11/2026. Consulta puntual, no cobertura territorial completa. https://www.juntadeandalucia.es/temas/contratacion-publica/perfiles-licitaciones.html | No verificada para el día solicitado. | No se completó la búsqueda paginada ni se verificó la publicación de RTVA. |
| Universidad de Granada: contratación electrónica / Universidad de Granada (no toda Andalucía) | limitada | Dos fichas oficiales verificadas para descarte. https://econtra.ugr.es/licitacion/ | Ficha UGR/2026/0114 muestra enlace a PLACSP; no se verificó sincronización. | Solo candidatos localizados; no inventario completo del día. |
| Contratos Públicos de Galicia / Galicia | limitada | Portada y buscador identificados; consultas indexadas. https://contratosdegalicia.gal/ | La portada oficial confirma interconexión con PLACSP. | No se ejecutó el formulario paginado por fecha; cero candidatos indexados no equivale a cero licitaciones. |
| Portal de Contratación Pública de Madrid / Comunidad de Madrid | limitada | Portada y consulta indexada. https://contratos-publicos.comunidad.madrid/ | No comprobada para el día solicitado. | El formulario requiere JavaScript; búsqueda del día incompleta. |
| Portal de Contratación de Navarra / Navarra | limitada | Acceso devolvió cero líneas legibles; búsqueda indexada sin candidato confirmado. https://hacienda.navarra.es/sicpportal/ | No comprobada. | No se acreditó búsqueda ni paginación. |
| Resto de comunidades y ciudades autónomas / Aragón, Asturias, Illes Balears, Canarias, Cantabria, Castilla-La Mancha, Castilla y León, Comunitat Valenciana, Extremadura, La Rioja, Murcia, Ceuta y Melilla | no consultada | Marco oficial y convenios identificados; no consulta independiente de cada portal. https://www.hacienda.gob.es/es-es/areas%20tematicas/contratacion/junta%20consultiva%20de%20contratacion%20administrativa/paginas/conveniosccaa.aspx | Hacienda describe publicación directa o agregación; no prueba de entrega efectiva de cada plataforma para 24/11/2026. | Pendiente identificar y revisar cada fuente autonómica y local relevante. No se presupone cobertura por obligación normativa. |
| PLACSP: ZIP mensual plataformas agregadas sin menores / Plataformas agregadas; alcance efectivo del archivo | completa | ZIP descargado, 52/52 ATOM procesados; 24.245 entradas/versiones. evidence/recheck/monthly/agregadas-coverage.json. https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | Se acredita contenido recibido en este archivo, no totalidad de obligaciones de remisión. | Completa solo la lectura del archivo de noviembre, no el censo nacional ni el histórico de cada perfil. |
| Datos abiertos PSCP — consulta del día / Cataluña / conjunto y campo consultados | completa | 257/257 filas; paginación agotada. 20 filas candidatas, 19 expedientes. https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json | Contrastado con XML agregado y documentos originales para los nuevos incluidos. | Datos actualizables; fecha de anuncio puede ser rectificación. No es histórico íntegro de versiones. |
| Euskadi: datos abiertos de contrataciones recientes / País Vasco / ventana reciente | limitada | 524 registros leídos; 36 del 24/11. Mobility y Parlamento contrastados; nuevo caso de 190.000 € descartado. https://opendata.euskadi.eus/contenidos/ds_contrataciones/ultimas_contrataciones_admin/opendata/contratos.json | Coincidencias cruzadas con ZIP agregado. | Ventana reciente; no cubre todos los estados ni histórico completo. |

## Registro de búsquedas de cobertura

Páginas [1] significa primera respuesta indexada revisada; no una página del buscador oficial ni cobertura íntegra de sus resultados. Los recuentos se refieren a los candidatos registrados en esta entrega, no al total que anunció un motor de búsqueda. Las consultas de contraste de títulos, identificadores y documentos se conservan en el código y evidencias de investigación.

| ID | Fuente | Pasada | Consulta | Canal / fecha | Páginas | Paginación completa | Candidatos registrados | Errores |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Q01 | placsp | 1 | site:contrataciondelestado.es "24/11/2026" software | buscador web sobre dominio oficial / 2026-12-02 | 1 | no | 0 /  | Sin error registrado; cobertura parcial |
| Q02 | placsp | 1 | "24/11/2026" licitación desarrollo software web inteligencia artificial | descubrimiento web general / 2026-12-02 | 1 | no | 1 / ugr-114 | Sin error registrado; cobertura parcial |
| Q03 | placsp | 1 | "24 de noviembre de 2026" licitación software | descubrimiento web general / 2026-12-02 | 1 | no | 0 /  | Sin error registrado; cobertura parcial |
| Q04 | catalunya | 1 | site:contractaciopublica.cat "24/11/2026" ("desenvolupament" OR "web") | buscador web sobre dominio oficial / 2026-12-02 | 1 | no | 3 / blanes, csuc-e2688, vall-hebron | Sin error registrado; cobertura parcial |
| Q05 | euskadi | 1 | site:contratacion.euskadi.eus "24/11/2026" software | buscador web sobre dominio oficial / 2026-12-02 | 1 | no | 1 / ejie-154 | Sin error registrado; cobertura parcial |
| Q06 | galicia | 1 | site:contratosdegalicia.gal "24-11-2026" | buscador web sobre dominio oficial / 2026-12-02 | 1 | no | 0 /  | Sin error registrado; cobertura parcial |
| Q07 | placsp | 1 | site:contrataciondelestado.es "24/11/2026" "722" | buscador web sobre dominio oficial / 2026-12-02 | 1 | no | 0 /  | Sin error registrado; cobertura parcial |
| Q08 | galicia | 1 | site:contratosdegalicia.gal "24/11/2026" software | buscador web sobre dominio oficial / 2026-12-02 | 1 | no | 0 /  | Sin error registrado; cobertura parcial |
| Q09 | andalucia | 1 | site:juntadeandalucia.es "24/11/2026" "software" | buscador web sobre dominio oficial / 2026-12-02 | 1 | no | 0 /  | Sin error registrado; cobertura parcial |
| Q10 | euskadi | 1 | site:contratacion.euskadi.eus "24/11/2026" "desarrollo" | buscador web sobre dominio oficial / 2026-12-02 | 1 | no | 0 /  | Sin error registrado; cobertura parcial |
| Q11 | placsp | 1 | "24/11/2026" "desarrollo" "licitación" "60.000" | descubrimiento web general / 2026-12-02 | 1 | no | 0 /  | Sin error registrado; cobertura parcial |
| Q12 | placsp | 1 | "24/11/2026" "web" "licitación" "presupuesto" | descubrimiento web general / 2026-12-02 | 1 | no | 1 / pv-962 | Sin error registrado; cobertura parcial |
| Q13 | placsp | 1 | "24/11/2026" "inteligencia artificial" "licitación" España | descubrimiento web general / 2026-12-02 | 1 | no | 1 / ugr-114 | Sin error registrado; cobertura parcial |
| Q14 | galicia | 1 | site:contratosdegalicia.gal "24/11/2026" "desenvolvemento" | buscador web sobre dominio oficial / 2026-12-02 | 1 | no | 0 /  | Sin error registrado; cobertura parcial |
| Q15 | placsp | 2 | "24/11/2026" "desarrollo web" licitación | descubrimiento web general / 2026-12-02 | 1 | no | 1 / gesplan-lead | Sin error registrado; cobertura parcial |
| Q16 | galicia | 2 | site:contratosdegalicia.gal "24/11/2026" ("software" OR "web" OR "intelixencia") | buscador web sobre dominio oficial / 2026-12-02 | 1 | no | 0 /  | Sin error registrado; cobertura parcial |
| Q17 | madrid | 2 | site:contratos-publicos.comunidad.madrid "24/11/2026" ("desarrollo" OR "software") | buscador web sobre dominio oficial / 2026-12-02 | 1 | no | 0 /  | Sin error registrado; cobertura parcial |
| Q18 | navarra | 2 | site:contrataciones.navarra.es "24/11/2026" ("web" OR "software" OR "inteligencia") | buscador web sobre dominio oficial / 2026-12-02 | 1 | no | 0 /  | Sin error registrado; cobertura parcial |
| Q19 | andalucia | 2 | site:juntadeandalucia.es "24/11/2026" ("desarrollo de software" OR "desarrollo web" OR "inteligencia artificial") licitación | buscador web sobre dominio oficial / 2026-12-02 | 1 | no | 1 / rtva-404035 | Sin error registrado; cobertura parcial |
| Q20 | catalunya | 2 | site:contractaciopublica.cat "24/11/2026" "desenvolupament" "Pressupost base" | buscador web sobre dominio oficial / 2026-12-02 | 1 | no | 0 /  | Sin error registrado; cobertura parcial |
| Q21 | catalunya | 2 | site:contractaciopublica.cat "24/11/2026" "desenvolupament" "licitació" "sense IVA" | buscador web sobre dominio oficial / 2026-12-02 | 1 | no | 0 /  | Sin error registrado; cobertura parcial |
| Q22 | euskadi | 2 | site:contratacion.euskadi.eus "24/11/2026" ("programación" OR "adimen" OR "web") | buscador web sobre dominio oficial / 2026-12-02 | 1 | no | 0 /  | Sin error registrado; cobertura parcial |
| Q23 | galicia | 2 | site:contratosdegalicia.gal "24-11-2026" ("web" OR "software") | buscador web sobre dominio oficial / 2026-12-02 | 1 | no | 0 /  | Sin error registrado; cobertura parcial |
| Q24 | placsp | 2 | "24/11/2026" "aplicación" "licitación" "presupuesto" España | descubrimiento web general / 2026-12-02 | 1 | no | 2 / burgos-lead, calvia-lead | Sin error registrado; cobertura parcial |
| Q25 | catalunya | 2 | site:contractaciopublica.cat "24/11/2026" "intel·ligència artificial" "licitació" | buscador web sobre dominio oficial / 2026-12-02 | 1 | no | 0 /  | Sin error registrado; cobertura parcial |
| Q26 | placsp | 2 | site:contrataciondelestado.es "24-11-2026" "web" | buscador web sobre dominio oficial / 2026-12-02 | 1 | no | 0 /  | Sin error registrado; cobertura parcial |
| Q27 | placsp | 2 | "24/11/2026" licitación ("72262000" OR "72230000" OR "72413000") | descubrimiento web general / 2026-12-02 | 1 | no | 2 / ugr-106, mobility-2026-02 | Sin error registrado; cobertura parcial |
| Q28 | euskadi | 2 | site:contratacion.euskadi.eus "Mobility Lab" "24/11/2026" | buscador web sobre dominio oficial / 2026-12-02 | 1 | no | 1 / mobility-2026-02 | Sin error registrado; cobertura parcial |
| Q29 | placsp | 2 | https://contrataciondelestado.es/sindicacion/sindicacion_643/licitacionesPerfilesContratanteCompleto3.atom | feed oficial / 2026-12-02 | ninguna | no | 0 /  | Timeout tras 15 segundos; no se recibió página. |
| Q30 | agregadas | 2 | https://contrataciondelestado.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores.atom | feed oficial / 2026-12-02 | ninguna | no | 0 /  | Timeout tras 15 segundos; no se recibió página. |
| Q31 | placsp | 2 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_643/licitacionesPerfilesContratanteCompleto3.atom | feed oficial / 2026-12-02 | 1 | no | 2 / selae-336, selae-301 | Raíz recibida: 183 entradas; next agotó 15 s. Cabecera actualizada 30/11/2026. No se alcanzó la ventana del 24/11. |
| Q32 | agregadas | 2 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores.atom | feed oficial / 2026-12-02 | 1 | no | 0 /  | Raíz recibida: 161 entradas; next agotó 15 s. No se alcanzó la ventana del 24/11. |
| recheck-rtva | andalucia | 2 | numeroExpediente 404035; todos los procedimientos, incluidos menores | Buscador oficial: 1 resultado; perfil de expediente contrastado. Completa solo esta consulta puntual. / 2026-12-02 | 1 | sí | 1 / rtva-404035 | Sin error registrado; cobertura parcial |
| recheck-archive | placsp-agregadas-mensual | 2 | Todos los 52 ATOM del ZIP; publicación 24/11 y CPV 48/72 o software/programari/programación/desarrollo/desenvolup/web/portal/aplicación/IA/digital/informática. | ZIP oficial; 24.245 entradas/versiones procesadas / 2026-12-02 | 1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52 | sí | 102 / recheck-ag-1, recheck-ag-2, recheck-ag-3, recheck-ag-4, recheck-ag-5, recheck-ag-6, recheck-ag-7, recheck-ag-8, recheck-ag-9, recheck-ag-10, recheck-ag-11, vall-hebron, recheck-ag-12, recheck-ag-13, recheck-ag-14, recheck-ag-15, recheck-ag-16, recheck-ag-17, recheck-ag-18, recheck-ag-19, recheck-ag-20, recheck-ag-21, recheck-ag-22, recheck-ag-23, recheck-ag-24, recheck-ag-25, recheck-ag-26, ejie-154, pv-962, recheck-ag-27, recheck-ag-28, recheck-ag-29, recheck-ag-30, recheck-ag-31, recheck-ag-32, recheck-ag-33, recheck-ag-34, recheck-ag-35, recheck-ag-36, recheck-ag-37, recheck-ag-38, recheck-ag-39, recheck-ag-40, recheck-ag-41, recheck-ag-42, recheck-ag-43, recheck-ag-44, recheck-ag-45, recheck-ag-46, recheck-ag-47, recheck-ag-48, mobility-2026-02, recheck-ag-49, recheck-ag-50, recheck-ag-51, recheck-ag-52, recheck-ag-53, recheck-ag-54, recheck-ag-55, recheck-ag-56, recheck-ag-57, recheck-ag-58, recheck-ag-59, recheck-ag-60, recheck-ag-61, recheck-ag-62, recheck-ag-63, recheck-ag-64, recheck-ag-65, recheck-ag-66, recheck-ag-67, recheck-ag-68, recheck-ag-69, recheck-ag-70, recheck-ag-71, recheck-ag-72, recheck-ag-73, recheck-ag-74, recheck-ag-75, recheck-ag-76, recheck-ag-77, recheck-ag-78, recheck-ag-79, recheck-ag-80, recheck-ag-81, recheck-ag-82, recheck-ag-83, recheck-ag-84, recheck-ag-85, recheck-ag-86, recheck-ag-87, recheck-ag-88, recheck-ag-89, recheck-ag-90, recheck-ag-91, recheck-ag-92, recheck-ag-93, recheck-ag-94, recheck-ag-95, recheck-ag-96, recheck-ag-97, recheck-ag-98 | Sin error registrado; cobertura parcial |
| recheck-cat | cat-open-day | 2 | data_publicacio_anunci >= 2026-11-24T00:00:00 AND < 2026-11-25T00:00:00; sin restricción CPV inicial; cribado posterior amplio. | Socrata oficial: count 257, limit 500, offset 0, recibidas 257 / 2026-12-02 | 1 | sí | 19 / recheck-ag-43, recheck-ag-60, recheck-ag-64, recheck-ag-44, recheck-ag-38, recheck-ag-46, recheck-cat-99, recheck-ag-63, recheck-ag-97, recheck-cat-100, recheck-ag-45, recheck-cat-101, recheck-ag-42, recheck-ag-39, recheck-cat-102, recheck-cat-103, recheck-cat-104, recheck-cat-105, recheck-ag-96 | Sin error registrado; cobertura parcial |
| recheck-eu | eu-open-recent | 2 | JSON completo reciente; fecha 24/11 y objetos web/software/IA. | JSON oficial 524 registros / 36 del día / 2026-12-02 | 1 | no | 3 / mobility-2026-02, pv-962, recheck-ag-92 | Fuente limitada a ventana reciente |

## Expedientes y candidatos

### 2026-02 — incluido

**Contratación del servicio integral de comunicación, difusión y gestión del entorno digital de Mobility Lab Vitoria-Gasteiz, incluyendo la comunicación y diseminación de los proyectos del Programa del Espacio de Datos.**

Órgano: Fundación Vitoria-Gasteiz Araba Mobility Lab. Identificador: G09637703. ID interno: mobility-2026-02.

Decisión: Convocatoria del día objetivo, presupuesto total sin IVA inferior al umbral y desarrollo web exigido expresamente en el PPT §3.7.

Anuncio oficial: https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso744343/es_doc/index.html.

#### Qué piden

Servicio de comunicación y gestión digital que incluye diseñar nuevas páginas y secciones y desarrollar funcionalidades web. Exige mantenimiento del CMS, SEO, accesibilidad, analítica, seguridad e integraciones; también definición funcional y coordinación de implantación de un CRM. Entregables: planificación editorial, informes mensuales con KPIs, memoria anual, documentación de cambios y repositorio de materiales. El desarrollo web forma parte de un servicio más amplio de comunicación.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 42000 | 50820 | 84000 |

Importes literales: {"budgetNet":"42.000,00 euros","budgetGross":"50.820 euros","estimatedValueCuadro":"84.000,00 euros","estimatedValueAnuncio":"42.000"}.

Duración: 12 meses desde el día siguiente a la formalización.

Prórrogas: Una prórroga de un año; 42.000,00 € adicionales sin IVA.

Pago: Transferencia bancaria. Facturación mensual: (importe de adjudicación + IVA) / 12; vencimiento máximo de 30 días naturales (PPT §8). Cuadro U: abonos a mes vencido el día 25 o siguiente hábil, previa conformidad y acreditación mensual de salarios/cotizaciones. Ambas previsiones se conservan; no se ha verificado su conciliación.

#### Baremo

| Criterio | Puntos | Tipo | Cómo se calcula | Evidencia |
| --- | --- | --- | --- | --- |
| Oferta económica | 50 | automatico | P = 50 · (B₀ / BMáx). B₀: baja porcentual de la oferta; BMáx: mayor baja de las ofertas no excluidas por anormalidad. | Cuadro M, p. 6 |
| Experiencia acreditada del licitador | 15 | automatico | Hasta 5 puntos por proyectos vinculados a espacios de experimentación; hasta 5 a espacios de datos; hasta 5 a movilidad y logística. Certificados de buena ejecución con objeto, importe, fecha y satisfacción. No consta escala por número de certificados. | Cuadro M, pp. 6–7 |
| Metodología y planes de organización | 30 | juicio | Metodología/organización/planificación: 7; estrategia y dinamización: 8; capacidad operativa y contenidos: 6; entorno web y CRM: 6; seguimiento e informes: 3. | Cuadro M, pp. 7–8 |
| Mejoras sin coste | 5 | juicio | Captación/dinamización adicional: hasta 1,5; oportunidades en eventos/proyectos europeos: hasta 2,5; formación, mentoring o acompañamiento: hasta 1. | Cuadro M, p. 8 |

Fórmula: P = 50 · B₀ / BMáx

Variables: P: puntos de la empresa candidata. B₀: baja de su oferta, en %. BMáx: baja máxima, en %, entre las candidatas no excluidas por ser declaradas anormalmente bajas o desproporcionadas. Para los ejemplos: B₀ = 100 · (42.000 − oferta sin IVA) / 42.000.

Límites: El pliego no resuelve BMáx = 0 (todas las ofertas sin baja): la división queda indefinida. Tampoco establece escala intermedia para los 15 puntos de experiencia. Solicitar aclaración al órgano; no se inventa una regla.

Anormalidad:

- Un licitador: oferta inferior al PBL sin IVA en más de 25 puntos porcentuales (para 42.000 €, menos de 31.500 €).
- Dos: oferta inferior a la otra en más de 20 puntos porcentuales.
- Tres: ofertas inferiores en más de 10 puntos porcentuales a la media; excluir del cómputo la oferta más alta si supera la media en más de 10 puntos. El texto añade: «se considerará anormal, la baja superior a las 25 unidades porcentuales». Se conserva esta redacción; no se aclara expresamente su base en esa frase.
- Cuatro o más: ofertas inferiores a la media en más de 10 puntos porcentuales. Recalcular la media sin las superiores a la media en más de 10 puntos; si quedan menos de tres, utilizar las tres ofertas de menor cuantía.
- Presunción inicial, no exclusión automática: cinco días hábiles desde la comunicación para justificar la oferta. Cuadro N, pp. 8–9; PCAP §7.4 remite al cuadro.

#### Cierre

09/12/2026 23:59. Zona oficial: pendiente de confirmar. Plataforma: Licitación electrónica del Gobierno Vasco (KPE). https://www.contratacion.euskadi.eus/KPELicitacion

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-24 | 24/11/2026 12:28 | sin confirmar | https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso744343/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

PCAP, PPT y cuadro fechados 18/11/2026, descargados 02/12/2026. Perfil sin históricos; no se observó rectificación.

| Documento | Enlace | Estado |
| --- | --- | --- |
| Anuncio / perfil oficial | https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso744343/es_doc/index.html | consultado; sin históricos en la página descargada |
| Ficha oficial PDF | https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso744343/es_doc/adjuntos/fichaExpediente.pdf | consultada en fuente oficial |
| Cuadro de características (18/11/2026) | https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6562009&R01HNoPortal=true | descargado y revisado |
| PCAP (18/11/2026) | https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6562007&R01HNoPortal=true | descargado y revisado |
| PPT (18/11/2026) | https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6562008&R01HNoPortal=true | descargado y revisado |
| Anexos | https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6562010&R01HNoPortal=true | descargados y revisados; modelos de declaraciones y oferta |

#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| initialDate | Anuncio oficial | Cabecera: Fecha de publicación | https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso744343/es_doc/index.html | verificado |  |
| budgetNet | Cuadro de características | B.1, p. 1 | https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6562009&R01HNoPortal=true | verificado |  |
| budgetGross | Cuadro de características | B, p. 2 | https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6562009&R01HNoPortal=true | verificado |  |
| estimatedValue | Cuadro de características | B.1, p. 1 | https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6562009&R01HNoPortal=true | verificado |  |
| estimatedValueDiscrepancy | Anuncio oficial | Datos económicos: valor estimado 42.000 | https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso744343/es_doc/index.html | verificado |  |
| scope | PPT | §3.7, PDF pp. 7–8 (impresas 5–6) | https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6562008&R01HNoPortal=true | verificado |  |
| summary | PPT | §3.2–3.8, PDF pp. 4–9 | https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6562008&R01HNoPortal=true | verificado |  |
| duration | Cuadro de características | R, p. 9 | https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6562009&R01HNoPortal=true | verificado |  |
| payment | PPT | §8, PDF p. 11 (impresa 9) | https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6562008&R01HNoPortal=true | verificado |  |
| paymentAlternative | Cuadro de características | U, pp. 10–11 | https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6562009&R01HNoPortal=true | verificado |  |
| criteria | Cuadro de características | M, pp. 6–8 | https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6562009&R01HNoPortal=true | verificado |  |
| abnormality | Cuadro de características | N, pp. 8–9 | https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6562009&R01HNoPortal=true | verificado |  |
| abnormalityReference | PCAP | §7.4, PDF pp. 8–9 (impresas 6–7) | https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6562007&R01HNoPortal=true | verificado |  |
| deadline | Anuncio oficial | Fecha límite de presentación | https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso744343/es_doc/index.html | verificado |  |
| deadlineContrast | Cuadro de características | I, p. 4: 15 días naturales desde el siguiente a la publicación; no fija hora | https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6562009&R01HNoPortal=true | verificado |  |
| timezone | Anuncio oficial | Publicación y cierre: zona no indicada | https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso744343/es_doc/index.html | pendiente | No se presupone Europe/Madrid sin confirmación de la plataforma. |
| version | Perfil oficial | Histórico: No existe información de históricos | https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso744343/es_doc/index.html | verificado | No se observó rectificación; no acredita ausencia futura. |
| identification | Anuncio oficial | Cabecera y organismo contratante | https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso744343/es_doc/index.html | verificado |  |
| lots | Cuadro de características | A.2, p. 1: no división en lotes | https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6562009&R01HNoPortal=true | verificado |  |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997692; actualizado 2026-11-24T13:27:36.929+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |

#### Discrepancias

- Valor estimado: 42.000 € en anuncio frente a 84.000 € en cuadro B.1, que desglosa 42.000 € iniciales + 42.000 € de prórroga. Se usa 84.000 € documental con discrepancia abierta; el PBL sin IVA coincide y determina la inclusión. No se halló rectificación que la resuelva.
- Pago: PPT §8 establece máximo 30 días naturales; cuadro U fija abonos el día 25 o siguiente hábil. Se conservan ambas previsiones.
- El perfil y algunos documentos llaman al programa «Espacio de Datos» y los pliegos «Datos Espaciales»; se mantiene el título del perfil y se citan los títulos documentales originales.

#### Pendiente / ausente / inaccesible

- Zona horaria oficial de publicación y cierre no confirmada.
- Aclaración del valor estimado discrepante y conciliación de las previsiones de pago.
- Regla de puntuación cuando BMáx = 0 y escala de experiencia no explicitadas.

### 962/2026 — excluido

**Servicios de mantenimiento de equipos y aplicaciones informáticas**

Órgano: Parlamento Vasco. Identificador: S0133001H. ID interno: pv-962.

Decisión: PPT: mantenimiento de hardware, centralita y entorno de virtualización; no exige desarrollo web, software a medida ni IA.

Anuncio oficial: https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso766292/es_doc/index.html.

#### Qué piden

Mantenimiento onsite, repuestos, incidencias y administración de infraestructura; excluido tras leer el PPT.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 45700 | 55297 | 45700 |

Importes literales: {"budgetNet":"45.700","budgetGross":"55.297"}.

Duración: Pendiente de verificar

Prórrogas: Pendiente de verificar

Pago: Pendiente de verificar

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No verificada

Variables: No verificadas

Límites: No se ha reconstruido una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

Pendiente de verificar. Zona oficial: pendiente de confirmar. Plataforma: Pendiente de verificar. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-24 | 24/11/2026 14:31 | sin confirmar | https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso766292/es_doc/index.html |

#### Lotes

| Lote | Objeto | PBL sin IVA | Relevante |
| --- | --- | --- | --- |
| 1 | Huawei | 3700 | false |
| 2 | Librerías de cintas | 12000 | false |
| 3 | Mitel | 17000 | false |
| 4 | HPE Simplivity | 13000 | false |

#### Documentos y versión

Versión documental no determinada

| Documento | Enlace | Estado |
| --- | --- | --- |
| PPT | https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6559819&R01HNoPortal=true | revisado |
| PCAP | https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6559794&R01HNoPortal=true | descargado |
| Ficha PDF | https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso766292/es_doc/adjuntos/fichaExpediente.pdf | revisada |

#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| scope | PPT | §1–2.1, pp. 2–4 | https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6559819&R01HNoPortal=true | verificado |  |
| budgetNet | Ficha oficial PDF | p. 7 | https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso766292/es_doc/adjuntos/fichaExpediente.pdf | verificado |  |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997611; actualizado 2026-11-24T15:11:52.888+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |

#### Discrepancias

- El HTML de trazabilidad repite 45.700 como PBL de cada lote; la ficha PDF desglosa 3.700, 12.000, 17.000 y 13.000.
- PPT lote 1 menciona 2025, mientras §2.1 fija 2027; no afecta a la exclusión por alcance.

#### Pendiente / ausente / inaccesible

Ver los campos no extraídos y el estado de cada documento.

### 2026/15089Q — excluido

**Desarrollo y puesta en marcha del nuevo portal web municipal**

Órgano: Ajuntament de Blanes. Identificador: P1702600F. ID interno: blanes.

Decisión: Convocatoria inicial de 23/10/2026 y PBL de 163.323,84 €; la publicación del 24/11 es la fase de evaluación.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/fe8fbff7-5ea7-4921-9a12-14f4e9994adb/300916671.

#### Qué piden

Alcance pendiente de contraste documental.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 163323.84 | 197621.85 | 195988.61 |

Importes literales: {}.

Duración: Pendiente de verificar

Prórrogas: Pendiente de verificar

Pago: Pendiente de verificar

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No verificada

Variables: No verificadas

Límites: No se ha reconstruido una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

Pendiente de verificar. Zona oficial: pendiente de confirmar. Plataforma: Pendiente de verificar. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-10-23 | 23/10/2026 15:26 (navegador Europe/Madrid) | Europe/Madrid (contexto del navegador; zona oficial sin confirmar) | https://contractaciopublica.cat/ca/detall-publicacio/fe8fbff7-5ea7-4921-9a12-14f4e9994adb/300916671 |
| evaluacion | 2026-11-24 | 24/11/2026 09:58 (navegador); 08:58 (índice web) | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/fe8fbff7-5ea7-4921-9a12-14f4e9994adb/300939523 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Versión documental no determinada

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| initialDate | Anuncio inicial PSCP | Información complementaria | https://contractaciopublica.cat/ca/detall-publicacio/fe8fbff7-5ea7-4921-9a12-14f4e9994adb/300916671 | verificado |  |
| budgetNet | Anuncio inicial PSCP | Objeto | https://contractaciopublica.cat/ca/detall-publicacio/fe8fbff7-5ea7-4921-9a12-14f4e9994adb/300916671 | verificado |  |

#### Discrepancias

- El índice web y el navegador muestran una hora de diferencia; no se normaliza sin confirmar la zona de la fuente.

#### Pendiente / ausente / inaccesible

Ver los campos no extraídos y el estado de cada documento.

### E2688 — excluido

**Actualización OJS y nuevo tema para revistas EAPC**

Órgano: Consorci de Serveis Universitaris de Catalunya. Identificador: Q5856253I. ID interno: csuc-e2688.

Decisión: Anuncio inicial de 09/11/2026. El 24/11 corresponde al inicio de ejecución, no a la publicación inicial.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/04ba034e-e4fd-455b-ba5b-7969dfde14e2/300933123.

#### Qué piden

Alcance pendiente de contraste documental.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 3900 | 4719 | 3900 |

Importes literales: {}.

Duración: Pendiente de verificar

Prórrogas: Pendiente de verificar

Pago: Pendiente de verificar

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No verificada

Variables: No verificadas

Límites: No se ha reconstruido una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

Pendiente de verificar. Zona oficial: pendiente de confirmar. Plataforma: Pendiente de verificar. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-09 | 09/11/2026 12:46 (navegador Europe/Madrid) | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/04ba034e-e4fd-455b-ba5b-7969dfde14e2/300933123 |
| adjudicacion | 2026-11-23 | 23/11/2026 11:50 (navegador); 10:50 (índice web) | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/04ba034e-e4fd-455b-ba5b-7969dfde14e2/300947206 |
| formalizacion | 2026-11-25 | 25/11/2026 14:42 (índice web) | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/04ba034e-e4fd-455b-ba5b-7969dfde14e2/300951007 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Versión documental no determinada

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| initialDate | Anuncio inicial PSCP | Información complementaria | https://contractaciopublica.cat/ca/detall-publicacio/04ba034e-e4fd-455b-ba5b-7969dfde14e2/300933123 | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

Ver los campos no extraídos y el estado de cada documento.

### CSE/AH01/1101476885/26/PO — excluido

**Mantenimiento, evolución e integración del ecosistema digital**

Órgano: ICS - Hospital Universitari Vall Hebron. Identificador: no verificado. ID interno: vall-hebron.

Decisión: La convocatoria inicial identificada en el histórico oficial es de 2026-07-20.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/7598498a-550b-41d9-8b3b-aa3e7b1e47ca/300949495.

#### Qué piden

Alcance pendiente de contraste documental.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 117347 | 141989.87 | 234694 |

Importes literales: {}.

Duración: Pendiente de verificar

Prórrogas: Pendiente de verificar

Pago: Pendiente de verificar

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No verificada

Variables: No verificadas

Límites: No se ha reconstruido una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

Pendiente de verificar. Zona oficial: pendiente de confirmar. Plataforma: Pendiente de verificar. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| adjudicacion | 2026-11-24 | 24/11/2026 16:14 (navegador Europe/Madrid) | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/7598498a-550b-41d9-8b3b-aa3e7b1e47ca/300949495 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Versión documental no determinada

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| budgetNet | Publicación PSCP | Objeto y adjudicación | https://contractaciopublica.cat/ca/detall-publicacio/7598498a-550b-41d9-8b3b-aa3e7b1e47ca/300949495 | verificado |  |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20132767; actualizado 2026-11-24T20:00:29.289+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- Fecha inicial no extraída; existe enlace al anuncio inicial 300879075. No necesaria para excluir por importe.

### UGR/2026/0114 — excluido

**Adquisición de un sistema de inteligencia artificial generativa**

Órgano: Rectorado de la Universidad de Granada. Identificador: no verificado. ID interno: ugr-114.

Decisión: PBL sin impuestos de 5.000.000 €, superior al umbral.

Anuncio oficial: https://econtra.ugr.es/licitacion/descargaAdjuntoPub?idAdjunto=195392.

#### Qué piden

Alcance pendiente de contraste documental.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 5000000 | 6050000 | No verificado |

Importes literales: {}.

Duración: Pendiente de verificar

Prórrogas: Pendiente de verificar

Pago: Pendiente de verificar

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No verificada

Variables: No verificadas

Límites: No se ha reconstruido una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

Pendiente de verificar. Zona oficial: pendiente de confirmar. Plataforma: Pendiente de verificar. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-24 | 24 - 11 - 2026 | sin confirmar | https://econtra.ugr.es/licitacion/descargaAdjuntoPub?idAdjunto=195392 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Versión documental no determinada

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| budgetNet | Información general UGR | p. 1 | https://econtra.ugr.es/licitacion/descargaAdjuntoPub?idAdjunto=195392 | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

Ver los campos no extraídos y el estado de cada documento.

### UGR/2026/0106 — excluido

**Desarrollo, mantenimiento y gestión de sistemas digitales de la Facultad de Ciencias**

Órgano: Rectorado de la Universidad de Granada. Identificador: no verificado. ID interno: ugr-106.

Decisión: La fecha oficial de publicación es 23/11/2026; el 24/11 es inicio del plazo.

Anuncio oficial: https://econtra.ugr.es/licitacion/descargaAdjuntoPub?idAdjunto=195321.

#### Qué piden

Alcance pendiente de contraste documental.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 16661.16 | 20160 | No verificado |

Importes literales: {}.

Duración: Pendiente de verificar

Prórrogas: Pendiente de verificar

Pago: Pendiente de verificar

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No verificada

Variables: No verificadas

Límites: No se ha reconstruido una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

Pendiente de verificar. Zona oficial: pendiente de confirmar. Plataforma: Pendiente de verificar. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-23 | 23 - 11 - 2026 | sin confirmar | https://econtra.ugr.es/licitacion/descargaAdjuntoPub?idAdjunto=195321 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Versión documental no determinada

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| initialDate | Información general UGR | p. 1 | https://econtra.ugr.es/licitacion/descargaAdjuntoPub?idAdjunto=195321 | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

Ver los campos no extraídos y el estado de cada documento.

### EJIE-2026-154 — excluido

**Suministro de suscripciones para productos Microsoft 2027**

Órgano: EJIE, S.A. - Sociedad Informática del Gobierno Vasco. Identificador: A01022664. ID interno: ejie-154.

Decisión: PBL sin IVA de 133.391,40 €, superior al umbral.

Anuncio oficial: https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso766539/es_doc/adjuntos/fichaExpediente.pdf.

#### Qué piden

Alcance pendiente de contraste documental.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 133391.4 | 161403.59 | No verificado |

Importes literales: {}.

Duración: Pendiente de verificar

Prórrogas: Pendiente de verificar

Pago: Pendiente de verificar

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No verificada

Variables: No verificadas

Límites: No se ha reconstruido una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

Pendiente de verificar. Zona oficial: pendiente de confirmar. Plataforma: Pendiente de verificar. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-24 | 24/11/2026 14:35 | sin confirmar | https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso766539/es_doc/adjuntos/fichaExpediente.pdf |
| desconocido | 2026-11-27 | 27/11/2026 11:40 (última publicación; tipo sin confirmar) | sin confirmar | https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso766539/es_doc/adjuntos/fichaExpediente.pdf |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Versión documental no determinada

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| budgetNet | Ficha oficial PDF | p. 1 | https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso766539/es_doc/adjuntos/fichaExpediente.pdf | verificado |  |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261128_030105.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997610; actualizado 2026-11-27T13:14:05.222+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

Ver los campos no extraídos y el estado de cada documento.

### CONTR 2026 0000404035 — excluido

**Asesoramiento técnico en IA para aplicaciones de apoyo a las oposiciones 2027**

Órgano: Agencia Pública Empresarial de la Radio y Televisión de Andalucía. Identificador: Q4191001I. ID interno: rtva-404035.

Decisión: Resuelto en nueva consulta: el buscador y el perfil oficial confirman publicación inicial el 25/11/2026, no el día objetivo 24/11.

Anuncio oficial: https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc-front-publico/perfiles-licitaciones/detalle-licitacion?idExpediente=1039522.

#### Qué piden

Alcance pendiente de contraste documental.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 14900 | 18029 | 14900 |

Importes literales: {}.

Duración: 12 meses (anuncio)

Prórrogas: Pendiente de verificar

Pago: Pendiente de verificar

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No verificada

Variables: No verificadas

Límites: No se ha reconstruido una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

10/12/2026 10:00. Zona oficial: pendiente de confirmar. Plataforma: SIREC. https://www.juntadeandalucia.es/licitacion-electronica/

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-25 | 2026-11-25T13:35:12+0100 (anuncio); expediente 13:35:23+0100 | UTC+01:00 explícita en respuesta oficial | https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc-front-publico/perfiles-licitaciones/detalle-licitacion?idExpediente=1039522 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Versión documental no determinada

| Documento | Enlace | Estado |
| --- | --- | --- |
| Anuncio | https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc_sirec_documentacion/rest/descargar/anuncio/963371 | consultado |
| Invitación y memoria técnica | https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc_sirec_documentacion/rest/descargar/documento/446819 | consultada parcialmente; firmas no son fecha de publicación |

#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| budgetNet | Anuncio | p. 2 | https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc_sirec_documentacion/rest/descargar/anuncio/963371 | verificado |  |
| initialDate | Anuncio | Sin fecha de publicación explícita; pie 25/11/2026 | https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc_sirec_documentacion/rest/descargar/anuncio/963371 | pendiente |  |
| initialDate | Buscador oficial SIREC y perfil | anuncios[0].fechaPublicacion; evidence/recheck/rtva-search.json y rtva-detail.json | https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc-front-publico/perfiles-licitaciones/detalle-licitacion?idExpediente=1039522 | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- Baremo completo, regla de anormalidad, versiones y zona horaria.

### 2026000129/SERV/HAC (identificador pendiente de fuente oficial) — pendiente

**Mantenimiento de control de presencia y tabletas de firma biométrica**

Órgano: Ayuntamiento de Burgos (pendiente de contraste). Identificador: no verificado. ID interno: burgos-lead.

Decisión: Pista de búsqueda: falta acceso al anuncio oficial y PPT para determinar si hay desarrollo; no se incluyen importes secundarios como verificados.

Anuncio oficial: pendiente de localizar.

Pista de descubrimiento (no evidencia oficial): https://licto.es/licitaciones/castilla-y-leon/burgos/servicio-de-mantenimiento-del-sistema-de-control-de-presencia-y-de-las-tabletas-de-firma-electronica-biometrica-2026000129servhac

#### Qué piden

Alcance pendiente de contraste documental.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| No verificado | No verificado | No verificado |

Importes literales: {}.

Duración: Pendiente de verificar

Prórrogas: Pendiente de verificar

Pago: Pendiente de verificar

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No verificada

Variables: No verificadas

Límites: No se ha reconstruido una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

Pendiente de verificar. Zona oficial: pendiente de confirmar. Plataforma: Pendiente de verificar. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |


#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Versión documental no determinada

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |


#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- Identificación oficial, publicación inicial, importes, documentos, alcance y condiciones.

### Sin identificar: pista Calvià A3NNUVA — pendiente

**Suministro SaaS A3NNUVA y mantenimiento**

Órgano: Calvià 2000, S.A. (pendiente de contraste). Identificador: no verificado. ID interno: calvia-lead.

Decisión: Pista de búsqueda sin evidencia oficial accesible. Una licencia estándar no basta: falta comprobar si el PPT exige desarrollo.

Anuncio oficial: pendiente de localizar.

Pista de descubrimiento (no evidencia oficial): https://licitaciones.io/licitacion/licitacion-de-saas-gestion-rrhh-y-nominas-a3innuva-c9430bde1a52

#### Qué piden

Alcance pendiente de contraste documental.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| No verificado | No verificado | No verificado |

Importes literales: {}.

Duración: Pendiente de verificar

Prórrogas: Pendiente de verificar

Pago: Pendiente de verificar

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No verificada

Variables: No verificadas

Límites: No se ha reconstruido una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

Pendiente de verificar. Zona oficial: pendiente de confirmar. Plataforma: Pendiente de verificar. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |


#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Versión documental no determinada

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |


#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- Expediente oficial, publicación inicial, presupuesto y alcance del PPT.

### 24802/2026 (identificador pendiente de fuente oficial) — pendiente

**Mantenimiento de seguridad y desarrollos evolutivos web/software de Gesplan**

Órgano: Gestión y Planeamiento Territorial y Medioambiental, S.A. (pendiente de contraste). Identificador: no verificado. ID interno: gesplan-lead.

Decisión: Pista secundaria informa de adjudicación publicada el 24/11, no convocatoria inicial; pendiente de contraste oficial para cerrar la clasificación.

Anuncio oficial: https://contrataciondelestado.es/wps/poc?uri=deeplink:detalle_licitacion&idEvl=5ONOXKbqfcW8ebB%2FXTwy0A%3D%3D.

Pista de descubrimiento (no evidencia oficial): https://www.alicitar.es/licitacion/31178728/servicio-denominado-mantenimiento-de-seguridad-desarrollos-evolutivos-y-desarrol

#### Qué piden

Alcance pendiente de contraste documental.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| No verificado | No verificado | No verificado |

Importes literales: {}.

Duración: Pendiente de verificar

Prórrogas: Pendiente de verificar

Pago: Pendiente de verificar

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No verificada

Variables: No verificadas

Límites: No se ha reconstruido una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

Pendiente de verificar. Zona oficial: pendiente de confirmar. Plataforma: Pendiente de verificar. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |


#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Versión documental no determinada

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| officialProfile | Perfil PLACSP | Reintento 02/12/2026; gesplan-official-check.json | https://contrataciondelestado.es/wps/poc?uri=deeplink:detalle_licitacion&idEvl=5ONOXKbqfcW8ebB%2FXTwy0A%3D%3D | inaccesible | HTTP 200 con Request Rejected; no se acepta como contenido oficial verificado. |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- Tipo de anuncio y fechas oficiales; presupuesto y documentos originales.
- Deeplink oficial localizado en nueva revisión; contenido del perfil aún sin validar.

### 26/336 — excluido

**Mantenimiento correctivo, soporte técnico y actualización de software de un servidor HP**

Órgano: Comisión de Contratación de la Sociedad Estatal Loterías y Apuestas del Estado, S.M.E., S.A.. Identificador: A86171964. ID interno: selae-336.

Decisión: El feed oficial sitúa la convocatoria inicial antes del día objetivo; el 24/11 corresponde a adjudicación. Descartado por fecha, sin evaluar alcance técnico.

Anuncio oficial: https://contrataciondelestado.es/wps/poc?uri=deeplink:detalle_licitacion&idEvl=QZI0BcodmlYZDGvgaZEVxQ%3D%3D.

#### Qué piden

Alcance pendiente de contraste documental.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 2700 | 3267 | 2700 |

Importes literales: {}.

Duración: Pendiente de verificar

Prórrogas: Pendiente de verificar

Pago: Pendiente de verificar

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No verificada

Variables: No verificadas

Límites: No se ha reconstruido una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

Pendiente de verificar. Zona oficial: pendiente de confirmar. Plataforma: Pendiente de verificar. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-10-09 | 2026-10-09 | sin confirmar | https://contrataciondelestado.es/wps/poc?uri=deeplink:detalle_licitacion&idEvl=QZI0BcodmlYZDGvgaZEVxQ%3D%3D |
| adjudicacion | 2026-11-24 | 2026-11-24 (ValidNoticeInfo DOC_CAN_ADJ) | sin confirmar | https://contrataciondelestado.es/wps/poc?uri=deeplink:detalle_licitacion&idEvl=QZI0BcodmlYZDGvgaZEVxQ%3D%3D |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Versión documental no determinada

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| initialDate | Feed oficial PLACSP | entry 26/336 / ValidNoticeInfo / DOC_CN | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_643/licitacionesPerfilesContratanteCompleto3.atom | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados: exclusión resuelta por fecha en el feed oficial.
- Enlace al anuncio individual sin verificar; raíz del feed descargada y conservada.

### 26/301 — excluido

**Actualización de versiones y soporte técnico de software Toad**

Órgano: Comisión de Contratación de la Sociedad Estatal Loterías y Apuestas del Estado, S.M.E., S.A.. Identificador: A86171964. ID interno: selae-301.

Decisión: El feed oficial sitúa la convocatoria inicial antes del día objetivo; el 24/11 corresponde a adjudicación. Descartado por fecha, sin evaluar alcance técnico.

Anuncio oficial: https://contrataciondelestado.es/wps/poc?uri=deeplink:detalle_licitacion&idEvl=YCwQJ4KkzldxseVhcqrkhw%3D%3D.

#### Qué piden

Alcance pendiente de contraste documental.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 32000 | 38720 | 32000 |

Importes literales: {}.

Duración: Pendiente de verificar

Prórrogas: Pendiente de verificar

Pago: Pendiente de verificar

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No verificada

Variables: No verificadas

Límites: No se ha reconstruido una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

Pendiente de verificar. Zona oficial: pendiente de confirmar. Plataforma: Pendiente de verificar. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-09-10 | 2026-09-10 | sin confirmar | https://contrataciondelestado.es/wps/poc?uri=deeplink:detalle_licitacion&idEvl=YCwQJ4KkzldxseVhcqrkhw%3D%3D |
| adjudicacion | 2026-11-24 | 2026-11-24 (ValidNoticeInfo DOC_CAN_ADJ) | sin confirmar | https://contrataciondelestado.es/wps/poc?uri=deeplink:detalle_licitacion&idEvl=YCwQJ4KkzldxseVhcqrkhw%3D%3D |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Versión documental no determinada

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| initialDate | Feed oficial PLACSP | entry 26/301 / ValidNoticeInfo / DOC_CN | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_643/licitacionesPerfilesContratanteCompleto3.atom | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados: exclusión resuelta por fecha en el feed oficial.
- Enlace al anuncio individual sin verificar; raíz del feed descargada y conservada.

### 1952 — excluido

**Servicio de mantenimiento, desarrollos evolutivos, actualizaciones y soporte y acompañamiento al usuario para Microsoft Dynamics 365 Business Central**

Órgano: Sociedad Pública de Gestión Ambiental, IHOBE, S.A.-Director general. Identificador: no verificado. ID interno: recheck-ag-1.

Decisión: La fecha DOC_CN inicial conservada es 2026-11-02; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso748809/es_doc/index.html.

#### Qué piden

Servicio de mantenimiento, desarrollos evolutivos, actualizaciones y soporte y acompañamiento al usuario para Microsoft Dynamics 365 Business Central

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 25200 | No verificado | 75600 |

Importes literales: {"feedTaxExclusiveAmount":"25200","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"75600"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-02 | DOC_CN 2026-11-02 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso748809/es_doc/index.html |
| rectificacion | 2026-11-16 | DOC_CN 2026-11-16 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso748809/es_doc/index.html |
| rectificacion | 2026-11-18 | DOC_CN 2026-11-18 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso748809/es_doc/index.html |
| rectificacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso748809/es_doc/index.html |
| rectificacion | 2026-11-25 | DOC_CN 2026-11-25 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso748809/es_doc/index.html |
| rectificacion | 2026-11-27 | DOC_CN 2026-11-27 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso748809/es_doc/index.html |
| rectificacion | 2026-11-30 | DOC_CN 2026-11-30 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso748809/es_doc/index.html |
| rectificacion | 2026-11-30 | DOC_CN 2026-11-30 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso748809/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261201_030043.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20825532; actualizado 2026-11-30T11:12:17.794+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261201_030043.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20825532 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 50/2026-8044F — excluido

**Suministro de la licencia del software para la realización y gestión de las copias de seguridad de los servidores municipales.**

Órgano: Ayuntamiento de Leioa-Alcaldia. Identificador: no verificado. ID interno: recheck-ag-2.

Decisión: La fecha DOC_CN inicial conservada es 2026-11-10; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso758222/es_doc/index.html.

#### Qué piden

Suministro de la licencia del software para la realización y gestión de las copias de seguridad de los servidores municipales.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 5418.9 | No verificado | 5418.9 |

Importes literales: {"feedTaxExclusiveAmount":"5418.9","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"5418.9"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-10 | DOC_CN 2026-11-10 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso758222/es_doc/index.html |
| rectificacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso758222/es_doc/index.html |
| rectificacion | 2026-11-25 | DOC_CN 2026-11-25 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso758222/es_doc/index.html |
| rectificacion | 2026-11-25 | DOC_CN 2026-11-25 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso758222/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20881484; actualizado 2026-11-25T15:11:34.568+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20881484 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### CON-2026-SE-0044 — excluido

**Licitación para la adjudicación del contrato de servicio de mantenimiento, evolución y asesoramiento MS POWER BI**

Órgano: ALOKABIDE - Sociedad de Alquiler S.A.-Director General de ALOKABIDE. Identificador: no verificado. ID interno: recheck-ag-3.

Decisión: La fecha DOC_CN inicial conservada es 2026-11-03; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso753437/es_doc/index.html.

#### Qué piden

Licitación para la adjudicación del contrato de servicio de mantenimiento, evolución y asesoramiento MS POWER BI

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 187000 | No verificado | 607750 |

Importes literales: {"feedTaxExclusiveAmount":"187000","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"607750"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-03 | DOC_CN 2026-11-03 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso753437/es_doc/index.html |
| rectificacion | 2026-11-05 | DOC_CN 2026-11-05 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso753437/es_doc/index.html |
| rectificacion | 2026-11-19 | DOC_CN 2026-11-19 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso753437/es_doc/index.html |
| rectificacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso753437/es_doc/index.html |
| rectificacion | 2026-11-25 | DOC_CN 2026-11-25 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso753437/es_doc/index.html |
| licitacion | 2026-11-03 | DOC_CN 2026-11-03 — DOUE | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso753437/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_1.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20831508; actualizado 2026-11-25T11:11:55.576+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_1.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20831508 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 2026/02231 — excluido

**Suministro, instalación y puesta en marcha de un detector digital neonatal compatible con el equipo instalado en el Servicio de Radiología de la OSI BilbaoBasurto.**

Órgano: OSAKIDETZA - Servicio Vasco de Salud -Director Gerente. Identificador: no verificado. ID interno: recheck-ag-4.

Decisión: La fecha DOC_CN inicial conservada es 2026-11-03; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/exposakisap2026002231/es_doc/index.html.

#### Qué piden

Suministro, instalación y puesta en marcha de un detector digital neonatal compatible con el equipo instalado en el Servicio de Radiología de la OSI BilbaoBasurto.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 27000 | No verificado | 27000 |

Importes literales: {"feedTaxExclusiveAmount":"27000","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"27000"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-03 | DOC_CN 2026-11-03 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/exposakisap2026002231/es_doc/index.html |
| rectificacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/exposakisap2026002231/es_doc/index.html |
| rectificacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/exposakisap2026002231/es_doc/index.html |
| rectificacion | 2026-11-25 | DOC_CN 2026-11-25 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/exposakisap2026002231/es_doc/index.html |
| rectificacion | 2026-11-25 | DOC_CN 2026-11-25 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/exposakisap2026002231/es_doc/index.html |
| rectificacion | 2026-11-26 | DOC_CN 2026-11-26 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/exposakisap2026002231/es_doc/index.html |
| rectificacion | 2026-11-26 | DOC_CN 2026-11-26 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/exposakisap2026002231/es_doc/index.html |
| rectificacion | 2026-11-27 | DOC_CN 2026-11-27 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/exposakisap2026002231/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261128_030105.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20831337; actualizado 2026-11-27T13:14:12.711+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261128_030105.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20831337 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### B071-2026-00019 — excluido

**Servicio para programación y dinamizaciónde actividades socioeducativas parajuventud e infancia**

Órgano: Ayuntamiento de Muskiz-Junta de Gobierno Local. Identificador: no verificado. ID interno: recheck-ag-5.

Decisión: La fecha DOC_CN inicial conservada es 2026-10-01; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3663195/es_doc/index.html.

#### Qué piden

Servicio para programación y dinamizaciónde actividades socioeducativas parajuventud e infancia

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 1363239.68 | No verificado | 1363239.68 |

Importes literales: {"feedTaxExclusiveAmount":"1363239.68","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"1363239.68"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-10-01 | DOC_CN 2026-10-01 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3663195/es_doc/index.html |
| rectificacion | 2026-11-09 | DOC_CN 2026-11-09 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3663195/es_doc/index.html |
| rectificacion | 2026-11-14 | DOC_CN 2026-11-14 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3663195/es_doc/index.html |
| rectificacion | 2026-11-16 | DOC_CN 2026-11-16 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3663195/es_doc/index.html |
| rectificacion | 2026-11-23 | DOC_CN 2026-11-23 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3663195/es_doc/index.html |
| rectificacion | 2026-11-23 | DOC_CN 2026-11-23 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3663195/es_doc/index.html |
| rectificacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3663195/es_doc/index.html |
| rectificacion | 2026-11-25 | DOC_CN 2026-11-25 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3663195/es_doc/index.html |
| licitacion | 2026-10-01 | DOC_CN 2026-10-01 — DOUE | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3663195/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_1.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20606821; actualizado 2026-11-25T11:11:49.323+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_1.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20606821 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### EXPT26-00040 — excluido

**implantación del erp microsoft dynamics 365 business central**

Órgano: Sociedad Andaluza para el Desarrollo de las Telecomunicaciones, S.A. (SANDETEL). Identificador: no verificado. ID interno: recheck-ag-6.

Decisión: El presupuesto total sin IVA publicado alcanza o supera 70.000 €; no cumple el umbral.

Anuncio oficial: https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc_sirec/perfiles-licitaciones/detalle-licitacion.jsf?idExpediente=1036313.

#### Qué piden

implantación del erp microsoft dynamics 365 business central

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 739656 | No verificado | 739656 |

Importes literales: {"feedTaxExclusiveAmount":"739656","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"739656"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc_sirec/perfiles-licitaciones/detalle-licitacion.jsf?idExpediente=1036313 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261128_030105.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20858411; actualizado 2026-11-27T13:43:03.779+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261128_030105.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20858411 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 1260/2025 — excluido

**És objecte del present plec la contractació promoguda pel departament de Cultura, consistent en la licitació contracte administratiu per a la prestació del servei de transport muntatge i desmuntatge d'infraestructures per a esdeveniments en els diferents equipaments i espais municipals de les activitats que realitzi l'ajuntament. 

L’objecte del contracte és la realització del servei de transport, muntatge, desmuntatge, d'infraestructures temporals, i de lloguer, si s’escau, i suport a activitats artístiques, culturals, esportives, socials, festives i altres, organitzades o coorganitzades per l’Ajuntament de Parets del Vallès que es desenvolupin en l’interior d’equipaments o en espais exteriors (carrers, places i parcs).**

Órgano: Ajuntament de Parets del Vallès. Identificador: no verificado. ID interno: recheck-ag-7.

Decisión: La fecha DOC_CN inicial conservada es 2025-10-03; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/81b7617d-6f49-4bfb-bf50-8918c7889ef6/300949889.

#### Qué piden

És objecte del present plec la contractació promoguda pel departament de Cultura, consistent en la licitació contracte administratiu per a la prestació del servei de transport muntatge i desmuntatge d'infraestructures per a esdeveniments en els diferents equipaments i espais municipals de les activitats que realitzi l'ajuntament. 

L’objecte del contracte és la realització del servei de transport, muntatge, desmuntatge, d'infraestructures temporals, i de lloguer, si s’escau, i suport a activitats artístiques, culturals, esportives, socials, festives i altres, organitzades o coorganitzades per l’Ajuntament de Parets del Vallès que es desenvolupin en l’interior d’equipaments o en espais exteriors (carrers, places i parcs).

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 127089.7 | No verificado | 216052.49 |

Importes literales: {"feedTaxExclusiveAmount":"127089.7","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"216052.49"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2025-10-03 | DOC_CN 2025-10-03 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/81b7617d-6f49-4bfb-bf50-8918c7889ef6/300949889 |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/81b7617d-6f49-4bfb-bf50-8918c7889ef6/300949889 |
| desconocido | 2026-11-25 | DOC_FORM 2026-11-25 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/81b7617d-6f49-4bfb-bf50-8918c7889ef6/300949889 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_1.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/18100400; actualizado 2026-11-25T10:06:53.876+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_1.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/18100400 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### LAN/A-70/2025 — excluido

**Consultoría y apoyo experto para la optimización de recursos de orientación a través del desarrollo de una solución informática basada en tecnologías de inteligencia artificial.**

Órgano: LANBIDE, Servicio Vasco de Empleo-Director /a General de LANBIDE-Servicio Vasco de Empleo. Identificador: no verificado. ID interno: recheck-ag-8.

Decisión: La fecha DOC_CN inicial conservada es 2025-07-29; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso635114/es_doc/index.html.

#### Qué piden

Consultoría y apoyo experto para la optimización de recursos de orientación a través del desarrollo de una solución informática basada en tecnologías de inteligencia artificial.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 160000 | No verificado | 160000 |

Importes literales: {"feedTaxExclusiveAmount":"160000","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"160000"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2025-07-29 | DOC_CN 2025-07-29 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso635114/es_doc/index.html |
| rectificacion | 2025-07-30 | DOC_CN 2025-07-30 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso635114/es_doc/index.html |
| rectificacion | 2025-08-14 | DOC_CN 2025-08-14 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso635114/es_doc/index.html |
| rectificacion | 2025-08-18 | DOC_CN 2025-08-18 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso635114/es_doc/index.html |
| rectificacion | 2025-08-18 | DOC_CN 2025-08-18 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso635114/es_doc/index.html |
| rectificacion | 2025-08-18 | DOC_CN 2025-08-18 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso635114/es_doc/index.html |
| rectificacion | 2025-08-19 | DOC_CN 2025-08-19 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso635114/es_doc/index.html |
| rectificacion | 2025-09-11 | DOC_CN 2025-09-11 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso635114/es_doc/index.html |
| rectificacion | 2025-10-01 | DOC_CN 2025-10-01 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso635114/es_doc/index.html |
| rectificacion | 2025-10-22 | DOC_CN 2025-10-22 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso635114/es_doc/index.html |
| adjudicacion | 2025-11-10 | DOC_CAN_ADJ 2025-11-10 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso635114/es_doc/index.html |
| desconocido | 2025-12-03 | DOC_FORM 2025-12-03 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso635114/es_doc/index.html |
| desconocido | 2026-11-24 | DOC_MOD 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso635114/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_1.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/17757344; actualizado 2026-11-25T08:42:03.046+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_1.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/17757344 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### EJIE-2026-149 — excluido

**Servicios de Mantenimiento Evolutivo del Sistema Registro General de Aguas de la Agencia Vasca del Agua para el periodo 2026-2028**

Órgano: EJIE, S.A. - Sociedad Informática del Gobierno Vasco-Director General, Presidente, Vicepresidente del Consejo de Administración o Consejo de Administraci. Identificador: no verificado. ID interno: recheck-ag-9.

Decisión: El presupuesto total sin IVA publicado alcanza o supera 70.000 €; no cumple el umbral.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso766541/es_doc/index.html.

#### Qué piden

Servicios de Mantenimiento Evolutivo del Sistema Registro General de Aguas de la Agencia Vasca del Agua para el periodo 2026-2028

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 205811.14 | No verificado | 205811.14 |

Importes literales: {"feedTaxExclusiveAmount":"205811.14","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"205811.14"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso766541/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_1.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997551; actualizado 2026-11-25T08:42:00.217+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_1.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997551 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 2026/00795 — excluido

**Mantenimiento del software DietTools para la Gestión de la Cocina y Menús a la Carta de los hospitales de Osakidetza**

Órgano: OSAKIDETZA - Servicio Vasco de Salud -Director General. Identificador: no verificado. ID interno: recheck-ag-10.

Decisión: El presupuesto total sin IVA publicado alcanza o supera 70.000 €; no cumple el umbral.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/exposakisap2026000795/es_doc/index.html.

#### Qué piden

Mantenimiento del software DietTools para la Gestión de la Cocina y Menús a la Carta de los hospitales de Osakidetza

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 254071.32 | No verificado | 474266.46 |

Importes literales: {"feedTaxExclusiveAmount":"254071.32","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"474266.46"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/exposakisap2026000795/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_1.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997552; actualizado 2026-11-25T08:41:59.840+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_1.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997552 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### LAN/A-08/2027 — excluido

**Provisión de contenidos web en Lanbide.euskadi.eus**

Órgano: LANBIDE, Servicio Vasco de Empleo-Director /a General de LANBIDE-Servicio Vasco de Empleo. Identificador: no verificado. ID interno: recheck-ag-11.

Decisión: La fecha DOC_CN inicial conservada es 2026-10-22; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751687/es_doc/index.html.

#### Qué piden

Provisión de contenidos web en Lanbide.euskadi.eus

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 99173.54 | No verificado | 198347.08 |

Importes literales: {"feedTaxExclusiveAmount":"99173.54","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"198347.08"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-10-22 | DOC_CN 2026-10-22 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751687/es_doc/index.html |
| rectificacion | 2026-10-23 | DOC_CN 2026-10-23 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751687/es_doc/index.html |
| rectificacion | 2026-10-26 | DOC_CN 2026-10-26 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751687/es_doc/index.html |
| rectificacion | 2026-11-10 | DOC_CN 2026-11-10 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751687/es_doc/index.html |
| rectificacion | 2026-11-16 | DOC_CN 2026-11-16 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751687/es_doc/index.html |
| rectificacion | 2026-11-16 | DOC_CN 2026-11-16 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751687/es_doc/index.html |
| rectificacion | 2026-11-23 | DOC_CN 2026-11-23 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751687/es_doc/index.html |
| rectificacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751687/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_1.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20761853; actualizado 2026-11-25T08:41:53.054+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_1.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20761853 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### L2/2026 — excluido

**Contratación del servicio de gestión y monitorización de las bases de datos de Oracle Database Appliance (ODA) de SIGMA.**

Órgano: Sigma Gestión Universitaria, A.I.E. (M.P.). Identificador: no verificado. ID interno: recheck-ag-12.

Decisión: La fecha DOC_CN inicial conservada es 2026-04-01; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/c698d081-b502-4dc4-ac4b-e62807c97da0/300949558.

#### Qué piden

Contratación del servicio de gestión y monitorización de las bases de datos de Oracle Database Appliance (ODA) de SIGMA.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 67200 | No verificado | 208992 |

Importes literales: {"feedTaxExclusiveAmount":"67200","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"208992"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-04-01 | DOC_CN 2026-04-01 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/c698d081-b502-4dc4-ac4b-e62807c97da0/300949558 |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/c698d081-b502-4dc4-ac4b-e62807c97da0/300949558 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/19382929; actualizado 2026-11-24T18:01:18.589+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/19382929 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 601.2026.151 — excluido

**Serveis de integració de noves càmeres al sistema de videovigilància i desenvolupament d’una plataforma de Pre-Producció del Projecte executiu d'implantació de videocàmeres a Plaça Reial a la ciutat de Barcelona (Agrupació 1.4)**

Órgano: Barcelona d'Infraestructures Municipals SA. Identificador: no verificado. ID interno: recheck-ag-13.

Decisión: El presupuesto total sin IVA publicado alcanza o supera 70.000 €; no cumple el umbral.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/a4ddcf6f-8230-40f8-8d6f-dfd22cff7631/300949523.

#### Qué piden

Serveis de integració de noves càmeres al sistema de videovigilància i desenvolupament d’una plataforma de Pre-Producció del Projecte executiu d'implantació de videocàmeres a Plaça Reial a la ciutat de Barcelona (Agrupació 1.4)

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 83048.26 | No verificado | 99657.91 |

Importes literales: {"feedTaxExclusiveAmount":"83048.26","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"99657.91"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| adjudicacion | 2026-11-16 | DOC_CAN_ADJ 2026-11-16 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/a4ddcf6f-8230-40f8-8d6f-dfd22cff7631/300949523 |
| desconocido | 2026-11-24 | DOC_FORM 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/a4ddcf6f-8230-40f8-8d6f-dfd22cff7631/300949523 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20924055; actualizado 2026-11-24T18:01:08.691+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20924055 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 601.2026.149 — pendiente

**Serveis de integració de noves càmeres al sistema de videovigilància i desenvolupament d’una plataforma de Pre-Producció del Projecte executiu d'implantació de videocàmeres a l’avinguda Catedral a la ciutat de Barcelona.**

Órgano: Barcelona d'Infraestructures Municipals SA. Identificador: no verificado. ID interno: recheck-ag-14.

Decisión: Falta contrastar el alcance y/o la publicación inicial y los importes con los documentos del perfil.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/b57ca3cc-d3fb-4598-b82f-be079816bbcd/300949514.

#### Qué piden

Serveis de integració de noves càmeres al sistema de videovigilància i desenvolupament d’una plataforma de Pre-Producció del Projecte executiu d'implantació de videocàmeres a l’avinguda Catedral a la ciutat de Barcelona.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 35313.93 | No verificado | 42376.71 |

Importes literales: {"feedTaxExclusiveAmount":"35313.93","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"42376.71"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| adjudicacion | 2026-11-17 | DOC_CAN_ADJ 2026-11-17 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/b57ca3cc-d3fb-4598-b82f-be079816bbcd/300949514 |
| desconocido | 2026-11-24 | DOC_FORM 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/b57ca3cc-d3fb-4598-b82f-be079816bbcd/300949514 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20943714; actualizado 2026-11-24T18:01:06.727+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20943714 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### SA-2027-95 — pendiente

**Subscripció de la plataforma de descoberta que permet accedir a la informació que contenen els recursos bibliogràfics digital subscrits per la Biblioteca (bases de dades, revistes i llibres), especialitzada en ciències de la salut.**

Órgano: Departament de Salut. Identificador: no verificado. ID interno: recheck-ag-15.

Decisión: Falta contrastar el alcance y/o la publicación inicial y los importes con los documentos del perfil.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/0d890773-18bc-4c5d-a3fa-9037193cae5a/300949508.

#### Qué piden

Subscripció de la plataforma de descoberta que permet accedir a la informació que contenen els recursos bibliogràfics digital subscrits per la Biblioteca (bases de dades, revistes i llibres), especialitzada en ciències de la salut.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 17171 | No verificado | 17171 |

Importes literales: {"feedTaxExclusiveAmount":"17171","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"17171"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/0d890773-18bc-4c5d-a3fa-9037193cae5a/300949508 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997572; actualizado 2026-11-24T18:01:05.127+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997572 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 8004330008-2026-0011456 — excluido

**Subscripcions de suport dels equips d’electrònica de xarxa de la Diputació de Tarragona, i el suport avançat.**

Órgano: Diputació de Tarragona. Identificador: no verificado. ID interno: recheck-ag-16.

Decisión: La fecha DOC_CN inicial conservada es 2026-09-09; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/87aeb1ab-d0f9-4f3d-bccc-a60fa60acf55/300949491.

#### Qué piden

Subscripcions de suport dels equips d’electrònica de xarxa de la Diputació de Tarragona, i el suport avançat.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 82250 | No verificado | 82250 |

Importes literales: {"feedTaxExclusiveAmount":"82250","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"82250"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-09-09 | DOC_CN 2026-09-09 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/87aeb1ab-d0f9-4f3d-bccc-a60fa60acf55/300949491 |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/87aeb1ab-d0f9-4f3d-bccc-a60fa60acf55/300949491 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20541010; actualizado 2026-11-24T18:00:49.140+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20541010 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### SA-2027-104 — pendiente

**Subscripció del programa de control estadístic Celus per a la gestió automatitzada de les estadístiques d'ús dels recurs bibliogràfics contractats per la Biblioteca**

Órgano: Departament de Salut. Identificador: no verificado. ID interno: recheck-ag-17.

Decisión: Falta contrastar el alcance y/o la publicación inicial y los importes con los documentos del perfil.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/2c4eabd4-7692-4c64-bc94-5d3390adf794/300949488.

#### Qué piden

Subscripció del programa de control estadístic Celus per a la gestió automatitzada de les estadístiques d'ús dels recurs bibliogràfics contractats per la Biblioteca

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 2000 | No verificado | 2000 |

Importes literales: {"feedTaxExclusiveAmount":"2000","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"2000"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/2c4eabd4-7692-4c64-bc94-5d3390adf794/300949488 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997574; actualizado 2026-11-24T18:00:47.845+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997574 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### E26-0161 — excluido

**L’objecte del present contracte és la contractació per part de BCASA del subministrament relatiu a la renovació del llicenciament del programari GE Smallworld GIS, amb mesures de contractació pública sostenible**

Órgano: Barcelona Cicle de l'Aigua, S.A. Identificador: no verificado. ID interno: recheck-ag-18.

Decisión: La fecha DOC_CN inicial conservada es 2026-10-27; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/14102d97-f447-44a8-ae50-b459e8434cfc/300948948.

#### Qué piden

L’objecte del present contracte és la contractació per part de BCASA del subministrament relatiu a la renovació del llicenciament del programari GE Smallworld GIS, amb mesures de contractació pública sostenible

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 26250 | No verificado | 26250 |

Importes literales: {"feedTaxExclusiveAmount":"26250","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"26250"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-10-27 | DOC_CN 2026-10-27 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/14102d97-f447-44a8-ae50-b459e8434cfc/300948948 |
| adjudicacion | 2026-11-23 | DOC_CAN_ADJ 2026-11-23 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/14102d97-f447-44a8-ae50-b459e8434cfc/300948948 |
| desconocido | 2026-11-24 | DOC_FORM 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/14102d97-f447-44a8-ae50-b459e8434cfc/300948948 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20792129; actualizado 2026-11-24T16:05:48.496+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20792129 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### BC-2026-135 — excluido

**Servei de digitalització de documents (publicacions periòdiques, documents impresos i manuscrits i documents gràfics) de la Biblioteca de Catalunya
Dia de visita (opcional) :
El dimecres 26 d’agost de 2026 a les 10 hores al carrer Hospital, 56 de Barcelona. Les empreses interessades a fer la visita hauran d'enviar un correu electrònic a fnavarro@bnc.cat,i a, contractacio@bnc.catper comunicar el seu interès a participar-hi.**

Órgano: Biblioteca de Catalunya. Identificador: no verificado. ID interno: recheck-ag-19.

Decisión: La fecha DOC_CN inicial conservada es 2026-07-13; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/c4d79f15-8de8-432c-9f71-bf67b1574513/300949318.

#### Qué piden

Servei de digitalització de documents (publicacions periòdiques, documents impresos i manuscrits i documents gràfics) de la Biblioteca de Catalunya
Dia de visita (opcional) :
El dimecres 26 d’agost de 2026 a les 10 hores al carrer Hospital, 56 de Barcelona. Les empreses interessades a fer la visita hauran d'enviar un correu electrònic a fnavarro@bnc.cat,i a, contractacio@bnc.catper comunicar el seu interès a participar-hi.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 21428.57 | No verificado | 150000 |

Importes literales: {"feedTaxExclusiveAmount":"21428.57","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"150000"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-07-13 | DOC_CN 2026-07-13 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/c4d79f15-8de8-432c-9f71-bf67b1574513/300949318 |
| adjudicacion | 2026-11-02 | DOC_CAN_ADJ 2026-11-02 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/c4d79f15-8de8-432c-9f71-bf67b1574513/300949318 |
| adjudicacion | 2026-11-02 | DOC_CAN_ADJ 2026-11-02 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/c4d79f15-8de8-432c-9f71-bf67b1574513/300949318 |
| adjudicacion | 2026-11-09 | DOC_CAN_ADJ 2026-11-09 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/c4d79f15-8de8-432c-9f71-bf67b1574513/300949318 |
| desconocido | 2026-11-24 | DOC_FORM 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/c4d79f15-8de8-432c-9f71-bf67b1574513/300949318 |
| desconocido | 2026-11-24 | DOC_FORM 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/c4d79f15-8de8-432c-9f71-bf67b1574513/300949318 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20132471; actualizado 2026-11-24T16:04:22.876+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20132471 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 25003202/2026/01 — excluido

**L’objecte del contracte és el subministrament, instal·lació, configuració i posada en funcionament d’un sistema de simulació per a la formació en el maneig de retroexcavadora, destinat a l’Institut de Mollerussa, incloent-hi tant els elements físics del lloc de simulació com el programari necessari per al desenvolupament d’activitats formatives, pràctiques, exercicis d’avaluació i seguiment de l’aprenentatge, segons les especificacions establertes al Plec de Prescripcions tècniques (PPT, en endavant).**

Órgano: Centres educatius - Serveis Territorials a Lleida. Identificador: no verificado. ID interno: recheck-ag-20.

Decisión: La fecha DOC_CN inicial conservada es 2026-09-21; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/f30b2db0-4ede-4008-b06b-d58f8feef19b/300949274.

#### Qué piden

L’objecte del contracte és el subministrament, instal·lació, configuració i posada en funcionament d’un sistema de simulació per a la formació en el maneig de retroexcavadora, destinat a l’Institut de Mollerussa, incloent-hi tant els elements físics del lloc de simulació com el programari necessari per al desenvolupament d’activitats formatives, pràctiques, exercicis d’avaluació i seguiment de l’aprenentatge, segons les especificacions establertes al Plec de Prescripcions tècniques (PPT, en endavant).

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 100000 | No verificado | 100000 |

Importes literales: {"feedTaxExclusiveAmount":"100000","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"100000"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-09-21 | DOC_CN 2026-09-21 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/f30b2db0-4ede-4008-b06b-d58f8feef19b/300949274 |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/f30b2db0-4ede-4008-b06b-d58f8feef19b/300949274 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20486491; actualizado 2026-11-24T16:04:04.160+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20486491 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### E2486 — excluido

**Contractació conjunta, mitjançant procediment obert subjecte a regulació harmonitzada, de la prestació integrada dels serveis de centre de procés de dades (CPD), infraestructura digital i serveis associats necessaris per donar suport a l’allotjament, processament, emmagatzematge, connectivitat, seguretat i explotació dels sistemes d’informació de les entitats participants, d’acord amb les condicions establertes en aquest Plec i en el Plec de Prescripcions Tècniques.

La contractació té per finalitat posar a disposició de les entitats participants una infraestructura tecnològica comuna, segura, escalable i eficient, que permeti donar resposta a les necessitats presents i futures derivades de la prestació dels seus serveis públics, garantint la continuïtat operativa, la seguretat de la informació, la disponibilitat dels serveis i la racionalització de la despesa pública mitjançant una compra conjunta coordinada pel Consorci de Serveis Universitaris de Catalunya (CSUC).**

Órgano: Consorci de Serveis Universitaris de Catalunya (CSUC). Identificador: no verificado. ID interno: recheck-ag-21.

Decisión: La fecha DOC_CN inicial conservada es 2026-08-07; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/dfc81472-8b63-4010-a82b-bbd5f5c1d8e3/300949262.

#### Qué piden

Contractació conjunta, mitjançant procediment obert subjecte a regulació harmonitzada, de la prestació integrada dels serveis de centre de procés de dades (CPD), infraestructura digital i serveis associats necessaris per donar suport a l’allotjament, processament, emmagatzematge, connectivitat, seguretat i explotació dels sistemes d’informació de les entitats participants, d’acord amb les condicions establertes en aquest Plec i en el Plec de Prescripcions Tècniques.

La contractació té per finalitat posar a disposició de les entitats participants una infraestructura tecnològica comuna, segura, escalable i eficient, que permeti donar resposta a les necessitats presents i futures derivades de la prestació dels seus serveis públics, garantint la continuïtat operativa, la seguretat de la informació, la disponibilitat dels serveis i la racionalització de la despesa pública mitjançant una compra conjunta coordinada pel Consorci de Serveis Universitaris de Catalunya (CSUC).

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 829206.87 | No verificado | 2653461.98 |

Importes literales: {"feedTaxExclusiveAmount":"829206.87","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"2653461.98"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-08-07 | DOC_CN 2026-08-07 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/dfc81472-8b63-4010-a82b-bbd5f5c1d8e3/300949262 |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/dfc81472-8b63-4010-a82b-bbd5f5c1d8e3/300949262 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20272390; actualizado 2026-11-24T16:04:00.722+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20272390 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### CAC-2026-31 — excluido

**Servei TIC integral tipus "Claus en mà" per a l'actualització del Centre de Processament de Dades i de l'electrònica de xarxa del Consell de l'Audiovisual de Catalunya.**

Órgano: Consell de l'Audiovisual de Catalunya. Identificador: no verificado. ID interno: recheck-ag-22.

Decisión: La fecha DOC_CN inicial conservada es 2026-09-29; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/58ebc68f-6241-4999-bce7-ab962d160b42/300949198.

#### Qué piden

Servei TIC integral tipus "Claus en mà" per a l'actualització del Centre de Processament de Dades i de l'electrònica de xarxa del Consell de l'Audiovisual de Catalunya.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 265000 | No verificado | 265000 |

Importes literales: {"feedTaxExclusiveAmount":"265000","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"265000"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-09-29 | DOC_CN 2026-09-29 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/58ebc68f-6241-4999-bce7-ab962d160b42/300949198 |
| licitacion | 2026-09-29 | DOC_CN 2026-09-29 — DOUE | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/58ebc68f-6241-4999-bce7-ab962d160b42/300949198 |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/58ebc68f-6241-4999-bce7-ab962d160b42/300949198 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20589379; actualizado 2026-11-24T16:03:33.311+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20589379 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### E26-0163 — excluido

**L’objecte del present contracte és la contractació per part de BCASA del subministrament relatiu a la renovació del llicenciament del programari ManageEngine (EndPoint Central UEM Edition, EndPoint Central Addons-Secure Gateway Server, AD360 AD Auditing Professional i AD360 AD Auditing Addons), amb mesures de contractació pública sostenible.**

Órgano: Barcelona Cicle de l'Aigua, S.A. Identificador: no verificado. ID interno: recheck-ag-23.

Decisión: La fecha DOC_CN inicial conservada es 2026-10-27; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/31261499-f965-4ad9-a0f3-e5fb89e3d087/300948989.

#### Qué piden

L’objecte del present contracte és la contractació per part de BCASA del subministrament relatiu a la renovació del llicenciament del programari ManageEngine (EndPoint Central UEM Edition, EndPoint Central Addons-Secure Gateway Server, AD360 AD Auditing Professional i AD360 AD Auditing Addons), amb mesures de contractació pública sostenible.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 7600 | No verificado | 7600 |

Importes literales: {"feedTaxExclusiveAmount":"7600","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"7600"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-10-27 | DOC_CN 2026-10-27 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/31261499-f965-4ad9-a0f3-e5fb89e3d087/300948989 |
| adjudicacion | 2026-11-23 | DOC_CAN_ADJ 2026-11-23 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/31261499-f965-4ad9-a0f3-e5fb89e3d087/300948989 |
| desconocido | 2026-11-24 | DOC_FORM 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/31261499-f965-4ad9-a0f3-e5fb89e3d087/300948989 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20792198; actualizado 2026-11-24T16:03:25.599+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20792198 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 8004330048-2026-0000312 — excluido

**Servei d’assessorament, desenvolupament estratègic, planificació, negociació de preus i descomptes, contractació d’espais publicitaris, continguts, i/o accions especials en els suports que ofereixen les companyies aèries, touroperadors, agències de viatge i agències de viatge online (OTAs),**

Órgano: Patronat de Turisme de la Diputació de Tarragona. Identificador: no verificado. ID interno: recheck-ag-24.

Decisión: La fecha DOC_CN inicial conservada es 2026-09-16; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/5641f4f8-fb1f-436d-b4de-6bb8d5084431/300948621.

#### Qué piden

Servei d’assessorament, desenvolupament estratègic, planificació, negociació de preus i descomptes, contractació d’espais publicitaris, continguts, i/o accions especials en els suports que ofereixen les companyies aèries, touroperadors, agències de viatge i agències de viatge online (OTAs),

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 2291867.77 | No verificado | 9625844.63 |

Importes literales: {"feedTaxExclusiveAmount":"2291867.77","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"9625844.63"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-09-16 | DOC_CN 2026-09-16 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/5641f4f8-fb1f-436d-b4de-6bb8d5084431/300948621 |
| adjudicacion | 2026-10-29 | DOC_CAN_ADJ 2026-10-29 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/5641f4f8-fb1f-436d-b4de-6bb8d5084431/300948621 |
| desconocido | 2026-11-24 | DOC_FORM 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/5641f4f8-fb1f-436d-b4de-6bb8d5084431/300948621 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20810404; actualizado 2026-11-24T16:02:49.069+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20810404 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 248/2026 — excluido

**El Centre de Recerca en Agrigenòmica (en endavant, CRAG) té la necessitat de contractar el 
subministrament relatiu a les llicències d’ús del programari Microsoft Office 365 per al seu personal. 
Conscients de la importància de garantir la continuïtat en el funcionament de les llicències actualment 
disponibles —imprescindibles per al correcte desenvolupament de les tasques del personal del CRAG—, es 
proposa la subscripció anual d’aquestes llicències, tal com s’ha realitzat fins a la data.**

Órgano: Centre de Recerca Agrigenòmica (CRAG). Identificador: no verificado. ID interno: recheck-ag-25.

Decisión: La fecha DOC_CN inicial conservada es 2026-10-23; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/56dc9cf1-3bfe-48e7-93a3-273252bc10d8/300947848.

#### Qué piden

El Centre de Recerca en Agrigenòmica (en endavant, CRAG) té la necessitat de contractar el 
subministrament relatiu a les llicències d’ús del programari Microsoft Office 365 per al seu personal. 
Conscients de la importància de garantir la continuïtat en el funcionament de les llicències actualment 
disponibles —imprescindibles per al correcte desenvolupament de les tasques del personal del CRAG—, es 
proposa la subscripció anual d’aquestes llicències, tal com s’ha realitzat fins a la data.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 8038.11 | No verificado | 9645.73 |

Importes literales: {"feedTaxExclusiveAmount":"8038.11","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"9645.73"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-10-23 | DOC_CN 2026-10-23 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/56dc9cf1-3bfe-48e7-93a3-273252bc10d8/300947848 |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/56dc9cf1-3bfe-48e7-93a3-273252bc10d8/300947848 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20773430; actualizado 2026-11-24T16:02:41.586+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20773430 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 2026/CO_ASER/0118 — excluido

**Servicio de Secretaría Técnica para la atención, dinamización y gestión técnica y de apoyo para el desarrollo del Proyecto de la Casa de las Mujeres.**

Órgano: Ayuntamiento de Vitoria-Gasteiz-Junta de Gobierno Local. Identificador: no verificado. ID interno: recheck-ag-26.

Decisión: La fecha DOC_CN inicial conservada es 2026-10-29; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso754671/es_doc/index.html.

#### Qué piden

Servicio de Secretaría Técnica para la atención, dinamización y gestión técnica y de apoyo para el desarrollo del Proyecto de la Casa de las Mujeres.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 92227.27 | No verificado | 442690.9 |

Importes literales: {"feedTaxExclusiveAmount":"92227.27","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"442690.9"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-10-29 | DOC_CN 2026-10-29 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso754671/es_doc/index.html |
| rectificacion | 2026-11-16 | DOC_CN 2026-11-16 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso754671/es_doc/index.html |
| rectificacion | 2026-11-16 | DOC_CN 2026-11-16 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso754671/es_doc/index.html |
| rectificacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso754671/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20810345; actualizado 2026-11-24T15:11:53.390+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20810345 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 2026/CO_SSUM/0046 — pendiente

**Renovación soporte y mantenimiento de 10 licencias perpetuas CA-PLEX**

Órgano: Ayuntamiento de Vitoria-Gasteiz-Concejala Delegada del Departamento de Modernización de la Administración. Identificador: no verificado. ID interno: recheck-ag-27.

Decisión: Falta contrastar el alcance y/o la publicación inicial y los importes con los documentos del perfil.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso766529/es_doc/index.html.

#### Qué piden

Renovación soporte y mantenimiento de 10 licencias perpetuas CA-PLEX

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 44628.09 | No verificado | 44628.09 |

Importes literales: {"feedTaxExclusiveAmount":"44628.09","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"44628.09"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso766529/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997613; actualizado 2026-11-24T15:11:50.668+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997613 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 1223/2026 — excluido

**Contrato de asistencia técnica al departamento de informática**

Órgano: Ayuntamiento de Galdakao-Alcalde. Identificador: no verificado. ID interno: recheck-ag-28.

Decisión: La fecha DOC_CN inicial conservada es 2026-11-20; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso765570/es_doc/index.html.

#### Qué piden

Contrato de asistencia técnica al departamento de informática

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 33057.85 | No verificado | 132231.4 |

Importes literales: {"feedTaxExclusiveAmount":"33057.85","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"132231.4"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-20 | DOC_CN 2026-11-20 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso765570/es_doc/index.html |
| rectificacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso765570/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20972005; actualizado 2026-11-24T15:11:48.163+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20972005 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 737/2026 — excluido

**Implantación, configuración y mantenimiento de una plataforma de administración electrónica para el Parlamento Vasco**

Órgano: Parlamento Vasco-Mesa del Parlamento Vasco. Identificador: no verificado. ID interno: recheck-ag-29.

Decisión: La fecha DOC_CN inicial conservada es 2026-10-25; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso745047/es_doc/index.html.

#### Qué piden

Implantación, configuración y mantenimiento de una plataforma de administración electrónica para el Parlamento Vasco

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 350000 | No verificado | 350000 |

Importes literales: {"feedTaxExclusiveAmount":"350000","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"350000"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-10-25 | DOC_CN 2026-10-25 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso745047/es_doc/index.html |
| rectificacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso745047/es_doc/index.html |
| rectificacion | 2026-10-26 | DOC_CN 2026-10-26 — DOUE | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso745047/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20777544; actualizado 2026-11-24T15:11:40.925+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20777544 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### ZUG007-2026 — excluido

**Contratación de la prestación del servicio de soporte para el diseño, parametrización y configuración del registro de entrada de los datos de cada modelo tributario**

Órgano: ZUGAZTEL, M. P., S. A.-Gerencia, concurriendo con Resp. Org. y Sistemas o con Resp. Serv. y Coordinación de Zugaztel MP SA. Identificador: no verificado. ID interno: recheck-ag-30.

Decisión: La fecha DOC_CN inicial conservada es 2026-10-09; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3678133/es_doc/index.html.

#### Qué piden

Contratación de la prestación del servicio de soporte para el diseño, parametrización y configuración del registro de entrada de los datos de cada modelo tributario

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 94900 | No verificado | 185055 |

Importes literales: {"feedTaxExclusiveAmount":"94900","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"185055"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-10-09 | DOC_CN 2026-10-09 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3678133/es_doc/index.html |
| licitacion | 2026-10-09 | DOC_CN 2026-10-09 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3678133/es_doc/index.html |
| licitacion | 2026-10-09 | DOC_CN 2026-10-09 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3678133/es_doc/index.html |
| rectificacion | 2026-10-26 | DOC_CN 2026-10-26 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3678133/es_doc/index.html |
| rectificacion | 2026-11-03 | DOC_CN 2026-11-03 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3678133/es_doc/index.html |
| rectificacion | 2026-11-09 | DOC_CN 2026-11-09 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3678133/es_doc/index.html |
| rectificacion | 2026-11-09 | DOC_CN 2026-11-09 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3678133/es_doc/index.html |
| rectificacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3678133/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20673841; actualizado 2026-11-24T15:11:40.138+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20673841 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 26/079 — excluido

**Mantenimiento y Gestión de Garantías de equipamiento microinformático.**

Órgano: Metro Bilbao, S.A.-Consejo de Administración. Identificador: no verificado. ID interno: recheck-ag-31.

Decisión: La fecha DOC_CN inicial conservada es 2026-09-11; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso740663/es_doc/index.html.

#### Qué piden

Mantenimiento y Gestión de Garantías de equipamiento microinformático.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 2800000 | No verificado | 2800000 |

Importes literales: {"feedTaxExclusiveAmount":"2800000","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"2800000"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-09-11 | DOC_CN 2026-09-11 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso740663/es_doc/index.html |
| rectificacion | 2026-10-13 | DOC_CN 2026-10-13 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso740663/es_doc/index.html |
| adjudicacion | 2026-11-02 | DOC_CAN_ADJ 2026-11-02 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso740663/es_doc/index.html |
| rectificacion | 2026-11-02 | DOC_CN 2026-11-02 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso740663/es_doc/index.html |
| desconocido | 2026-11-24 | DOC_FORM 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso740663/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20400918; actualizado 2026-11-24T15:11:37.900+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20400918 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 28/2026-AVP — excluido

**Servicio para la puesta en marcha de un programa de sensibilización y acompañamiento en la gestión documental con soluciones digitales para las entidades dedicadas a acompañar a personas en riesgo de exclusión social en Euskadi (Agiria Agerian)»**

Órgano: Gobierno Vasco-Dirección de Servicios. Identificador: no verificado. ID interno: recheck-ag-32.

Decisión: La fecha DOC_CN inicial conservada es 2026-10-30; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso734067/es_doc/index.html.

#### Qué piden

Servicio para la puesta en marcha de un programa de sensibilización y acompañamiento en la gestión documental con soluciones digitales para las entidades dedicadas a acompañar a personas en riesgo de exclusión social en Euskadi (Agiria Agerian)»

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 148760.33 | No verificado | 148760.33 |

Importes literales: {"feedTaxExclusiveAmount":"148760.33","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"148760.33"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-10-30 | DOC_CN 2026-10-30 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso734067/es_doc/index.html |
| rectificacion | 2026-11-16 | DOC_CN 2026-11-16 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso734067/es_doc/index.html |
| rectificacion | 2026-11-17 | DOC_CN 2026-11-17 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso734067/es_doc/index.html |
| rectificacion | 2026-11-17 | DOC_CN 2026-11-17 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso734067/es_doc/index.html |
| rectificacion | 2026-11-18 | DOC_CN 2026-11-18 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso734067/es_doc/index.html |
| rectificacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso734067/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20820032; actualizado 2026-11-24T15:11:37.154+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20820032 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 18/26-B — excluido

**Suministro de un terminal para suministro de carburante, instalación, mantenimiento y acceso a su software de gestión en la Planta de Eibar**

Órgano: Badesa, S.A.-Consejo de Administración. Identificador: no verificado. ID interno: recheck-ag-33.

Decisión: La fecha DOC_CN inicial conservada es 2026-10-07; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso743241/es_doc/index.html.

#### Qué piden

Suministro de un terminal para suministro de carburante, instalación, mantenimiento y acceso a su software de gestión en la Planta de Eibar

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 12973.5 | No verificado | 16993.5 |

Importes literales: {"feedTaxExclusiveAmount":"12973.5","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"16993.5"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-10-07 | DOC_CN 2026-10-07 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso743241/es_doc/index.html |
| rectificacion | 2026-10-23 | DOC_CN 2026-10-23 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso743241/es_doc/index.html |
| rectificacion | 2026-10-26 | DOC_CN 2026-10-26 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso743241/es_doc/index.html |
| rectificacion | 2026-11-10 | DOC_CN 2026-11-10 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso743241/es_doc/index.html |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso743241/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20651332; actualizado 2026-11-24T15:11:35.393+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20651332 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### CONTR 2026 0000185738 — excluido

**sistema integral longitudinal de base empresarial (silbe)**

Órgano: Instituto de Estadística y Cartografía de Andalucía. Identificador: no verificado. ID interno: recheck-ag-34.

Decisión: El presupuesto total sin IVA publicado alcanza o supera 70.000 €; no cumple el umbral.

Anuncio oficial: https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc_sirec/perfiles-licitaciones/detalle-licitacion.jsf?idExpediente=1022143.

#### Qué piden

sistema integral longitudinal de base empresarial (silbe)

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 809011.33 | No verificado | 809011.33 |

Importes literales: {"feedTaxExclusiveAmount":"809011.33","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"809011.33"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc_sirec/perfiles-licitaciones/detalle-licitacion.jsf?idExpediente=1022143 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20734005; actualizado 2026-11-24T14:41:42.052+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20734005 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### PcPG/2026/829308 — excluido

**AB-SER1-26-064. Suministro de lectores de códigos por tecnología de imagen y él software asociado con destino a la red de centros de salud de él Servicio Gallego de Salud. (Programa financiado por él Ministerio de Sanidad).**

Órgano: Consellería de Sanidade- SERGAS. Identificador: no verificado. ID interno: recheck-ag-35.

Decisión: La fecha DOC_CN inicial conservada es 2026-10-06; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratosdegalicia.gal/licitacion?N=829308.

#### Qué piden

AB-SER1-26-064. Suministro de lectores de códigos por tecnología de imagen y él software asociado con destino a la red de centros de salud de él Servicio Gallego de Salud. (Programa financiado por él Ministerio de Sanidad).

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 147462.7 | No verificado | 121870 |

Importes literales: {"feedTaxExclusiveAmount":"147462.7","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"121870"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-10-06 | DOC_CN 2026-10-06 — Perfil del contratante | sin confirmar | https://www.contratosdegalicia.gal/licitacion?N=829308 |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratosdegalicia.gal/licitacion?N=829308 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20635689; actualizado 2026-11-24T14:11:27.661+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20635689 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### PcPG/2026/829652 — pendiente

**AMT-2027-0009: Contratación del suministro de las suscripciones del software comercial para la textualización y el dictado Invox en el Instituto de Medicina Legal de Galicia**

Órgano: Axencia para a Modernización Tecnolóxica de Galicia (AMTEGA). Identificador: no verificado. ID interno: recheck-ag-36.

Decisión: Falta contrastar el alcance y/o la publicación inicial y los importes con los documentos del perfil.

Anuncio oficial: https://www.contratosdegalicia.gal/licitacion?N=829652.

#### Qué piden

AMT-2027-0009: Contratación del suministro de las suscripciones del software comercial para la textualización y el dictado Invox en el Instituto de Medicina Legal de Galicia

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| No verificado | No verificado | 24000 |

Importes literales: {"feedTaxExclusiveAmount":"29040","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"24000"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratosdegalicia.gal/licitacion?N=829652 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997632; actualizado 2026-11-24T14:11:27.543+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997632 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

- El feed etiqueta 29.040 como TaxExclusiveAmount, pero publica VEC 24.000. 29.040 = 24.000 × 1,21; posible IVA incluido. No se normaliza sin confirmar el perfil.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.
- Perfil de Galicia no devuelve contenido útil en la nueva consulta.

### 2610MS03 — excluido

**L’objecte d’aquesta concurrència és la contractació, per part de la Corporació Catalana de Mitjans Audiovisuals, SA del lloguer de l'eina de programació musical MusicMaster Scheduling.**

Órgano: Corporació Catalana de Mitjans Audiovisuals, SA (CCMA, SA). Identificador: no verificado. ID interno: recheck-ag-37.

Decisión: La fecha DOC_CN inicial conservada es 2026-10-29; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/d6dfd0fc-2c25-4e38-b76d-14ac76c92491/300948998.

#### Qué piden

L’objecte d’aquesta concurrència és la contractació, per part de la Corporació Catalana de Mitjans Audiovisuals, SA del lloguer de l'eina de programació musical MusicMaster Scheduling.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 23000 | No verificado | 23000 |

Importes literales: {"feedTaxExclusiveAmount":"23000","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"23000"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-10-29 | DOC_CN 2026-10-29 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/d6dfd0fc-2c25-4e38-b76d-14ac76c92491/300948998 |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/d6dfd0fc-2c25-4e38-b76d-14ac76c92491/300948998 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20810417; actualizado 2026-11-24T14:09:37.090+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20810417 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 8004330008-2026-0011604 — excluido

**L’objecte d’aquest contracte és el subministrament de la plataforma GLPI en modalitat SaaS (Software as a Service), model de distribució on les aplicacions informàtiques s’allotgen al núvol i s’utilitzen a través d’internet, amb la subscripció de les llicències dels productes GLPI i de manteniment i suport per la Diputació de Tarragona i els Consells Comarcals del Camp de Tarragona, Terres de l’Ebre i Baix Penedès.**

Órgano: Diputació de Tarragona. Identificador: no verificado. ID interno: recheck-ag-38.

Decisión: Licencias, alojamiento, configuración y soporte de GLPI. Admite plugins propios y exige interoperabilidad, pero no encarga crear desarrollos a medida; no se confirma la excepción para licencias estándar.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/eed8f7af-3fd6-4bdd-b7a7-de98a64f5c05/300948818.

#### Qué piden

L’objecte d’aquest contracte és el subministrament de la plataforma GLPI en modalitat SaaS (Software as a Service), model de distribució on les aplicacions informàtiques s’allotgen al núvol i s’utilitzen a través d’internet, amb la subscripció de les llicències dels productes GLPI i de manteniment i suport per la Diputació de Tarragona i els Consells Comarcals del Camp de Tarragona, Terres de l’Ebre i Baix Penedès.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 57600 | No verificado | 59904 |

Importes literales: {"feedTaxExclusiveAmount":"57600","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"59904"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/eed8f7af-3fd6-4bdd-b7a7-de98a64f5c05/300948818 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |
| PCA_8004330008_2026_0011604.pdf | https://contractaciopublica.cat/portal-api/descarrega-document/302833707/406E60BB62A68B7FB33DFBB90FC218CB | Descargado; texto extraído. Revisión de páginas indicadas en evidencias. |
| PPT_8004330008_2026_0011604.pdf | https://contractaciopublica.cat/portal-api/descarrega-document/302833708/F0D0A561A41B7722591273E3D01DBEE3 | Descargado; texto extraído. Revisión de páginas indicadas en evidencias. |

#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997641; actualizado 2026-11-24T14:09:12.535+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997641 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |
| discovery | Datos abiertos PSCP | 8004330008-2026-0011604; filtro data_publicacio_anunci 24/11/2026 | https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json | verificado | Este campo puede reflejar una rectificación; se contrasta para las inclusiones. |
| scope | PPT_8004330008_2026_0011604.pdf | PPT pp. 3–8, especialmente 1.3 y 2.2–2.3 | https://contractaciopublica.cat/portal-api/descarrega-document/302833708/F0D0A561A41B7722591273E3D01DBEE3 | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

Ver los campos no extraídos y el estado de cada documento.

### ESP/2026/738 — excluido

**L'objecte del present contracte de serveis és la prestació d'un servei de gestió consistent en la realització de tasques d'administració, taquillatge i guarda-roba a les piscines municipals de Sabadell i manteniment de l'aigua del vas de La Bassa.
L'àmbit d'actuació del contracte inclou les instal·lacions següents:
-Complex esportiu municipal de Olímpia
-Piscina Municipal del Poliesportiu de Can Marcet.
-Piscina Municipal del Parc del Nord.
-Piscina del Complex Esportiu Municipal Sabadell Sud.
-La Bassa.
La finalitat del contracte és garantir el servei de piscines d'estiu en relació amb la venta d'entrades a les taquilles de les piscines, la realització de tasques administratives pròpies de la campanya d'estiu i la
neteja de l'aigua del vas de la Bassa, mitjançant la prestació d'un servei especialitzat i continuat. Aquest servei haurà de contribuir activament a la prestació del servei públic de les Piscines Municipals de Sabadell, vetllant pel compliment de les normativa vigent en la matèria així com del reglament municipal i actuant de manera immediata davant qualsevol incidència que es pugui produir.
En aquest sentit, l'empresa adjudicatària haurà de posar a disposició els mitjans personals i materials necessaris per a la prestació del contracte disposant de personal capacitat per desenvolupar les funcions pròpies del servei, així com dels recursos tècnics i organitzatius necessaris per garantir una correcta prestació del servei.
La descripció detallada del servei, així com la resta de requeriments amb les que caldrà executar-lo, es recullen al Plec de Prescripcions Tècniques Particulars. No obstant indicar que el servei haurà d'incloure:
-Personal suficient destinat al conjunt de tores les instal·lacions en la totalitat del servei
-Coordinador/a general localitzable durant tot l'horari de prestació dels serveis objecte del contracte.
-Substitució immediata del personal destinat en la instal·lació en cas de necessita**

Órgano: Ajuntament de Sabadell. Identificador: no verificado. ID interno: recheck-ag-39.

Decisión: El presupuesto total sin IVA publicado alcanza o supera 70.000 €; no cumple el umbral.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/39984bab-e95e-465e-b59f-05c47000685b/300945930.

#### Qué piden

L'objecte del present contracte de serveis és la prestació d'un servei de gestió consistent en la realització de tasques d'administració, taquillatge i guarda-roba a les piscines municipals de Sabadell i manteniment de l'aigua del vas de La Bassa.
L'àmbit d'actuació del contracte inclou les instal·lacions següents:
-Complex esportiu municipal de Olímpia
-Piscina Municipal del Poliesportiu de Can Marcet.
-Piscina Municipal del Parc del Nord.
-Piscina del Complex Esportiu Municipal Sabadell Sud.
-La Bassa.
La finalitat del contracte és garantir el servei de piscines d'estiu en relació amb la venta d'entrades a les taquilles de les piscines, la realització de tasques administratives pròpies de la campanya d'estiu i la
neteja de l'aigua del vas de la Bassa, mitjançant la prestació d'un servei especialitzat i continuat. Aquest servei haurà de contribuir activament a la prestació del servei públic de les Piscines Municipals de Sabadell, vetllant pel compliment de les normativa vigent en la matèria així com del reglament municipal i actuant de manera immediata davant qualsevol incidència que es pugui produir.
En aquest sentit, l'empresa adjudicatària haurà de posar a disposició els mitjans personals i materials necessaris per a la prestació del contracte disposant de personal capacitat per desenvolupar les funcions pròpies del servei, així com dels recursos tècnics i organitzatius necessaris per garantir una correcta prestació del servei.
La descripció detallada del servei, així com la resta de requeriments amb les que caldrà executar-lo, es recullen al Plec de Prescripcions Tècniques Particulars. No obstant indicar que el servei haurà d'incloure:
-Personal suficient destinat al conjunt de tores les instal·lacions en la totalitat del servei
-Coordinador/a general localitzable durant tot l'horari de prestació dels serveis objecte del contracte.
-Substitució immediata del personal destinat en la instal·lació en cas de necessita

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 419415.4 | No verificado | 503298.48 |

Importes literales: {"feedTaxExclusiveAmount":"419415.4","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"503298.48"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/39984bab-e95e-465e-b59f-05c47000685b/300945930 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997646; actualizado 2026-11-24T14:08:48.458+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997646 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |
| discovery | Datos abiertos PSCP | ESP/2026/738; filtro data_publicacio_anunci 24/11/2026 | https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json | verificado | Este campo puede reflejar una rectificación; se contrasta para las inclusiones. |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### CSI-2026-101 — excluido

**Subministrament de llicències iservei de manteniment de la plataforma InterSystems IRIS for Health**

Órgano: Consorci Sanitari Integral. Identificador: no verificado. ID interno: recheck-ag-40.

Decisión: La fecha DOC_CN inicial conservada es 2026-10-08; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/0a4c2ba1-9748-4682-972d-159acfdfae5e/300948861.

#### Qué piden

Subministrament de llicències iservei de manteniment de la plataforma InterSystems IRIS for Health

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 210000 | No verificado | 210000 |

Importes literales: {"feedTaxExclusiveAmount":"210000","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"210000"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-10-08 | DOC_CN 2026-10-08 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/0a4c2ba1-9748-4682-972d-159acfdfae5e/300948861 |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/0a4c2ba1-9748-4682-972d-159acfdfae5e/300948861 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997654; actualizado 2026-11-24T14:05:57.175+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997654 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 2026/000034322 — excluido

**subministrament de la subscripció on premise de les llicències FotoWare.**

Órgano: Ajuntament de Mataró. Identificador: no verificado. ID interno: recheck-ag-41.

Decisión: La fecha DOC_CN inicial conservada es 2026-08-24; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/74cc2eb8-26f7-43dd-ae5b-4c6a85cff3c2/300948744.

#### Qué piden

subministrament de la subscripció on premise de les llicències FotoWare.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 25519.27 | No verificado | 25519.27 |

Importes literales: {"feedTaxExclusiveAmount":"25519.27","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"25519.27"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-08-24 | DOC_CN 2026-08-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/74cc2eb8-26f7-43dd-ae5b-4c6a85cff3c2/300948744 |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/74cc2eb8-26f7-43dd-ae5b-4c6a85cff3c2/300948744 |
| desconocido | 2026-11-24 | DOC_FORM 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/74cc2eb8-26f7-43dd-ae5b-4c6a85cff3c2/300948744 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997659; actualizado 2026-11-24T14:04:24.289+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997659 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 914787/26 — excluido

**Contracte administratiu de subministrament consistent en la subscripció de llicencies del programari BIMcollab**

Órgano: Àrea Metropolitana de Barcelona. Identificador: no verificado. ID interno: recheck-ag-42.

Decisión: Suscripciones estándar BIMcollab Zoom Pro y Nexus; no exige desarrollo a medida.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/570d7a9a-2ec6-4a26-89d0-4990beadccff/300948704.

#### Qué piden

Contracte administratiu de subministrament consistent en la subscripció de llicencies del programari BIMcollab

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 32793 | No verificado | 32793 |

Importes literales: {"feedTaxExclusiveAmount":"32793","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"32793"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/570d7a9a-2ec6-4a26-89d0-4990beadccff/300948704 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |
| 914787-26 plec administratiu.pdf | https://contractaciopublica.cat/portal-api/descarrega-document/302832984/EF1E0635F2287EBC3D59A69CD4E58ECD | Descargado; texto extraído. Revisión de páginas indicadas en evidencias. |
| 914787-26 plec tècnic.pdf | https://contractaciopublica.cat/portal-api/descarrega-document/302832987/98FF69252160B7565D9957764062280C | Descargado; texto extraído. Revisión de páginas indicadas en evidencias. |

#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997661; actualizado 2026-11-24T14:04:16.389+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997661 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |
| discovery | Datos abiertos PSCP | 914787/26; filtro data_publicacio_anunci 24/11/2026 | https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json | verificado | Este campo puede reflejar una rectificación; se contrasta para las inclusiones. |
| scope | 914787-26 plec tècnic.pdf | PPT pp. 1–2 | https://contractaciopublica.cat/portal-api/descarrega-document/302832987/98FF69252160B7565D9957764062280C | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

Ver los campos no extraídos y el estado de cada documento.

### CONMIX-0310/2026 — incluido

**Subministrament d’un sistema de digitalització i classificació automàtica de documents de l’arxiu en paper de RRHH i d’un xatbot per l’espai laboral.**

Órgano: Ajuntament de Reus. Identificador: P4312500D. ID interno: recheck-ag-43.

Decisión: Publicación inicial del 24/11, PBL sin IVA 28.181,76 € y solución IA con chatbot web e integración municipal confirmados en PPT.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/d1a0b606-81fb-462d-b1c7-4766eb3b33f6/300948441.

#### Qué piden

Implantar dos sistemas: digitalización y clasificación automática con IA del archivo de RRHH, y asistente web con IA generativa integrado en la intranet laboral. Incluye instalación, configuración, integración, pruebas, transferencia de conocimiento y documentación; soporte en la nube durante un año.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 28181.76 | 34099.93 | 33818.11 |

Importes literales: {"budgetNet":"28181.76","budgetGross":"34099.93","estimatedValue":"33818.11"}.

Duración: 18 meses desde el día siguiente a la formalización: 6 meses de implantación y 12 de soporte en la nube.

Prórrogas: No se prevén prórrogas. VEC incluye posibles modificaciones del 20 % (5.636,35 €).

Pago: Implantación de cada sistema tras acta de recepción conforme. Soporte y mantenimiento en la nube: trimestral a servicios prestados. Factura electrónica. PPT §18, p. 35.

#### Baremo

| Criterio | Puntos | Tipo | Cómo se calcula | Evidencia |
| --- | --- | --- | --- | --- |
| Sistema de digitalización y clasificación | 67 | automatico | Pi = Pmax × (IMax − Ov) / (IMax − Om). IMax del componente: 18798.5 € sin IVA. Redondeo a dos decimales. | PCAP H, p. 13 |
| Asistente virtual web / chatbot | 13 | automatico | Pi = Pmax × (IMax − Ov) / (IMax − Om). IMax del componente: 3759.7 € sin IVA. Redondeo a dos decimales. | PCAP H, p. 13 |
| Soporte y mantenimiento cloud | 20 | automatico | Pi = Pmax × (IMax − Ov) / (IMax − Om). IMax del componente: 5623.56 € sin IVA. Redondeo a dos decimales. | PCAP H, p. 13 |

Fórmula: Pi = Pmax × (IMax − Ov) / (IMax − Om)

Variables: Pi: puntuación; Pmax: máximo del criterio; IMax: importe máximo; Ov: oferta valorada; Om: oferta más económica. El PCAP denomina Om y Ov «oferta total», aunque divide los puntos en tres componentes.

Límites: Debe aclararse la aplicación por componente frente a la expresión «oferta total». Si Om = IMax el denominador es cero; el pliego no resuelve este supuesto. No se inventa una regla.

Anormalidad:

- Se evalúa el precio global, suma de todos los componentes (PCAP I, p. 15).
- Una oferta: más del 25 % por debajo del PBL. Dos: más del 20 % inferior a la otra.
- Tres: más del 10 % por debajo de la media; excluir del cálculo la más alta si supera la media en más del 10 %.
- Cuatro o más: más del 10 % por debajo de la media. Recalcular sin las ofertas más del 10 % superiores a la media; si quedan menos de tres, utilizar las tres de menor cuantía.
- Remisión al trámite previsto legalmente. No se ha identificado en esta cláusula un plazo propio de justificación.

#### Cierre

2026-12-09T22:59:00.000Z (JSON oficial). Zona oficial: UTC original; conversión a Europe/Madrid (CET, UTC+1). Plataforma: PSCP — presentación telemática. https://contractaciopublica.cat/ca/detall-publicacio/d1a0b606-81fb-462d-b1c7-4766eb3b33f6/300948441

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-24 | 2026-11-24T11:30:06.617Z | UTC (Z explícita en JSON oficial) | https://contractaciopublica.cat/ca/detall-publicacio/d1a0b606-81fb-462d-b1c7-4766eb3b33f6/300948441 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Anuncio de licitación y pliegos iniciales descargados 02/12/2026; no se observó rectificación en la consulta. Véanse hashes y registro PDF.

| Documento | Enlace | Estado |
| --- | --- | --- |
| PCAP dilignciat.pdf | https://contractaciopublica.cat/portal-api/descarrega-document/302831738/E999FA2A65356B7BF6DAA741DECA3B64 | Descargado; texto extraído. Revisión de páginas indicadas en evidencias. |
| Plec prescripcions tècniques dilig.pdf | https://contractaciopublica.cat/portal-api/descarrega-document/302831740/26E0714757E8ACC66A0232185C227FD5 | Descargado; texto extraído. Revisión de páginas indicadas en evidencias. |

#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997668; actualizado 2026-11-24T14:03:29.549+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997668 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |
| discovery | Datos abiertos PSCP | CONMIX-0310/2026; filtro data_publicacio_anunci 24/11/2026 | https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json | verificado | Este campo puede reflejar una rectificación; se contrasta para las inclusiones. |
| initialDate | JSON oficial PSCP | dataPublicacioReal; fase anuncio de licitación, contrastado con navegador | https://contractaciopublica.cat/portal-api/documents-publicacio/json-xifrat/300948441/hBTKC8KTNnUwGug9R7S-GeZYax7QY8pzYoat6u-Ef2ToNtyLvgdwk4mgBkcgQzSk7xmklNudAVYn6_GSOpegnZ2-x_rOSuQRvqN0tq1Uf1gofk_LxHbgI9TKu_FMtsAwfJt0Kxkl1CTj95jjkm3YlPeK-VELLgMDRUiVyFVsLoHaOFpJ-ImIQNjbpUWiREZQ0U8R3SxtzhibH9FVS9kdMsvrccfJx4q74G5mxcT6tNQsPYjBs5P5jpRvnAN3qL1HAukJg-dR3MzSL9dZrDmCsx-3cuFBlLrLLbVmeDJfmxOG2bO0sLI8QQ7YC1Ul6cLFrspqQ4LuN1F7x1qXH-s45g== | verificado |  |
| budgetNet | PCAP dilignciat.pdf | B.2–B.3, pp. 5–6 | https://contractaciopublica.cat/portal-api/descarrega-document/302831738/E999FA2A65356B7BF6DAA741DECA3B64 | verificado |  |
| scope | Plec prescripcions tècniques dilig.pdf | Objeto y requisitos; pp. 1–9, perfiles de implantación §19 | https://contractaciopublica.cat/portal-api/descarrega-document/302831740/26E0714757E8ACC66A0232185C227FD5 | verificado |  |
| duration | PCAP | G, p. 9 | https://contractaciopublica.cat/portal-api/descarrega-document/302831738/E999FA2A65356B7BF6DAA741DECA3B64 | verificado |  |
| criteria | PCAP | H, p. 13; fórmula revisada visualmente | https://contractaciopublica.cat/portal-api/descarrega-document/302831738/E999FA2A65356B7BF6DAA741DECA3B64 | verificado |  |
| abnormality | PCAP | I, p. 15 | https://contractaciopublica.cat/portal-api/descarrega-document/302831738/E999FA2A65356B7BF6DAA741DECA3B64 | verificado |  |
| payment | PPT | §18, p. 35 | https://contractaciopublica.cat/portal-api/descarrega-document/302831740/26E0714757E8ACC66A0232185C227FD5 | verificado |  |
| deadline | PSCP JSON y navegador | Termini de presentació: 09/12/2026 23:59 CET | https://contractaciopublica.cat/ca/detall-publicacio/d1a0b606-81fb-462d-b1c7-4766eb3b33f6/300948441 | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- Aplicación por componente de la fórmula y tratamiento del denominador cero pendientes de aclaración.

### 006_26001948 — excluido

**L’objecte del contracte és el lloguer de material d’infraestructura, equips d’il·luminació, així com el transport, muntatge, assistència tècnica i desmuntatge dels mateixos per al desenvolupament dels diferents actes que organitza el Reial Monestir de Santa Maria de Pedralbes.**

Órgano: Institut de Cultura de Barcelona. Identificador: no verificado. ID interno: recheck-ag-44.

Decisión: Alquiler de material e iluminación para actos; «desenvolupament» se refiere a los eventos, no a software.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/4b3adbc2-52d4-459d-b958-2bdee00692d0/300948436.

#### Qué piden

L’objecte del contracte és el lloguer de material d’infraestructura, equips d’il·luminació, així com el transport, muntatge, assistència tècnica i desmuntatge dels mateixos per al desenvolupament dels diferents actes que organitza el Reial Monestir de Santa Maria de Pedralbes.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 26677 | No verificado | 44017.05 |

Importes literales: {"feedTaxExclusiveAmount":"26677","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"44017.05"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/4b3adbc2-52d4-459d-b958-2bdee00692d0/300948436 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997669; actualizado 2026-11-24T14:03:25.931+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997669 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |
| discovery | Datos abiertos PSCP | 006_26001948; filtro data_publicacio_anunci 24/11/2026 | https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json | verificado | Este campo puede reflejar una rectificación; se contrasta para las inclusiones. |
| scope | Objeto oficial PSCP | objecte_contracte | https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

Ver los campos no extraídos y el estado de cada documento.

### LA10255 — excluido

**L'objecte d'aquest Plec consisteix en establir els pactes i condicions definidors dels drets i obligacions que regeixen la preparació, adjudicació, desenvolupament, efectes i extinció del contracte del servei analític de suport al laboratori d'Aigües de Mataró SA, laboratori municipal.**

Órgano: Aigües de Mataró, SA. Identificador: no verificado. ID interno: recheck-ag-45.

Decisión: El presupuesto total sin IVA publicado alcanza o supera 70.000 €; no cumple el umbral.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/8dea00ad-6b22-491e-9f20-4db9906c69eb/300948245.

#### Qué piden

L'objecte d'aquest Plec consisteix en establir els pactes i condicions definidors dels drets i obligacions que regeixen la preparació, adjudicació, desenvolupament, efectes i extinció del contracte del servei analític de suport al laboratori d'Aigües de Mataró SA, laboratori municipal.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 145873 | No verificado | 291746 |

Importes literales: {"feedTaxExclusiveAmount":"145873","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"291746"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/8dea00ad-6b22-491e-9f20-4db9906c69eb/300948245 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997672; actualizado 2026-11-24T14:03:09.902+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997672 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |
| discovery | Datos abiertos PSCP | LA10255; filtro data_publicacio_anunci 24/11/2026 | https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json | verificado | Este campo puede reflejar una rectificación; se contrasta para las inclusiones. |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### PR-2027-50 — excluido

**Servei de prestació de treballs tècnics de gestió documental especialitzat per anonimitzar dades personals i/o identificatives de documents (resolucions i comunicacions substitutives en matèria de dret d'accés) que s'han de publicar al Portal de la transparència de la Generalitat de Catalunya**

Órgano: Departament de la Presidència. Identificador: no verificado. ID interno: recheck-ag-46.

Decisión: Servicio humano de gestión documental: anonimización y accesibilidad de PDF, sin desarrollo de software ni IA exigidos.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/c95c7518-40bc-4aed-bf2d-e391ddb591e5/300948211.

#### Qué piden

Servei de prestació de treballs tècnics de gestió documental especialitzat per anonimitzar dades personals i/o identificatives de documents (resolucions i comunicacions substitutives en matèria de dret d'accés) que s'han de publicar al Portal de la transparència de la Generalitat de Catalunya

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 14235.8 | No verificado | 51248.88 |

Importes literales: {"feedTaxExclusiveAmount":"14235.8","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"51248.88"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/c95c7518-40bc-4aed-bf2d-e391ddb591e5/300948211 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |
| 50_PCAP_S.pdf | https://contractaciopublica.cat/portal-api/descarrega-document/302830660/6B2C90BA15F109504C0E200EBCD0DB33 | Descargado; texto extraído. Revisión de páginas indicadas en evidencias. |
| 50_PPT_S.pdf | https://contractaciopublica.cat/portal-api/descarrega-document/302830661/57A93D3C8158601B092856C472D42A09 | Descargado; texto extraído. Revisión de páginas indicadas en evidencias. |

#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997673; actualizado 2026-11-24T14:03:06.175+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997673 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |
| discovery | Datos abiertos PSCP | PR-2027-50; filtro data_publicacio_anunci 24/11/2026 | https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json | verificado | Este campo puede reflejar una rectificación; se contrasta para las inclusiones. |
| scope | 50_PPT_S.pdf | PPT pp. 1–4 | https://contractaciopublica.cat/portal-api/descarrega-document/302830661/57A93D3C8158601B092856C472D42A09 | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

Ver los campos no extraídos y el estado de cada documento.

### 117-2025 — excluido

**Suministro para la suscripción de licencias de los productos de la suite infoworks para modelado de redes de abastecimiento y saneamiento de Canal de Isabel II, S.A., M.P.**

Órgano: Canal de Isabel II, S.A.. Identificador: no verificado. ID interno: recheck-ag-47.

Decisión: La fecha DOC_CN inicial conservada es 2025-09-15; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://contratos-publicos.comunidad.madrid/contrato-publico/suministro-suscripcion-licencias-productos-suite-infoworks-modelado-redes.

#### Qué piden

Suministro para la suscripción de licencias de los productos de la suite infoworks para modelado de redes de abastecimiento y saneamiento de Canal de Isabel II, S.A., M.P.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 772940 | No verificado | 772940 |

Importes literales: {"feedTaxExclusiveAmount":"772940","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"772940"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2025-09-15 | DOC_CN 2025-09-15 — Perfil del contratante | sin confirmar | https://contratos-publicos.comunidad.madrid/contrato-publico/suministro-suscripcion-licencias-productos-suite-infoworks-modelado-redes |
| licitacion | 2025-09-15 | DOC_CN 2025-09-15 — DOUE | sin confirmar | https://contratos-publicos.comunidad.madrid/contrato-publico/suministro-suscripcion-licencias-productos-suite-infoworks-modelado-redes |
| licitacion | 2025-09-15 | DOC_CN 2025-09-15 — Perfil del contratante | sin confirmar | https://contratos-publicos.comunidad.madrid/contrato-publico/suministro-suscripcion-licencias-productos-suite-infoworks-modelado-redes |
| rectificacion | 2025-09-24 | DOC_CN 2025-09-24 — BOCM | sin confirmar | https://contratos-publicos.comunidad.madrid/contrato-publico/suministro-suscripcion-licencias-productos-suite-infoworks-modelado-redes |
| licitacion | 2025-09-15 | DOC_CN 2025-09-15 — PCPCM – Perfil contratante | sin confirmar | https://contratos-publicos.comunidad.madrid/contrato-publico/suministro-suscripcion-licencias-productos-suite-infoworks-modelado-redes |
| licitacion | 2025-09-15 | DOC_CN 2025-09-15 — Perfil del contratante | sin confirmar | https://contratos-publicos.comunidad.madrid/contrato-publico/suministro-suscripcion-licencias-productos-suite-infoworks-modelado-redes |
| desconocido | 2026-06-19 | RENUNCIA 2026-06-19 — PCPCM – Perfil contratante | sin confirmar | https://contratos-publicos.comunidad.madrid/contrato-publico/suministro-suscripcion-licencias-productos-suite-infoworks-modelado-redes |
| desconocido | 2026-06-19 | RENUNCIA 2026-06-19 — Perfil del contratante | sin confirmar | https://contratos-publicos.comunidad.madrid/contrato-publico/suministro-suscripcion-licencias-productos-suite-infoworks-modelado-redes |
| adjudicacion | 2026-10-13 | DOC_CAN_ADJ 2026-10-13 — PCPCM – Perfil contratante | sin confirmar | https://contratos-publicos.comunidad.madrid/contrato-publico/suministro-suscripcion-licencias-productos-suite-infoworks-modelado-redes |
| adjudicacion | 2026-10-13 | DOC_CAN_ADJ 2026-10-13 — Perfil del contratante | sin confirmar | https://contratos-publicos.comunidad.madrid/contrato-publico/suministro-suscripcion-licencias-productos-suite-infoworks-modelado-redes |
| desconocido | 2026-11-23 | DOC_FORM 2026-11-23 — Perfil del contratante | sin confirmar | https://contratos-publicos.comunidad.madrid/contrato-publico/suministro-suscripcion-licencias-productos-suite-infoworks-modelado-redes |
| desconocido | 2026-11-24 | DOC_FORM 2026-11-24 — DOUE | sin confirmar | https://contratos-publicos.comunidad.madrid/contrato-publico/suministro-suscripcion-licencias-productos-suite-infoworks-modelado-redes |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/17989627; actualizado 2026-11-24T13:41:32.932+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/17989627 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 10/2026 — excluido

**Suministro para la suscripción anual de los productos software AUTODESK del Ayuntamiento de San Sebastián y demás entidades municipales**

Órgano: DonostiaTIK-Gerente. Identificador: no verificado. ID interno: recheck-ag-48.

Decisión: La fecha DOC_CN inicial conservada es 2026-11-02; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso755170/es_doc/index.html.

#### Qué piden

Suministro para la suscripción anual de los productos software AUTODESK del Ayuntamiento de San Sebastián y demás entidades municipales

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 66115.7 | No verificado | 132231.4 |

Importes literales: {"feedTaxExclusiveAmount":"66115.7","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"132231.4"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-02 | DOC_CN 2026-11-02 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso755170/es_doc/index.html |
| rectificacion | 2026-11-18 | DOC_CN 2026-11-18 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso755170/es_doc/index.html |
| rectificacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso755170/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20825462; actualizado 2026-11-24T13:27:40.928+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20825462 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 2026-061155 — excluido

**Desarrollo del Programa Talleres Educativos de Prevención de Adicciones en los centros educativos de Bilbao**

Órgano: Ayuntamiento de Bilbao-Concejal Delegado de Contratación. Identificador: no verificado. ID interno: recheck-ag-49.

Decisión: La fecha DOC_CN inicial conservada es 2026-11-06; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso755590/es_doc/index.html.

#### Qué piden

Desarrollo del Programa Talleres Educativos de Prevención de Adicciones en los centros educativos de Bilbao

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 193488 | No verificado | 314418 |

Importes literales: {"feedTaxExclusiveAmount":"193488","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"314418"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-06 | DOC_CN 2026-11-06 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso755590/es_doc/index.html |
| rectificacion | 2026-11-23 | DOC_CN 2026-11-23 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso755590/es_doc/index.html |
| rectificacion | 2026-11-23 | DOC_CN 2026-11-23 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso755590/es_doc/index.html |
| rectificacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso755590/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20858459; actualizado 2026-11-24T13:27:35.065+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20858459 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 26/085 — excluido

**Asistencia técnica para el desarrollo, seguimiento y evaluación del VIII Plan de Igualdad 2027-2030.**

Órgano: Metro Bilbao, S.A.-Consejo de Administración. Identificador: no verificado. ID interno: recheck-ag-50.

Decisión: La fecha DOC_CN inicial conservada es 2026-10-29; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso754747/es_doc/index.html.

#### Qué piden

Asistencia técnica para el desarrollo, seguimiento y evaluación del VIII Plan de Igualdad 2027-2030.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 38500 | No verificado | 38500 |

Importes literales: {"feedTaxExclusiveAmount":"38500","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"38500"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-10-29 | DOC_CN 2026-10-29 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso754747/es_doc/index.html |
| licitacion | 2026-10-29 | DOC_CN 2026-10-29 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso754747/es_doc/index.html |
| rectificacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso754747/es_doc/index.html |
| rectificacion | 2026-11-30 | DOC_CN 2026-11-30 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso754747/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261201_030043.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20805523; actualizado 2026-11-30T13:12:19.917+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261201_030043.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20805523 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### B089-2026-00009 — excluido

**Contrato de servicio de cine digital de Urduliz**

Órgano: Ayuntamiento de Urduliz-Alcalde. Identificador: no verificado. ID interno: recheck-ag-51.

Decisión: La fecha DOC_CN inicial conservada es 2026-09-02; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3621028/es_doc/index.html.

#### Qué piden

Contrato de servicio de cine digital de Urduliz

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 118750 | No verificado | 193750 |

Importes literales: {"feedTaxExclusiveAmount":"118750","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"193750"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-09-02 | DOC_CN 2026-09-02 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3621028/es_doc/index.html |
| rectificacion | 2026-09-18 | DOC_CN 2026-09-18 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3621028/es_doc/index.html |
| rectificacion | 2026-09-18 | DOC_CN 2026-09-18 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3621028/es_doc/index.html |
| rectificacion | 2026-09-23 | DOC_CN 2026-09-23 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3621028/es_doc/index.html |
| rectificacion | 2026-09-25 | DOC_CN 2026-09-25 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3621028/es_doc/index.html |
| rectificacion | 2026-10-21 | DOC_CN 2026-10-21 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3621028/es_doc/index.html |
| rectificacion | 2026-11-14 | DOC_CN 2026-11-14 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3621028/es_doc/index.html |
| rectificacion | 2026-11-14 | DOC_CN 2026-11-14 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3621028/es_doc/index.html |
| adjudicacion | 2026-11-17 | DOC_CAN_ADJ 2026-11-17 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3621028/es_doc/index.html |
| desconocido | 2026-11-24 | DOC_FORM 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3621028/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20463529; actualizado 2026-11-24T13:27:32.425+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20463529 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 33/2026 — excluido

**Servicios de soporte y mantenimiento Forticare premium y otros servicios de suscripción para el hardware y software de los equipos de comunicaciones y seguridad Fortinet propiedad de AMVISA**

Órgano: Aguas Municipales de Vitoria-Gasteiz, S.A.U. -Consejo de Administración. Identificador: no verificado. ID interno: recheck-ag-52.

Decisión: La fecha DOC_CN inicial conservada es 2026-11-11; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso762098/es_doc/index.html.

#### Qué piden

Servicios de soporte y mantenimiento Forticare premium y otros servicios de suscripción para el hardware y software de los equipos de comunicaciones y seguridad Fortinet propiedad de AMVISA

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 35050 | No verificado | 77110 |

Importes literales: {"feedTaxExclusiveAmount":"35050","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"77110"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-11 | DOC_CN 2026-11-11 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso762098/es_doc/index.html |
| rectificacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso762098/es_doc/index.html |
| rectificacion | 2026-11-26 | DOC_CN 2026-11-26 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso762098/es_doc/index.html |
| rectificacion | 2026-11-30 | DOC_CN 2026-11-30 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso762098/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261201_030043.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20891246; actualizado 2026-11-30T13:12:19.969+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261201_030043.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20891246 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 2024.10.SDA.037 — pendiente

**Suministro Licencias Backup Exec**

Órgano: Grupo Euskal Irrati Telebista-Director/a Gerente EITB. Identificador: no verificado. ID interno: recheck-ag-53.

Decisión: Falta contrastar el alcance y/o la publicación inicial y los importes con los documentos del perfil.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso752952/es_doc/index.html.

#### Qué piden

Suministro Licencias Backup Exec

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 5500 | No verificado | 5500 |

Importes literales: {"feedTaxExclusiveAmount":"5500","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"5500"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| desconocido | 2026-11-24 | DOC_FORM 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso752952/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997698; actualizado 2026-11-24T13:27:30.115+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997698 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 2026IK200012 — excluido

**Desarrollar el servicio de intervención socioeducativa y psicosocial en el municipio de Zarautz**

Órgano: Ayuntamiento de Zarautz-Alcalde. Identificador: no verificado. ID interno: recheck-ag-54.

Decisión: La fecha DOC_CN inicial conservada es 2026-07-09; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso725823/es_doc/index.html.

#### Qué piden

Desarrollar el servicio de intervención socioeducativa y psicosocial en el municipio de Zarautz

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 180000 | No verificado | 720000 |

Importes literales: {"feedTaxExclusiveAmount":"180000","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"720000"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-07-09 | DOC_CN 2026-07-09 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso725823/es_doc/index.html |
| licitacion | 2026-07-09 | DOC_CN 2026-07-09 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso725823/es_doc/index.html |
| rectificacion | 2026-07-25 | DOC_CN 2026-07-25 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso725823/es_doc/index.html |
| rectificacion | 2026-08-10 | DOC_CN 2026-08-10 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso725823/es_doc/index.html |
| rectificacion | 2026-08-20 | DOC_CN 2026-08-20 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso725823/es_doc/index.html |
| rectificacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso725823/es_doc/index.html |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso725823/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20018833; actualizado 2026-11-24T13:27:29.775+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20018833 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### EJIE-2026-118 — excluido

**Mantenimiento licencias Visual COBOL y COBOL Server 2027**

Órgano: EJIE, S.A. - Sociedad Informática del Gobierno Vasco-Director General, Presidente, Vicepresidente del Consejo de Administración o Consejo de Administraci. Identificador: no verificado. ID interno: recheck-ag-55.

Decisión: La fecha DOC_CN inicial conservada es 2026-09-18; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso742767/es_doc/index.html.

#### Qué piden

Mantenimiento licencias Visual COBOL y COBOL Server 2027

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 58620.04 | No verificado | 58620.04 |

Importes literales: {"feedTaxExclusiveAmount":"58620.04","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"58620.04"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-09-18 | DOC_CN 2026-09-18 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso742767/es_doc/index.html |
| rectificacion | 2026-10-01 | DOC_CN 2026-10-01 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso742767/es_doc/index.html |
| rectificacion | 2026-10-08 | DOC_CN 2026-10-08 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso742767/es_doc/index.html |
| rectificacion | 2026-10-14 | DOC_CN 2026-10-14 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso742767/es_doc/index.html |
| rectificacion | 2026-10-21 | DOC_CN 2026-10-21 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso742767/es_doc/index.html |
| desconocido | 2026-11-24 | DOC_FORM 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso742767/es_doc/index.html |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso742767/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20463743; actualizado 2026-11-24T13:27:28.558+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20463743 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 2026KOES0034 — excluido

**Licencias Dynatrace, soporte y mantenimiento**

Órgano: IZFE - Sociedad Foral de Servicios Informáticos-Dirección General. Identificador: no verificado. ID interno: recheck-ag-56.

Decisión: La fecha DOC_CN inicial conservada es 2026-10-28; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso753577/es_doc/index.html.

#### Qué piden

Licencias Dynatrace, soporte y mantenimiento

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 150000 | No verificado | 150000 |

Importes literales: {"feedTaxExclusiveAmount":"150000","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"150000"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-10-28 | DOC_CN 2026-10-28 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso753577/es_doc/index.html |
| rectificacion | 2026-11-20 | DOC_CN 2026-11-20 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso753577/es_doc/index.html |
| rectificacion | 2026-11-20 | DOC_CN 2026-11-20 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso753577/es_doc/index.html |
| rectificacion | 2026-11-20 | DOC_CN 2026-11-20 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso753577/es_doc/index.html |
| rectificacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso753577/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20800319; actualizado 2026-11-24T13:27:25.421+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20800319 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 09/2026 — excluido

**Suministro de licencias SQL Server para DonostiaTIK del Ayuntamiento de Donostia/ San Sebastián**

Órgano: DonostiaTIK-Gerente. Identificador: no verificado. ID interno: recheck-ag-57.

Decisión: La fecha DOC_CN inicial conservada es 2026-08-31; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso739239/es_doc/index.html.

#### Qué piden

Suministro de licencias SQL Server para DonostiaTIK del Ayuntamiento de Donostia/ San Sebastián

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 29749.47 | No verificado | 29749.47 |

Importes literales: {"feedTaxExclusiveAmount":"29749.47","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"29749.47"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-08-31 | DOC_CN 2026-08-31 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso739239/es_doc/index.html |
| rectificacion | 2026-09-16 | DOC_CN 2026-09-16 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso739239/es_doc/index.html |
| rectificacion | 2026-09-24 | DOC_CN 2026-09-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso739239/es_doc/index.html |
| rectificacion | 2026-09-30 | DOC_CN 2026-09-30 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso739239/es_doc/index.html |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso739239/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20438566; actualizado 2026-11-24T13:27:21.450+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20438566 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### PcPG/2026/829082 — excluido

**Suministro de equipación informático para adaptación al sistema operativo Windows 11**

Órgano: Concello de Nigrán. Identificador: no verificado. ID interno: recheck-ag-58.

Decisión: La fecha DOC_CN inicial conservada es 2026-09-09; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratosdegalicia.gal/licitacion?N=829082.

#### Qué piden

Suministro de equipación informático para adaptación al sistema operativo Windows 11

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 54716.19 | No verificado | 45220 |

Importes literales: {"feedTaxExclusiveAmount":"54716.19","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"45220"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-09-09 | DOC_CN 2026-09-09 — Perfil del contratante | sin confirmar | https://www.contratosdegalicia.gal/licitacion?N=829082 |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratosdegalicia.gal/licitacion?N=829082 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20542823; actualizado 2026-11-24T12:11:39.612+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20542823 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 12720/2026 — excluido

**Servei per a la Gestió i el Desenvolupament del projecte Cultural La Capsa**

Órgano: Ajuntament del Prat de Llobregat. Identificador: no verificado. ID interno: recheck-ag-59.

Decisión: La fecha DOC_CN inicial conservada es 2026-06-17; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/d100cf0b-7eee-477f-9b7e-d7f0c3d84607/300948657.

#### Qué piden

Servei per a la Gestió i el Desenvolupament del projecte Cultural La Capsa

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 978484.32 | No verificado | 2369364.07 |

Importes literales: {"feedTaxExclusiveAmount":"978484.32","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"2369364.07"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-06-17 | DOC_CN 2026-06-17 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/d100cf0b-7eee-477f-9b7e-d7f0c3d84607/300948657 |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/d100cf0b-7eee-477f-9b7e-d7f0c3d84607/300948657 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/19889918; actualizado 2026-11-24T12:11:38.480+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/19889918 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 002_26000121 — excluido

**Evolució i renovació i manteniment i explotació de l’actual plataforma multicanal d’atenció ciutadana (PMAC) de l’Ajuntament de Barcelona, amb mesures de contractació pública sostenible**

Órgano: Institut Municipal Barcelona Innovació i Tecnologia. Identificador: no verificado. ID interno: recheck-ag-60.

Decisión: El presupuesto total sin IVA publicado alcanza o supera 70.000 €; no cumple el umbral.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/0a72d56f-60e7-4606-856f-c285496f1770/300948426.

#### Qué piden

Evolució i renovació i manteniment i explotació de l’actual plataforma multicanal d’atenció ciutadana (PMAC) de l’Ajuntament de Barcelona, amb mesures de contractació pública sostenible

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 4212936.81 | No verificado | 5808242.36 |

Importes literales: {"feedTaxExclusiveAmount":"4212936.81","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"5808242.36"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/0a72d56f-60e7-4606-856f-c285496f1770/300948426 |
| licitacion | 2026-11-24 | DOC_CN 2026-11-24 — DOUE | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/0a72d56f-60e7-4606-856f-c285496f1770/300948426 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997715; actualizado 2026-11-24T12:09:59.172+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997715 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |
| discovery | Datos abiertos PSCP | 002_26000121; filtro data_publicacio_anunci 24/11/2026 | https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json | verificado | Este campo puede reflejar una rectificación; se contrasta para las inclusiones. |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 2026/83 — excluido

**Subministrament d’equips informàtics portàtils per al PTGAS i PDI de la Universitat de Barcelona i serveis associats, d’acord a les característiques tècniques recollides en el plec de prescripcions tècniques (des d’ara PPT).
En aquesta contractació es sol·liciten 1.472 unitats mínimes d’equips informàtics portàtils.**

Órgano: Universitat de Barcelona. Identificador: no verificado. ID interno: recheck-ag-61.

Decisión: La fecha DOC_CN inicial conservada es 2026-09-01; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/338c8587-93d9-4c42-94ae-e848e37dacbd/300948528.

#### Qué piden

Subministrament d’equips informàtics portàtils per al PTGAS i PDI de la Universitat de Barcelona i serveis associats, d’acord a les característiques tècniques recollides en el plec de prescripcions tècniques (des d’ara PPT).
En aquesta contractació es sol·liciten 1.472 unitats mínimes d’equips informàtics portàtils.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 2743530 | No verificado | 2743530 |

Importes literales: {"feedTaxExclusiveAmount":"2743530","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"2743530"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-09-01 | DOC_CN 2026-09-01 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/338c8587-93d9-4c42-94ae-e848e37dacbd/300948528 |
| adjudicacion | 2026-10-28 | DOC_CAN_ADJ 2026-10-28 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/338c8587-93d9-4c42-94ae-e848e37dacbd/300948528 |
| desconocido | 2026-11-24 | DOC_FORM 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/338c8587-93d9-4c42-94ae-e848e37dacbd/300948528 |
| desconocido | 2026-11-24 | DOC_FORM 2026-11-24 — DOUE | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/338c8587-93d9-4c42-94ae-e848e37dacbd/300948528 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20801946; actualizado 2026-11-24T12:07:01.366+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20801946 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### SER_OBE_2026_0007 — excluido

**La contractació d’un servei comunitari per a la dinamització dels barris de la ciutat, que preferentment, es durà a terme en els barris en els quals es desenvolupa el projecte Barris Vius: La Mariola, Mangraners i Clot de les Granotes i Centre Històric.

Per dur a terme aquest servei caldrà adscriure a l’execució del contracte un mínim de tres professionals especialitzats en la matèria per als programes descrits en aquest objecte, amb perfil d’educadors/es socials i/o en el camp de les humanitats i coordinats amb la figura d’un coordinador amb dedicació parcial. En el Plec de Prescripcions Tècniques es detalla el perfil d’aquests professionals.**

Órgano: Ajuntament de Lleida. Identificador: no verificado. ID interno: recheck-ag-62.

Decisión: La fecha DOC_CN inicial conservada es 2026-08-04; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/82bd3c2b-c0b2-4cd5-afdc-dd98992ee6d2/300948391.

#### Qué piden

La contractació d’un servei comunitari per a la dinamització dels barris de la ciutat, que preferentment, es durà a terme en els barris en els quals es desenvolupa el projecte Barris Vius: La Mariola, Mangraners i Clot de les Granotes i Centre Històric.

Per dur a terme aquest servei caldrà adscriure a l’execució del contracte un mínim de tres professionals especialitzats en la matèria per als programes descrits en aquest objecte, amb perfil d’educadors/es socials i/o en el camp de les humanitats i coordinats amb la figura d’un coordinador amb dedicació parcial. En el Plec de Prescripcions Tècniques es detalla el perfil d’aquests professionals.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 122281.15 | No verificado | 383208.96 |

Importes literales: {"feedTaxExclusiveAmount":"122281.15","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"383208.96"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-08-04 | DOC_CN 2026-08-04 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/82bd3c2b-c0b2-4cd5-afdc-dd98992ee6d2/300948391 |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/82bd3c2b-c0b2-4cd5-afdc-dd98992ee6d2/300948391 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20251593; actualizado 2026-11-24T12:04:26.444+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20251593 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 2611MS04 — excluido

**Renovar per un any més la subscripció de les llicències de RedHat actuals. * 17 Red Hat Enterprise Linux Server, Standard (Physical or Virtual Nodes) * 1 Red Hat JBoss Enterprise Application Platform, 16-Core Standard**

Órgano: Corporació Catalana de Mitjans Audiovisuals, SA (CCMA, SA). Identificador: no verificado. ID interno: recheck-ag-63.

Decisión: Renovación de suscripciones Red Hat; no exige desarrollo a medida.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/4f2c6e23-791f-4bcb-abf9-fda32fbc0089/300947898.

#### Qué piden

Renovar per un any més la subscripció de les llicències de RedHat actuals. * 17 Red Hat Enterprise Linux Server, Standard (Physical or Virtual Nodes) * 1 Red Hat JBoss Enterprise Application Platform, 16-Core Standard

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 22000 | No verificado | 22000 |

Importes literales: {"feedTaxExclusiveAmount":"22000","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"22000"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/4f2c6e23-791f-4bcb-abf9-fda32fbc0089/300947898 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |
| PCA QC 2611MS04.pdf | https://contractaciopublica.cat/portal-api/descarrega-document/302829724/7FAD866EDDC8DBBACBE3752C26E01977 | Descargado; texto extraído. Revisión de páginas indicadas en evidencias. |
| PPT 2611MS04.pdf | https://contractaciopublica.cat/portal-api/descarrega-document/302829725/925E93E27BC2C1A81C6AF6B604672CAA | Descargado; texto extraído. Revisión de páginas indicadas en evidencias. |

#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997733; actualizado 2026-11-24T12:03:10.102+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997733 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |
| discovery | Datos abiertos PSCP | 2611MS04; filtro data_publicacio_anunci 24/11/2026 | https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json | verificado | Este campo puede reflejar una rectificación; se contrasta para las inclusiones. |
| scope | PPT 2611MS04.pdf | PPT p. 1 | https://contractaciopublica.cat/portal-api/descarrega-document/302829725/925E93E27BC2C1A81C6AF6B604672CAA | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

Ver los campos no extraídos y el estado de cada documento.

### 006_26001719 — incluido

**Contracte de servei d’oficina tècnica especialitzada en la planificació, coordinació i seguiment de projectes web, aplicacions i altres serveis digitals adreçats a la ciutadania, i suport a la definició de solucions tecnològiques en l’àmbit digital, amb mesures de contractació pública sostenible**

Órgano: Institut de Cultura de Barcelona. Identificador: P5890006I. ID interno: recheck-ag-64.

Decisión: Publicación inicial del 24/11 y PBL sin IVA 57.953,80 €. Incluido por relación directa con proyectos web: consultoría técnica y definición de soluciones; no es un encargo de programación directa.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/11d02b68-ffda-455e-9986-2ff66b62ef0f/300946888.

#### Qué piden

Oficina técnica para planificar, coordinar y seguir proyectos web, aplicaciones y servicios digitales de ICUB. Analiza necesidades y requisitos, define soluciones, arquitectura e integración y valida la calidad técnica. Entrega informes, documentación funcional y técnica, cuadros de seguimiento y trazabilidad; coordina a las empresas desarrolladoras.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 57953.8 | 70124.1 | 278178.24 |

Importes literales: {"budgetNet":"57953.8","budgetGross":"70124.1","estimatedValue":"278178.24"}.

Duración: Un año desde 01/01/2027 o desde el acta de inicio si es posterior.

Prórrogas: Hasta tres años adicionales. Posible continuidad excepcional hasta nueve meses bajo las condiciones del PCAP. VEC 278.178,24 € incorpora prórrogas y modificaciones; el filtro usa PBL inicial sin IVA.

Pago: Factura electrónica mensual, previa comprobación y aprobación en un máximo de 10 días naturales (PCAP §17, p. 28). Plazo efectivo de abono no extraído.

#### Baremo

| Criterio | Puntos | Tipo | Cómo se calcula | Evidencia |
| --- | --- | --- | --- | --- |
| B1. Metodología | 15 | juicio | Método de trabajo 6; organización y roles 5; adaptación a ICUB 4. | PCAP pp. 19–20 |
| B2. Gobernanza | 15 | juicio | Roles y decisiones 5; coordinación de agentes 5; dependencias entre proyectos 5. | PCAP pp. 20 |
| B3. Definición técnica de soluciones | 15 | juicio | Necesidades y requisitos 5; calidad técnica 6; integración en el ecosistema 4. | PCAP pp. 20–21 |
| C1. Precio por hora | 25 | automatico | Sénior: hasta 15 puntos, máximo 66,44 €/h. Júnior: hasta 10, máximo 27,18 €/h. Aplicar fórmula por perfil. | PCAP pp. 21 |
| C2. Seguimiento | 10 | automatico | KPI avanzados 5; monitorización automatizada / dashboard 5. | PCAP pp. 22 |
| C3. Informes | 10 | automatico | Periodicidad adicional quincenal 3 o semanal 5; informe ejecutivo de riesgos/desviaciones/medidas correctoras 5. | PCAP pp. 22 |
| C4. Riesgos e incidencias | 10 | automatico | Clasificación y prioridad 3; respuesta y escalado documentados 3; registro corporativo trazable 4. | PCAP pp. 22–23 |

Fórmula: P = [(precio unitario máximo − precio unitario ofertado) / (precio unitario máximo − mejor precio unitario ofertado)] × puntos máximos

Variables: Se aplica por perfil: sénior (66,44 €/h, 15 puntos) y júnior (27,18 €/h, 10 puntos). La mejor oferta válida obtiene el máximo y la oferta al precio máximo obtiene cero si el denominador es positivo.

Límites: Si todas las ofertas igualan el máximo, el denominador es cero; no se establece solución expresa. Para anormalidad debe aclararse cómo se combina la oferta de precios unitarios con la referencia al presupuesto neto.

Anormalidad:

- PCAP §10.6, p. 23: oferta inferior en un 10 % a la media aritmética. Si solo hay una, inferior en un 20 % al presupuesto neto de licitación.
- PCAP §10.7: audiencia y justificación; rechazo por incumplimientos laborales/sociales/ambientales o subcontratación. Contiene previsión relativa a salarios por debajo de mercado. No se sustituye este texto por los umbrales de otro expediente.

#### Cierre

2026-12-28T11:00:00.000Z (JSON oficial). Zona oficial: UTC original; conversión a Europe/Madrid (CET, UTC+1). Plataforma: Portal de licitaciones del Ayuntamiento de Barcelona. https://licitacions.bcn.cat/

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-24 | 2026-11-24T09:02:10.453Z | UTC (Z explícita en JSON oficial) | https://contractaciopublica.cat/ca/detall-publicacio/11d02b68-ffda-455e-9986-2ff66b62ef0f/300946888 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Anuncio de licitación y pliegos iniciales descargados 02/12/2026; no se observó rectificación en la consulta. Véanse hashes y registro PDF.

| Documento | Enlace | Estado |
| --- | --- | --- |
| 006_26001719 PCAP.pdf | https://contractaciopublica.cat/portal-api/descarrega-document/302826009/E8190E4A7D8E7BD2CB13D6FB2B32D99A | Descargado; texto extraído. Revisión de páginas indicadas en evidencias. |
| 006_26001719 PPT.pdf | https://contractaciopublica.cat/portal-api/descarrega-document/302826013/5B3033364B2C3E6B5036D7301CFB97A9 | Descargado; texto extraído. Revisión de páginas indicadas en evidencias. |

#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997736; actualizado 2026-11-24T12:02:28.919+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997736 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |
| discovery | Datos abiertos PSCP | 006_26001719; filtro data_publicacio_anunci 24/11/2026 | https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json | verificado | Este campo puede reflejar una rectificación; se contrasta para las inclusiones. |
| initialDate | JSON oficial PSCP | dataPublicacioReal; fase anuncio de licitación, contrastado con navegador | https://contractaciopublica.cat/portal-api/documents-publicacio/json-xifrat/300946888/O_2Ixw5phqnbc38qreW_Zbq9poASCcG5ueoW7HcHuyeIg0j6_9xK5JduDhJHhN1GaSaN_VCw8o52Swk8wFQk4bTW8DvP7QnkSneqQxCDb81mnRe-RV9Pc8W4kh5Zs-PpMoHkcdMuE3peGuIGWWYlPrtOBNtpPJoZGjRqnA3k9nNFpS_umIiLBDGZrE9eG-hHufkMz-86tPD8w0dyatTELP4KFuEyuBv0uMuxLspX0Lb5gqzBCGqfUrIaeh07KlJ_LzH2x3wZ7HJ36qxyg5kudulhIGFrFCsCtlG-CC01ZqXrwmQDTBbh69ctNI3sqKVIefWimuitp-OKqCL-GMMR_A== | verificado |  |
| budgetNet | 006_26001719 PCAP.pdf | Cláusulas 2–3, pp. 5–6 | https://contractaciopublica.cat/portal-api/descarrega-document/302826009/E8190E4A7D8E7BD2CB13D6FB2B32D99A | verificado |  |
| scope | 006_26001719 PPT.pdf | §1–3, pp. 1–5: definición técnica y coordinación de proyectos web | https://contractaciopublica.cat/portal-api/descarrega-document/302826013/5B3033364B2C3E6B5036D7301CFB97A9 | verificado |  |
| duration | PCAP | §3, p. 7 | https://contractaciopublica.cat/portal-api/descarrega-document/302826009/E8190E4A7D8E7BD2CB13D6FB2B32D99A | verificado |  |
| criteria | PCAP | §10, pp. 19–23; fórmula p. 21 contrastada visualmente | https://contractaciopublica.cat/portal-api/descarrega-document/302826009/E8190E4A7D8E7BD2CB13D6FB2B32D99A | verificado |  |
| abnormality | PCAP | §10.6–10.7, p. 23 | https://contractaciopublica.cat/portal-api/descarrega-document/302826009/E8190E4A7D8E7BD2CB13D6FB2B32D99A | verificado |  |
| payment | PCAP | §17, p. 28 | https://contractaciopublica.cat/portal-api/descarrega-document/302826009/E8190E4A7D8E7BD2CB13D6FB2B32D99A | verificado |  |
| deadline | PSCP JSON y navegador | 28/12/2026 12:00 CET; contraste TED pendiente | https://contractaciopublica.cat/ca/detall-publicacio/11d02b68-ffda-455e-9986-2ff66b62ef0f/300946888 | verificado |  |

#### Discrepancias

- Alcance: oficina técnica vinculada al desarrollo web, sin programación directa. Se presenta expresamente como consultoría relacionada; no confundir con desarrollo a medida.

#### Pendiente / ausente / inaccesible

- Contrastar cierre con anuncio DOUE/TED: el PCAP p. 7 establece su prevalencia si discrepa con el perfil. JSON enlaza eNotices2, sin publicación TED pública contrastada.
- Aclarar fórmula con denominador cero y agregación de precios unitarios para anormalidad.
- Plazo efectivo de pago pendiente de extraer.

### 2026/01498 — excluido

**Mantenimiento del software ICCA para las Unidades de Críticos de los hospitales de la red**

Órgano: OSAKIDETZA - Servicio Vasco de Salud -Director General. Identificador: no verificado. ID interno: recheck-ag-65.

Decisión: El presupuesto total sin IVA publicado alcanza o supera 70.000 €; no cumple el umbral.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/exposakisap2026001498/es_doc/index.html.

#### Qué piden

Mantenimiento del software ICCA para las Unidades de Críticos de los hospitales de la red

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 2312400 | No verificado | 4459770 |

Importes literales: {"feedTaxExclusiveAmount":"2312400","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"4459770"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| adjudicacion | 2026-11-18 | DOC_CAN_ADJ 2026-11-18 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/exposakisap2026001498/es_doc/index.html |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/exposakisap2026001498/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20963423; actualizado 2026-11-24T11:12:28.714+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20963423 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### BIS2024/017 — excluido

**Trabajos necesarios para la transformación digital del sistema de gestión del padrón municipal de las entidades locales del territorio histórico de Bizkaia**

Órgano: Fundación BiscayTIK -Director/a Gerente. Identificador: no verificado. ID interno: recheck-ag-66.

Decisión: La fecha DOC_CN inicial conservada es 2024-12-12; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia2844891/es_doc/index.html.

#### Qué piden

Trabajos necesarios para la transformación digital del sistema de gestión del padrón municipal de las entidades locales del territorio histórico de Bizkaia

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 1850000 | No verificado | 1850000 |

Importes literales: {"feedTaxExclusiveAmount":"1850000","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"1850000"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2024-12-12 | DOC_CN 2024-12-12 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia2844891/es_doc/index.html |
| rectificacion | 2024-12-17 | DOC_CN 2024-12-17 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia2844891/es_doc/index.html |
| rectificacion | 2024-12-20 | DOC_CN 2024-12-20 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia2844891/es_doc/index.html |
| rectificacion | 2024-12-27 | DOC_CN 2024-12-27 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia2844891/es_doc/index.html |
| rectificacion | 2025-01-10 | DOC_CN 2025-01-10 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia2844891/es_doc/index.html |
| adjudicacion | 2025-03-11 | DOC_CAN_ADJ 2025-03-11 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia2844891/es_doc/index.html |
| desconocido | 2025-08-10 | DOC_FORM 2025-08-10 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia2844891/es_doc/index.html |
| desconocido | 2026-03-12 | DOC_FORM 2026-03-12 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia2844891/es_doc/index.html |
| desconocido | 2026-11-23 | DOC_FORM 2026-11-23 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia2844891/es_doc/index.html |
| desconocido | 2026-11-24 | DOC_FORM 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia2844891/es_doc/index.html |
| desconocido | 2024-12-12 | DOC_FORM 2024-12-12 — DOUE | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia2844891/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/16268193; actualizado 2026-11-24T11:12:24.118+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/16268193 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### BIS2025/009 — excluido

**Servicios de mantenimiento correctivo, evolutivo y adaptativo en los módulos de Registro, Padrón, Expedientes y Servicios Sociales del proyecto BiscayTIK.**

Órgano: Fundación BiscayTIK -Director/a Gerente. Identificador: no verificado. ID interno: recheck-ag-67.

Decisión: La fecha DOC_CN inicial conservada es 2025-05-15; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3015549/es_doc/index.html.

#### Qué piden

Servicios de mantenimiento correctivo, evolutivo y adaptativo en los módulos de Registro, Padrón, Expedientes y Servicios Sociales del proyecto BiscayTIK.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 420000 | No verificado | 1512000 |

Importes literales: {"feedTaxExclusiveAmount":"420000","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"1512000"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2025-05-15 | DOC_CN 2025-05-15 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3015549/es_doc/index.html |
| rectificacion | 2025-06-13 | DOC_CN 2025-06-13 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3015549/es_doc/index.html |
| adjudicacion | 2025-07-02 | DOC_CAN_ADJ 2025-07-02 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3015549/es_doc/index.html |
| desconocido | 2025-09-04 | DOC_FORM 2025-09-04 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3015549/es_doc/index.html |
| desconocido | 2026-03-12 | DOC_FORM 2026-03-12 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3015549/es_doc/index.html |
| desconocido | 2026-11-23 | DOC_FORM 2026-11-23 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3015549/es_doc/index.html |
| desconocido | 2026-11-23 | DOC_FORM 2026-11-23 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3015549/es_doc/index.html |
| desconocido | 2026-11-24 | DOC_FORM 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3015549/es_doc/index.html |
| desconocido | 2025-05-15 | DOC_FORM 2025-05-15 — DOUE | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3015549/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/17286118; actualizado 2026-11-24T11:12:22.791+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/17286118 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### EJIE-2026-128 — excluido

**Servicios para la construcción y evolución del sistema de series temporales de métricas para el periodo 2026-2028**

Órgano: EJIE, S.A. - Sociedad Informática del Gobierno Vasco-Director General, Presidente, Vicepresidente del Consejo de Administración o Consejo de Administraci. Identificador: no verificado. ID interno: recheck-ag-68.

Decisión: La fecha DOC_CN inicial conservada es 2026-10-17; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso750433/es_doc/index.html.

#### Qué piden

Servicios para la construcción y evolución del sistema de series temporales de métricas para el periodo 2026-2028

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 318805.49 | No verificado | 318805.49 |

Importes literales: {"feedTaxExclusiveAmount":"318805.49","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"318805.49"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-10-17 | DOC_CN 2026-10-17 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso750433/es_doc/index.html |
| rectificacion | 2026-11-06 | DOC_CN 2026-11-06 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso750433/es_doc/index.html |
| rectificacion | 2026-11-12 | DOC_CN 2026-11-12 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso750433/es_doc/index.html |
| rectificacion | 2026-11-16 | DOC_CN 2026-11-16 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso750433/es_doc/index.html |
| rectificacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso750433/es_doc/index.html |
| rectificacion | 2026-10-19 | DOC_CN 2026-10-19 — DOUE | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso750433/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20711923; actualizado 2026-11-24T11:12:08.742+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20711923 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### PcPG/2026/828509 — excluido

**AMT-2026-0104: Suministro de licencias de uso y actualización de la plataforma HelpDesk corporativa de la Xunta de Galicia basada en OTRS**

Órgano: Axencia para a Modernización Tecnolóxica de Galicia (AMTEGA). Identificador: no verificado. ID interno: recheck-ag-69.

Decisión: La fecha DOC_CN inicial conservada es 2026-06-30; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratosdegalicia.gal/licitacion?N=828509.

#### Qué piden

AMT-2026-0104: Suministro de licencias de uso y actualización de la plataforma HelpDesk corporativa de la Xunta de Galicia basada en OTRS

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 181500 | No verificado | 300000 |

Importes literales: {"feedTaxExclusiveAmount":"181500","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"300000"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| rectificacion | 2026-07-01 | DOC_CN 2026-07-01 — Perfil del contratante | sin confirmar | https://www.contratosdegalicia.gal/licitacion?N=828509 |
| licitacion | 2026-06-30 | DOC_CN 2026-06-30 — DOUE | sin confirmar | https://www.contratosdegalicia.gal/licitacion?N=828509 |
| adjudicacion | 2026-10-14 | DOC_CAN_ADJ 2026-10-14 — Perfil del contratante | sin confirmar | https://www.contratosdegalicia.gal/licitacion?N=828509 |
| desconocido | 2026-11-23 | DOC_FORM 2026-11-23 — Perfil del contratante | sin confirmar | https://www.contratosdegalicia.gal/licitacion?N=828509 |
| desconocido | 2026-11-24 | DOC_FORM 2026-11-24 — DOUE | sin confirmar | https://www.contratosdegalicia.gal/licitacion?N=828509 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/19968847; actualizado 2026-11-24T11:11:48.736+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/19968847 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### PcPG/2026/828099 — excluido

**AMT-2026-0078: Servicio de implantación y puesta en funcionamiento de los proyectos tecnológicos en el ámbito de Trabajo y Empleo**

Órgano: Axencia para a Modernización Tecnolóxica de Galicia (AMTEGA). Identificador: no verificado. ID interno: recheck-ag-70.

Decisión: La fecha DOC_CN inicial conservada es 2026-05-20; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratosdegalicia.gal/licitacion?N=828099.

#### Qué piden

AMT-2026-0078: Servicio de implantación y puesta en funcionamiento de los proyectos tecnológicos en el ámbito de Trabajo y Empleo

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 389399.2 | No verificado | 772362.05 |

Importes literales: {"feedTaxExclusiveAmount":"389399.2","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"772362.05"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| rectificacion | 2026-05-21 | DOC_CN 2026-05-21 — Perfil del contratante | sin confirmar | https://www.contratosdegalicia.gal/licitacion?N=828099 |
| licitacion | 2026-05-20 | DOC_CN 2026-05-20 — DOUE | sin confirmar | https://www.contratosdegalicia.gal/licitacion?N=828099 |
| adjudicacion | 2026-10-23 | DOC_CAN_ADJ 2026-10-23 — Perfil del contratante | sin confirmar | https://www.contratosdegalicia.gal/licitacion?N=828099 |
| desconocido | 2026-11-23 | DOC_FORM 2026-11-23 — Perfil del contratante | sin confirmar | https://www.contratosdegalicia.gal/licitacion?N=828099 |
| desconocido | 2026-11-24 | DOC_FORM 2026-11-24 — DOUE | sin confirmar | https://www.contratosdegalicia.gal/licitacion?N=828099 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/19727930; actualizado 2026-11-24T11:11:47.524+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/19727930 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 8379_0005-CP04-2026-000079 — excluido

**Mantenimiento y soporte de Archibaldo, avatar de inteligencia artificial del Archivo Real y General de Navarra durante el periodo 2026-2030**

Órgano: el Director General de Telecomunicaciones y Digitalización. Identificador: no verificado. ID interno: recheck-ag-71.

Decisión: El presupuesto total sin IVA publicado alcanza o supera 70.000 €; no cumple el umbral.

Anuncio oficial: https://hacienda.navarra.es/sicpportal/ctaDatosAdjudicacion.aspx?cod=8379&Ticket=261123095223460C9412.

#### Qué piden

Mantenimiento y soporte de Archibaldo, avatar de inteligencia artificial del Archivo Real y General de Navarra durante el periodo 2026-2030

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 74250 | No verificado | 74250 |

Importes literales: {"feedTaxExclusiveAmount":"74250","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"74250"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| adjudicacion | 2026-11-23 | DOC_CAN_ADJ 2026-11-23 — Perfil del contratante | sin confirmar | https://hacienda.navarra.es/sicpportal/ctaDatosAdjudicacion.aspx?cod=8379&Ticket=261123095223460C9412 |
| desconocido | 2026-11-24 | DOC_FORM 2026-11-24 — Perfil del contratante | sin confirmar | https://hacienda.navarra.es/sicpportal/ctaDatosAdjudicacion.aspx?cod=8379&Ticket=261123095223460C9412 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20987216; actualizado 2026-11-24T11:00:09.825+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20987216 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### CONTR 2026 0000343914 — excluido

**Actualización del sistema de control de varas de las maniobras sala A TC**

Órgano: Agencia Andaluza de Instituciones Culturales. Identificador: no verificado. ID interno: recheck-ag-72.

Decisión: La fecha DOC_CN inicial conservada es 2026-10-29; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc_sirec/perfiles-licitaciones/detalle-licitacion.jsf?idExpediente=1035270.

#### Qué piden

Actualización del sistema de control de varas de las maniobras sala A TC

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 31404.96 | No verificado | 31404.96 |

Importes literales: {"feedTaxExclusiveAmount":"31404.96","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"31404.96"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-10-29 | DOC_CN 2026-10-29 — Perfil del contratante | sin confirmar | https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc_sirec/perfiles-licitaciones/detalle-licitacion.jsf?idExpediente=1035270 |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — Perfil del contratante | sin confirmar | https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc_sirec/perfiles-licitaciones/detalle-licitacion.jsf?idExpediente=1035270 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20810457; actualizado 2026-11-24T10:42:32.440+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20810457 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### CONTR 2026 0000238644 — excluido

**servicio medios de pago electr. a favor junta de andalucía**

Órgano: Agencia Digital de Andalucía. Identificador: no verificado. ID interno: recheck-ag-73.

Decisión: La fecha DOC_CN inicial conservada es 2026-10-02; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc_sirec/perfiles-licitaciones/detalle-licitacion.jsf?idExpediente=1013582.

#### Qué piden

servicio medios de pago electr. a favor junta de andalucía

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 596952 | No verificado | 1432684.8 |

Importes literales: {"feedTaxExclusiveAmount":"596952","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"1432684.8"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-10-02 | DOC_CN 2026-10-02 — Perfil del contratante | sin confirmar | https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc_sirec/perfiles-licitaciones/detalle-licitacion.jsf?idExpediente=1013582 |
| desconocido | 2026-11-24 | RENUNCIA 2026-11-24 — Perfil del contratante | sin confirmar | https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc_sirec/perfiles-licitaciones/detalle-licitacion.jsf?idExpediente=1013582 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20615534; actualizado 2026-11-24T10:42:31.031+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20615534 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### PAS 36-2026 — excluido

**Contrato de servicio de análisis avanzado de resonancia magnética en casos de conmoción cerebral, para la fundación para la investigación biomédica del hospital universitario la paz a adjudicar por procedimiento abierto simplificado mediante pluralidad de criterios.**

Órgano: Fundación para la Investigación Biomédica del Hospital Universitario La Paz. Identificador: no verificado. ID interno: recheck-ag-74.

Decisión: La fecha DOC_CN inicial conservada es 2026-07-17; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://contratos-publicos.comunidad.madrid/contrato-publico/contrato-servicio-analisis-avanzado-resonancia-magnetica-casos-conmocion-cerebral.

#### Qué piden

Contrato de servicio de análisis avanzado de resonancia magnética en casos de conmoción cerebral, para la fundación para la investigación biomédica del hospital universitario la paz a adjudicar por procedimiento abierto simplificado mediante pluralidad de criterios.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 30600 | No verificado | 30600 |

Importes literales: {"feedTaxExclusiveAmount":"30600","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"30600"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-07-17 | DOC_CN 2026-07-17 — PCPCM – Perfil contratante | sin confirmar | https://contratos-publicos.comunidad.madrid/contrato-publico/contrato-servicio-analisis-avanzado-resonancia-magnetica-casos-conmocion-cerebral |
| licitacion | 2026-07-17 | DOC_CN 2026-07-17 — Perfil del contratante | sin confirmar | https://contratos-publicos.comunidad.madrid/contrato-publico/contrato-servicio-analisis-avanzado-resonancia-magnetica-casos-conmocion-cerebral |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — PCPCM – Perfil contratante | sin confirmar | https://contratos-publicos.comunidad.madrid/contrato-publico/contrato-servicio-analisis-avanzado-resonancia-magnetica-casos-conmocion-cerebral |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — Perfil del contratante | sin confirmar | https://contratos-publicos.comunidad.madrid/contrato-publico/contrato-servicio-analisis-avanzado-resonancia-magnetica-casos-conmocion-cerebral |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20081772; actualizado 2026-11-24T10:26:28.650+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20081772 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 17-CSA-2026 — excluido

**L’objecte de l’Acord Marc és la selecció de l’empresa que podrà efectuar el corresponent subministrament d’eines d’explotació de dades, d’una d’agrupació de dades i una de benchmarking, d’acord amb les característiques tècniques i condicions definides en el Plec de Prescripcions Tècniques**

Órgano: Consorci Sanitari de l'Anoia. Identificador: no verificado. ID interno: recheck-ag-75.

Decisión: La fecha DOC_CN inicial conservada es 2026-09-30; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/9e99a8ae-81e5-4873-8f05-512dab4b814a/300948205.

#### Qué piden

L’objecte de l’Acord Marc és la selecció de l’empresa que podrà efectuar el corresponent subministrament d’eines d’explotació de dades, d’una d’agrupació de dades i una de benchmarking, d’acord amb les característiques tècniques i condicions definides en el Plec de Prescripcions Tècniques

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 52800 | No verificado | 116160 |

Importes literales: {"feedTaxExclusiveAmount":"52800","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"116160"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-09-30 | DOC_CN 2026-09-30 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/9e99a8ae-81e5-4873-8f05-512dab4b814a/300948205 |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/9e99a8ae-81e5-4873-8f05-512dab4b814a/300948205 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20597801; actualizado 2026-11-24T10:07:14.786+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20597801 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 900271/26 — excluido

**Contrato administrativo de servicios consistente en la implantación y soporte a las oficinas de atención a la empresa metropolitana e impulso de la red metropolitana de oficinas de atención a la empresa (XMOAE).**

Órgano: Àrea Metropolitana de Barcelona. Identificador: no verificado. ID interno: recheck-ag-76.

Decisión: La fecha DOC_CN inicial conservada es 2026-07-28; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/72a53ecd-b9db-47d5-b254-1464ecdf059d/300948060.

#### Qué piden

Contrato administrativo de servicios consistente en la implantación y soporte a las oficinas de atención a la empresa metropolitana e impulso de la red metropolitana de oficinas de atención a la empresa (XMOAE).

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 250000 | No verificado | 500000 |

Importes literales: {"feedTaxExclusiveAmount":"250000","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"500000"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-07-28 | DOC_CN 2026-07-28 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/72a53ecd-b9db-47d5-b254-1464ecdf059d/300948060 |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/72a53ecd-b9db-47d5-b254-1464ecdf059d/300948060 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20147562; actualizado 2026-11-24T10:04:01.745+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20147562 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 245/2026/eAISSA — excluido

**L'objecte d'aquest plec és la prestació dels serveis de manteniment funcional i tècnic de l'aplicació JANO, en modalitat de Programari com a Servei (SaaS - Software as a Service). L'abast dels treballs comprèn el manteniment correctiu, preventiu, evolutiu i el suport a usuaris, garantint l'adequació a la normativa vigent i la integració amb altres sistemes d'informació corporatius.**

Órgano: Organisme Municipal d'Assistència Integral, Social I Sanitària (AISSA - MITJÀ PROPI). Identificador: no verificado. ID interno: recheck-ag-77.

Decisión: La fecha DOC_CN inicial conservada es 2026-09-28; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/1c6b190b-fb10-4794-ba8b-512676af24ae/300948043.

#### Qué piden

L'objecte d'aquest plec és la prestació dels serveis de manteniment funcional i tècnic de l'aplicació JANO, en modalitat de Programari com a Servei (SaaS - Software as a Service). L'abast dels treballs comprèn el manteniment correctiu, preventiu, evolutiu i el suport a usuaris, garantint l'adequació a la normativa vigent i la integració amb altres sistemes d'informació corporatius.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 43114.26 | No verificado | 57485.68 |

Importes literales: {"feedTaxExclusiveAmount":"43114.26","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"57485.68"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-09-28 | DOC_CN 2026-09-28 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/1c6b190b-fb10-4794-ba8b-512676af24ae/300948043 |
| adjudicacion | 2026-11-19 | DOC_CAN_ADJ 2026-11-19 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/1c6b190b-fb10-4794-ba8b-512676af24ae/300948043 |
| desconocido | 2026-11-24 | DOC_FORM 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/1c6b190b-fb10-4794-ba8b-512676af24ae/300948043 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20963181; actualizado 2026-11-24T10:03:38.053+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20963181 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### MNAC-2026-210 — pendiente

**Subscripció del programari i serveis de Fotoware per al Museu Nacional d’Art de Catalunya, amb mesures de contractació pública responsable social i ambiental**

Órgano: Consorci Museu Nacional d'Art de Catalunya. Identificador: no verificado. ID interno: recheck-ag-78.

Decisión: Falta contrastar el alcance y/o la publicación inicial y los importes con los documentos del perfil.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/1372c1bb-18bd-4179-8e54-17b43444c3c5/300947980.

#### Qué piden

Subscripció del programari i serveis de Fotoware per al Museu Nacional d’Art de Catalunya, amb mesures de contractació pública responsable social i ambiental

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 38800 | No verificado | 46560 |

Importes literales: {"feedTaxExclusiveAmount":"38800","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"46560"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| adjudicacion | 2026-11-10 | DOC_CAN_ADJ 2026-11-10 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/1372c1bb-18bd-4179-8e54-17b43444c3c5/300947980 |
| desconocido | 2026-11-24 | DOC_FORM 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/1372c1bb-18bd-4179-8e54-17b43444c3c5/300947980 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20881280; actualizado 2026-11-24T10:03:34.027+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20881280 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 2025/0040515 — excluido

**Suport per al desenvolupament dels projectes d'educació ambiental en l'àmbit de les comunitats energètiques escolars, dividit en 2 lots**

Órgano: Diputació de Barcelona. Identificador: no verificado. ID interno: recheck-ag-79.

Decisión: La fecha DOC_CN inicial conservada es 2026-06-30; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/f2d1f7b9-7839-41af-98db-27b2a0bd0b60/300947573.

#### Qué piden

Suport per al desenvolupament dels projectes d'educació ambiental en l'àmbit de les comunitats energètiques escolars, dividit en 2 lots

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 95454.8 | No verificado | 190909.6 |

Importes literales: {"feedTaxExclusiveAmount":"95454.8","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"190909.6"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| desconocido | 2026-03-18 | DOC_PIN 2026-03-18 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/f2d1f7b9-7839-41af-98db-27b2a0bd0b60/300947573 |
| licitacion | 2026-06-30 | DOC_CN 2026-06-30 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/f2d1f7b9-7839-41af-98db-27b2a0bd0b60/300947573 |
| adjudicacion | 2026-10-27 | DOC_CAN_ADJ 2026-10-27 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/f2d1f7b9-7839-41af-98db-27b2a0bd0b60/300947573 |
| adjudicacion | 2026-10-27 | DOC_CAN_ADJ 2026-10-27 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/f2d1f7b9-7839-41af-98db-27b2a0bd0b60/300947573 |
| desconocido | 2026-11-24 | DOC_FORM 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/f2d1f7b9-7839-41af-98db-27b2a0bd0b60/300947573 |
| desconocido | 2026-11-24 | DOC_FORM 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/f2d1f7b9-7839-41af-98db-27b2a0bd0b60/300947573 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/19269978; actualizado 2026-11-24T10:03:05.188+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/19269978 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 252/2026 — excluido

**El departament d’Information Technology Services (ITS) del CRAG, responsable de proporcionar serveis 
essencials de suport i desenvolupament informàtic i tecnològic a l’entitat, té la necessitat de contractar el 
subministrament d’equipament informàtic destinat a substituir equips obsolets o que presenten greus 
problemes de compatibilitat i seguretat derivats de la seva antiguitat.**

Órgano: Centre de Recerca Agrigenòmica (CRAG). Identificador: no verificado. ID interno: recheck-ag-80.

Decisión: La fecha DOC_CN inicial conservada es 2026-11-12; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/1ae256dc-c1ed-4462-8d3d-193f928cc1b9/300947400.

#### Qué piden

El departament d’Information Technology Services (ITS) del CRAG, responsable de proporcionar serveis 
essencials de suport i desenvolupament informàtic i tecnològic a l’entitat, té la necessitat de contractar el 
subministrament d’equipament informàtic destinat a substituir equips obsolets o que presenten greus 
problemes de compatibilitat i seguretat derivats de la seva antiguitat.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 3330 | No verificado | 3330 |

Importes literales: {"feedTaxExclusiveAmount":"3330","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"3330"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-12 | DOC_CN 2026-11-12 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/1ae256dc-c1ed-4462-8d3d-193f928cc1b9/300947400 |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/1ae256dc-c1ed-4462-8d3d-193f928cc1b9/300947400 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997781; actualizado 2026-11-24T10:02:57.833+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997781 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 26_11_L1_34 — pendiente

**2023/140 - ugc análisis clínicos y microbiología. hospital infanta elena**

Órgano: Fundación Pública Andaluza Progreso y Salud. Identificador: no verificado. ID interno: recheck-ag-81.

Decisión: Título clínico poco descriptivo, pero CPV 72225000. Solo consta adjudicación del 24/11; no se descarta por el título sin comprobar el alcance y la publicación inicial.

Anuncio oficial: https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc_sirec/perfiles-licitaciones/detalle-licitacion.jsf?idExpediente=1014571.

#### Qué piden

2023/140 - ugc análisis clínicos y microbiología. hospital infanta elena

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 554 | No verificado | 554 |

Importes literales: {"feedTaxExclusiveAmount":"554","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"554"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — Perfil del contratante | sin confirmar | https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc_sirec/perfiles-licitaciones/detalle-licitacion.jsf?idExpediente=1014571 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997788; actualizado 2026-11-24T09:42:04.451+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997788 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### E0065/2026 — excluido

**Servicio soporte-consultoría EIZU-GEPEIZU**

Órgano: Gobierno Vasco-Dirección de Gestión Económica y Recursos Generales. Identificador: no verificado. ID interno: recheck-ag-82.

Decisión: El presupuesto total sin IVA publicado alcanza o supera 70.000 €; no cumple el umbral.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso752069/es_doc/index.html.

#### Qué piden

Servicio soporte-consultoría EIZU-GEPEIZU

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 108721.8 | No verificado | 199872.4 |

Importes literales: {"feedTaxExclusiveAmount":"108721.8","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"199872.4"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| adjudicacion | 2026-10-23 | DOC_CAN_ADJ 2026-10-23 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso752069/es_doc/index.html |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso752069/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_4.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20772634; actualizado 2026-11-24T09:12:04.588+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_4.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20772634 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 6201 — excluido

**Servicios de apoyo para la prescripción tecnológica**

Órgano: LANTIK-Director-Gerente. Identificador: no verificado. ID interno: recheck-ag-83.

Decisión: La fecha DOC_CN inicial conservada es 2026-05-13; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3457498/es_doc/index.html.

#### Qué piden

Servicios de apoyo para la prescripción tecnológica

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 570000 | No verificado | 2850000 |

Importes literales: {"feedTaxExclusiveAmount":"570000","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"2850000"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-05-13 | DOC_CN 2026-05-13 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3457498/es_doc/index.html |
| rectificacion | 2026-05-27 | DOC_CN 2026-05-27 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3457498/es_doc/index.html |
| rectificacion | 2026-06-25 | DOC_CN 2026-06-25 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3457498/es_doc/index.html |
| rectificacion | 2026-07-29 | DOC_CN 2026-07-29 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3457498/es_doc/index.html |
| rectificacion | 2026-10-15 | DOC_CN 2026-10-15 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3457498/es_doc/index.html |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3457498/es_doc/index.html |
| adjudicacion | 2026-05-13 | DOC_CAN_ADJ 2026-05-13 — DOUE | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3457498/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_4.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/19676522; actualizado 2026-11-24T09:12:02.112+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_4.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/19676522 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### E0052/2026 — excluido

**Asistencia técnica para la administración, soporte y evo Microfocus.**

Órgano: Gobierno Vasco-Viceconsejería de Seguridad. Identificador: no verificado. ID interno: recheck-ag-84.

Decisión: El presupuesto total sin IVA publicado alcanza o supera 70.000 €; no cumple el umbral.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso766086/es_doc/index.html.

#### Qué piden

Asistencia técnica para la administración, soporte y evo Microfocus.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 371900.82 | No verificado | 619834.71 |

Importes literales: {"feedTaxExclusiveAmount":"371900.82","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"619834.71"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso766086/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_4.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997794; actualizado 2026-11-24T09:11:56.616+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_4.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997794 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 21/2026-2786Q — excluido

**Suministro, instalación y apoyo en la puesta en marcha de la solución de software económico para el Ayuntamiento de Leioa y sus Organismos Autónomos (Soinu-Atadia y Euskararen Erakundea)**

Órgano: Ayuntamiento de Leioa-Alcaldia. Identificador: no verificado. ID interno: recheck-ag-85.

Decisión: La fecha DOC_CN inicial conservada es 2026-06-28; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html.

#### Qué piden

Suministro, instalación y apoyo en la puesta en marcha de la solución de software económico para el Ayuntamiento de Leioa y sus Organismos Autónomos (Soinu-Atadia y Euskararen Erakundea)

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 524363.01 | No verificado | 680068.68 |

Importes literales: {"feedTaxExclusiveAmount":"524363.01","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"680068.68"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-06-28 | DOC_CN 2026-06-28 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html |
| rectificacion | 2026-07-21 | DOC_CN 2026-07-21 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html |
| rectificacion | 2026-07-24 | DOC_CN 2026-07-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html |
| rectificacion | 2026-07-27 | DOC_CN 2026-07-27 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html |
| rectificacion | 2026-07-29 | DOC_CN 2026-07-29 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html |
| rectificacion | 2026-08-17 | DOC_CN 2026-08-17 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html |
| rectificacion | 2026-08-20 | DOC_CN 2026-08-20 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html |
| rectificacion | 2026-09-08 | DOC_CN 2026-09-08 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html |
| rectificacion | 2026-09-15 | DOC_CN 2026-09-15 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html |
| rectificacion | 2026-09-15 | DOC_CN 2026-09-15 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html |
| rectificacion | 2026-09-21 | DOC_CN 2026-09-21 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html |
| rectificacion | 2026-09-25 | DOC_CN 2026-09-25 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html |
| rectificacion | 2026-09-29 | DOC_CN 2026-09-29 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html |
| rectificacion | 2026-10-21 | DOC_CN 2026-10-21 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html |
| rectificacion | 2026-10-30 | DOC_CN 2026-10-30 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html |
| rectificacion | 2026-11-23 | DOC_CN 2026-11-23 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html |
| desconocido | 2026-11-24 | DOC_FORM 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html |
| desconocido | 2026-06-29 | DOC_FORM 2026-06-29 — DOUE | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_4.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/19948507; actualizado 2026-11-24T09:11:55.466+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_4.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/19948507 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 11/2026/PA — excluido

**Implantación y mantenimiento de herramientas informáticas de gestión de nóminas y personal de la institución del Ararteko**

Órgano: ARARTEKO Defensoría del Pueblo del País Vasco-Ararteko. Identificador: no verificado. ID interno: recheck-ag-86.

Decisión: La fecha DOC_CN inicial conservada es 2026-11-23; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso766079/es_doc/index.html.

#### Qué piden

Implantación y mantenimiento de herramientas informáticas de gestión de nóminas y personal de la institución del Ararteko

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 102500 | No verificado | 123000 |

Importes literales: {"feedTaxExclusiveAmount":"102500","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"123000"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-23 | DOC_CN 2026-11-23 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso766079/es_doc/index.html |
| rectificacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso766079/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_4.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20987032; actualizado 2026-11-24T09:11:54.182+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_4.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20987032 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 51/26 PN — pendiente

**Suministro de la licencia tipo TECS de “ANSYS Academic Multiphysics Campus Solution (10/100)”**

Órgano: UPV/EHU - Universidad del País Vasco-La Gerente de la UPV/EHU. Identificador: no verificado. ID interno: recheck-ag-87.

Decisión: Falta contrastar el alcance y/o la publicación inicial y los importes con los documentos del perfil.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751393/es_doc/index.html.

#### Qué piden

Suministro de la licencia tipo TECS de “ANSYS Academic Multiphysics Campus Solution (10/100)”

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 5670 | No verificado | 5670 |

Importes literales: {"feedTaxExclusiveAmount":"5670","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"5670"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| adjudicacion | 2026-11-18 | DOC_CAN_ADJ 2026-11-18 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751393/es_doc/index.html |
| adjudicacion | 2026-11-18 | DOC_CAN_ADJ 2026-11-18 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751393/es_doc/index.html |
| desconocido | 2026-11-24 | DOC_FORM 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751393/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_4.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20963344; actualizado 2026-11-24T09:11:53.940+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_4.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20963344 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 80/26 — excluido

**Servicio de desarrollo, implantación y dinamización del proyecto “Lotu Basauri” para el Ayuntamiento de Basauri.**

Órgano: Ayuntamiento de Basauri-Alcalde. Identificador: no verificado. ID interno: recheck-ag-88.

Decisión: La fecha DOC_CN inicial conservada es 2026-10-16; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso750877/es_doc/index.html.

#### Qué piden

Servicio de desarrollo, implantación y dinamización del proyecto “Lotu Basauri” para el Ayuntamiento de Basauri.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 62510.74 | No verificado | 75012.89 |

Importes literales: {"feedTaxExclusiveAmount":"62510.74","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"75012.89"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-10-16 | DOC_CN 2026-10-16 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso750877/es_doc/index.html |
| rectificacion | 2026-10-30 | DOC_CN 2026-10-30 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso750877/es_doc/index.html |
| rectificacion | 2026-11-02 | DOC_CN 2026-11-02 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso750877/es_doc/index.html |
| rectificacion | 2026-11-16 | DOC_CN 2026-11-16 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso750877/es_doc/index.html |
| rectificacion | 2026-11-16 | DOC_CN 2026-11-16 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso750877/es_doc/index.html |
| rectificacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso750877/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_4.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20707870; actualizado 2026-11-24T09:11:53.203+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_4.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20707870 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 49/26 PA — excluido

**Contratación de suscripciones de Liferay utilizadas en la EHU tanto en el entorno productivo como en el no productivo**

Órgano: UPV/EHU - Universidad del País Vasco-La Gerente de la UPV/EHU. Identificador: no verificado. ID interno: recheck-ag-89.

Decisión: La fecha DOC_CN inicial conservada es 2026-10-23; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751418/es_doc/index.html.

#### Qué piden

Contratación de suscripciones de Liferay utilizadas en la EHU tanto en el entorno productivo como en el no productivo

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 265200 | No verificado | 318240 |

Importes literales: {"feedTaxExclusiveAmount":"265200","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"318240"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-10-23 | DOC_CN 2026-10-23 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751418/es_doc/index.html |
| rectificacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751418/es_doc/index.html |
| rectificacion | 2026-11-27 | DOC_CN 2026-11-27 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751418/es_doc/index.html |
| licitacion | 2026-10-23 | DOC_CN 2026-10-23 — DOUE | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751418/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261128_030105.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20773447; actualizado 2026-11-27T15:12:32.453+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261128_030105.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20773447 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### SG 15/27 — excluido

**Servicio de soporte y mantenimiento de las licencias de ORACLE propiedad de la Diputación Foral de Álava**

Órgano: Diputación Foral de Álava-Consejo de Gobierno Foral. Identificador: no verificado. ID interno: recheck-ag-90.

Decisión: La fecha DOC_CN inicial conservada es 2026-09-04; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso739369/es_doc/index.html.

#### Qué piden

Servicio de soporte y mantenimiento de las licencias de ORACLE propiedad de la Diputación Foral de Álava

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 424000 | No verificado | 848000 |

Importes literales: {"feedTaxExclusiveAmount":"424000","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"848000"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-09-04 | DOC_CN 2026-09-04 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso739369/es_doc/index.html |
| rectificacion | 2026-09-19 | DOC_CN 2026-09-19 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso739369/es_doc/index.html |
| rectificacion | 2026-09-24 | DOC_CN 2026-09-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso739369/es_doc/index.html |
| adjudicacion | 2026-10-21 | DOC_CAN_ADJ 2026-10-21 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso739369/es_doc/index.html |
| desconocido | 2026-11-24 | DOC_FORM 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso739369/es_doc/index.html |
| desconocido | 2026-09-04 | DOC_FORM 2026-09-04 — DOUE | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso739369/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_4.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20463472; actualizado 2026-11-24T09:11:39.288+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_4.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20463472 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### EJIE-2026-094 — excluido

**Suministro de Licenciamiento de Productos Microsoft para Educación 2027-2029**

Órgano: EJIE, S.A. - Sociedad Informática del Gobierno Vasco-Director General, Presidente, Vicepresidente del Consejo de Administración o Consejo de Administraci. Identificador: no verificado. ID interno: recheck-ag-91.

Decisión: La fecha DOC_CN inicial conservada es 2026-07-10; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso726908/es_doc/index.html.

#### Qué piden

Suministro de Licenciamiento de Productos Microsoft para Educación 2027-2029

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 2525836.2 | No verificado | 3031003.44 |

Importes literales: {"feedTaxExclusiveAmount":"2525836.2","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"3031003.44"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-07-10 | DOC_CN 2026-07-10 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso726908/es_doc/index.html |
| rectificacion | 2026-08-28 | DOC_CN 2026-08-28 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso726908/es_doc/index.html |
| rectificacion | 2026-09-07 | DOC_CN 2026-09-07 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso726908/es_doc/index.html |
| rectificacion | 2026-09-18 | DOC_CN 2026-09-18 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso726908/es_doc/index.html |
| rectificacion | 2026-09-21 | DOC_CN 2026-09-21 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso726908/es_doc/index.html |
| adjudicacion | 2026-10-22 | DOC_CAN_ADJ 2026-10-22 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso726908/es_doc/index.html |
| desconocido | 2026-11-24 | DOC_FORM 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso726908/es_doc/index.html |
| desconocido | 2026-07-10 | DOC_FORM 2026-07-10 — DOUE | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso726908/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_4.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20018802; actualizado 2026-11-24T09:11:38.116+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_4.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20018802 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 2026/0052/071/09 — excluido

**Contrato de servicios para gestión, creación de contenidos y dinamización digital de las webs y redes sociales de la Dirección de Cohesión Social.**

Órgano: Diputación Foral de Bizkaia-Diputada Foral de Empleo, Inclusión Social e Igualdad. Identificador: no verificado. ID interno: recheck-ag-92.

Decisión: El presupuesto total sin IVA publicado alcanza o supera 70.000 €; no cumple el umbral.

Anuncio oficial: https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3663227/es_doc/index.html.

#### Qué piden

Contrato de servicios para gestión, creación de contenidos y dinamización digital de las webs y redes sociales de la Dirección de Cohesión Social.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 190000 | No verificado | 285000 |

Importes literales: {"feedTaxExclusiveAmount":"190000","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"285000"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3663227/es_doc/index.html |
| licitacion | 2026-11-24 | DOC_CN 2026-11-24 — DOUE | sin confirmar | https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3663227/es_doc/index.html |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_4.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997797; actualizado 2026-11-24T09:11:35.920+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_4.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997797 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### PcPG/2026/829643 — excluido

**AMT-2027-0017: Servicio de evolución, mantenimiento y soporte técnico especializado del sistema de gestión de toponímia.**

Órgano: Axencia para a Modernización Tecnolóxica de Galicia (AMTEGA). Identificador: no verificado. ID interno: recheck-ag-93.

Decisión: La fecha DOC_CN inicial conservada es 2026-11-23; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratosdegalicia.gal/licitacion?N=829643.

#### Qué piden

AMT-2027-0017: Servicio de evolución, mantenimiento y soporte técnico especializado del sistema de gestión de toponímia.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 319730.4 | No verificado | 634176 |

Importes literales: {"feedTaxExclusiveAmount":"319730.4","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"634176"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| rectificacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratosdegalicia.gal/licitacion?N=829643 |
| licitacion | 2026-11-23 | DOC_CN 2026-11-23 — DOUE | sin confirmar | https://www.contratosdegalicia.gal/licitacion?N=829643 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_4.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997798; actualizado 2026-11-24T09:11:23.611+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_4.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997798 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### PcPG/2026/829642 — excluido

**AB-ASS1-26-071. Servicio de soporte de segundo nivel de las aplicaciones informáticas gestionadas en él Área Sanitario de Santiago de Compostela y Barbanza**

Órgano: Consellería de Sanidade- SERGAS. Identificador: no verificado. ID interno: recheck-ag-94.

Decisión: La fecha DOC_CN inicial conservada es 2026-11-23; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://www.contratosdegalicia.gal/licitacion?N=829642.

#### Qué piden

AB-ASS1-26-071. Servicio de soporte de segundo nivel de las aplicaciones informáticas gestionadas en él Área Sanitario de Santiago de Compostela y Barbanza

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 644151.11 | No verificado | 1277655.12 |

Importes literales: {"feedTaxExclusiveAmount":"644151.11","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"1277655.12"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| rectificacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://www.contratosdegalicia.gal/licitacion?N=829642 |
| licitacion | 2026-11-23 | DOC_CN 2026-11-23 — DOUE | sin confirmar | https://www.contratosdegalicia.gal/licitacion?N=829642 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_4.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997799; actualizado 2026-11-24T09:11:22.633+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_4.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997799 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### A/SER-035830/2026 — pendiente

**Servicios de integración del PACS del Hospital General Universitario Gregorio Marañón con el VNA corporativo**

Órgano: Hospital General Universitario Gregorio Marañón. Identificador: no verificado. ID interno: recheck-ag-95.

Decisión: Falta contrastar el alcance y/o la publicación inicial y los importes con los documentos del perfil.

Anuncio oficial: https://contratos-publicos.comunidad.madrid/contrato-publico/servicios-integracion-pacs-hospital-general-universitario-gregorio-maranon-vna.

#### Qué piden

Servicios de integración del PACS del Hospital General Universitario Gregorio Marañón con el VNA corporativo

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 25145 | No verificado | 25145 |

Importes literales: {"feedTaxExclusiveAmount":"25145","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"25145"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — PCPCM – Perfil contratante | sin confirmar | https://contratos-publicos.comunidad.madrid/contrato-publico/servicios-integracion-pacs-hospital-general-universitario-gregorio-maranon-vna |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — Perfil del contratante | sin confirmar | https://contratos-publicos.comunidad.madrid/contrato-publico/servicios-integracion-pacs-hospital-general-universitario-gregorio-maranon-vna |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_4.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997803; actualizado 2026-11-24T08:25:57.314+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_4.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997803 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### 2026/69 — excluido

**El objeto de este acuerdo marco es establecer las características técnicas que deben regir la contratación del suministro de gases (puros, industriales, mezcla de gases) a presión, líquidos y sólidos criogénicos de alta pureza, incluidos los recipientes e instalaciones necesarios para el desarrollo de las actividades de investigación, análisis y docencia propias de la Universidad de Barcelona. En el suministro se incluye también la asistencia técnica correspondiente a la prestación del servicio y el mantenimiento periódico, preventivo y correctivo de las instalaciones, depósitos criogénicos y centrales de gases, así como la aportación de un sistema de telemedida y televigilancia (telemetría), sin ningún coste adicional en concepto de licencias o equivalentes. Los sistemas de control y seguridad por una empresa cualificada que garantice la calidad de los gases y líquidos y sólidos criogénicos, la seguridad y el correcto funcionamiento y control de las instalaciones, las centralitas y los elementos de seguridad asociados a estas instalaciones, de los diferentes centros y unidades de la Universidad de Barcelona, en las condiciones y con los criterios que se establecen en este pliego y en el pliego de prescripciones técnicas (PPT). El contrato de mantenimiento preventivo es obligatorio para cada una de las unidades e instalaciones que conforman el ámbito subjetivo del acuerdo marco y cada unidad lo firmará con uno de los proveedores homologados.**

Órgano: Universitat de Barcelona. Identificador: no verificado. ID interno: recheck-ag-96.

Decisión: La fecha DOC_CN inicial conservada es 2026-11-10; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/edcbd229-7bdf-4aa1-9ad3-79cf99a68bdc/300947514.

#### Qué piden

El objeto de este acuerdo marco es establecer las características técnicas que deben regir la contratación del suministro de gases (puros, industriales, mezcla de gases) a presión, líquidos y sólidos criogénicos de alta pureza, incluidos los recipientes e instalaciones necesarios para el desarrollo de las actividades de investigación, análisis y docencia propias de la Universidad de Barcelona. En el suministro se incluye también la asistencia técnica correspondiente a la prestación del servicio y el mantenimiento periódico, preventivo y correctivo de las instalaciones, depósitos criogénicos y centrales de gases, así como la aportación de un sistema de telemedida y televigilancia (telemetría), sin ningún coste adicional en concepto de licencias o equivalentes. Los sistemas de control y seguridad por una empresa cualificada que garantice la calidad de los gases y líquidos y sólidos criogénicos, la seguridad y el correcto funcionamiento y control de las instalaciones, las centralitas y los elementos de seguridad asociados a estas instalaciones, de los diferentes centros y unidades de la Universidad de Barcelona, en las condiciones y con los criterios que se establecen en este pliego y en el pliego de prescripciones técnicas (PPT). El contrato de mantenimiento preventivo es obligatorio para cada una de las unidades e instalaciones que conforman el ámbito subjetivo del acuerdo marco y cada unidad lo firmará con uno de los proveedores homologados.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 833153.26 | No verificado | 1832937.16 |

Importes literales: {"feedTaxExclusiveAmount":"833153.26","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"1832937.16"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-10 | DOC_CN 2026-11-10 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/edcbd229-7bdf-4aa1-9ad3-79cf99a68bdc/300947514 |
| rectificacion | 2026-11-24 | DOC_CN 2026-11-24 — DOUE | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/edcbd229-7bdf-4aa1-9ad3-79cf99a68bdc/300947514 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_4.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20881531; actualizado 2026-11-24T06:02:24.153+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_4.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20881531 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |
| discovery | Datos abiertos PSCP | 2026/69; filtro data_publicacio_anunci 24/11/2026 | https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json | verificado | Este campo puede reflejar una rectificación; se contrasta para las inclusiones. |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### ARC-2027-48 — excluido

**Contratación de los servicios de dinamización, mantenimiento informático y servicio de helpdesk de la Plataforma de Simbiosis Industrial de Cataluña.**

Órgano: Agència de Residus de Catalunya. Identificador: no verificado. ID interno: recheck-ag-97.

Decisión: El presupuesto total sin IVA publicado alcanza o supera 70.000 €; no cumple el umbral.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/ee9458f7-78e0-491f-ac53-42ec37f08a92/300946741.

#### Qué piden

Contratación de los servicios de dinamización, mantenimiento informático y servicio de helpdesk de la Plataforma de Simbiosis Industrial de Cataluña.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 125000 | No verificado | 500000 |

Importes literales: {"feedTaxExclusiveAmount":"125000","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"500000"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-24 | DOC_CN 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/ee9458f7-78e0-491f-ac53-42ec37f08a92/300946741 |
| licitacion | 2026-11-24 | DOC_CN 2026-11-24 — DOUE | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/ee9458f7-78e0-491f-ac53-42ec37f08a92/300946741 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261126_030048_4.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997806; actualizado 2026-11-24T06:01:45.850+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261126_030048_4.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997806 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |
| discovery | Datos abiertos PSCP | ARC-2027-48; filtro data_publicacio_anunci 24/11/2026 | https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json | verificado | Este campo puede reflejar una rectificación; se contrasta para las inclusiones. |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### SCC-24-2026 — excluido

**Servei de manteniment integral, suport tècnic i funcional, actualització, continuïtat operativa i gestió de les llicències de la plataforma BC Link® implantada a l’Hospital de Berga, inclosos els canals HL7, les configuracions, els components i les integracions existents amb els dispositius mèdics i amb el sistema d’informació clínica, així com una bossa hores per a les actuacions addicionals expressament autoritzades per SCC.**

Órgano: Salut Catalunya Central. Identificador: no verificado. ID interno: recheck-ag-98.

Decisión: La fecha DOC_CN inicial conservada es 2026-10-28; el anuncio del 24/11 corresponde a una publicación posterior.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/2cd5e800-c565-4836-96f8-de0c8daac6f2/300950965.

#### Qué piden

Servei de manteniment integral, suport tècnic i funcional, actualització, continuïtat operativa i gestió de les llicències de la plataforma BC Link® implantada a l’Hospital de Berga, inclosos els canals HL7, les configuracions, els components i les integracions existents amb els dispositius mèdics i amb el sistema d’informació clínica, així com una bossa hores per a les actuacions addicionals expressament autoritzades per SCC.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 19645.5 | No verificado | 29841.6 |

Importes literales: {"feedTaxExclusiveAmount":"19645.5","feedTotalAmount":"null","feedEstimatedOverallContractAmount":"29841.6"}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-10-28 | DOC_CN 2026-10-28 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/2cd5e800-c565-4836-96f8-de0c8daac6f2/300950965 |
| adjudicacion | 2026-11-24 | DOC_CAN_ADJ 2026-11-24 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/2cd5e800-c565-4836-96f8-de0c8daac6f2/300950965 |
| desconocido | 2026-11-25 | DOC_FORM 2026-11-25 — Perfil del contratante | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/2cd5e800-c565-4836-96f8-de0c8daac6f2/300950965 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| feed | Archivo mensual oficial PLACSP (agregadas) | PlataformasAgregadasSinMenores_20261127_030046_1.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20985079; actualizado 2026-11-25T16:05:31.991+01:00 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado | Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro. |
| budgetNet | CODICE BudgetAmount/TaxExclusiveAmount | PlataformasAgregadasSinMenores_20261127_030046_1.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20985079 | https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.

### CONTR/2026/0000000550 — excluido

**Servei d’analítica de rendiment de llocs web, aplicacions i botigues en línia dels negocis turístics d'FGC (ref. POS159/26)**

Órgano: Ferrocarrils de la Generalitat de Catalunya. Identificador: no verificado. ID interno: recheck-cat-99.

Decisión: La publicación del 24/11 es una rectificación. Publicación inicial oficial: 05/11/2026 14:26 (navegador Europe/Madrid).

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/8a694412-474c-415a-8f12-49c302358fb4/300948025.

#### Qué piden

Servei d’analítica de rendiment de llocs web, aplicacions i botigues en línia dels negocis turístics d'FGC (ref. POS159/26)

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 30000 | 36300 | 36000 |

Importes literales: {}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |
| licitacion | 2026-11-05 | 05/11/2026 14:26 | Europe/Madrid (visualización del navegador) | https://contractaciopublica.cat/ca/detall-publicacio/8a694412-474c-415a-8f12-49c302358fb4/300930361 |
| rectificacion | 2026-11-24 | Rectificación del 24/11/2026 | sin confirmar | https://contractaciopublica.cat/ca/detall-publicacio/8a694412-474c-415a-8f12-49c302358fb4/300948025 |

#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |
| POS159-26 Plec Administratiu.pdf | https://contractaciopublica.cat/portal-api/descarrega-document/302830019/2C4CDD8510C6450A483A3889AF66CDBC | Descargado; texto extraído. Revisión de páginas indicadas en evidencias. |
| POS159-26 Plec Tècnic.pdf | https://contractaciopublica.cat/portal-api/descarrega-document/302830020/A304CF25D586978706A1AA87E3E92514 | Descargado; texto extraído. Revisión de páginas indicadas en evidencias. |
| POS159-26 Annex 2 Plec tècnic.pdf | https://contractaciopublica.cat/portal-api/descarrega-document/302830015/9E232BB0B1A03B4E1A948E49993862AD | Descargado; texto extraído. Revisión de páginas indicadas en evidencias. |
| POS159-26 Esmena PCAP - signed.pdf | https://contractaciopublica.cat/portal-api/descarrega-document/302830021/7CD23C167B33486D474B60E4367117A9 | Descargado; texto extraído. Revisión de páginas indicadas en evidencias. |

#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| discovery | Datos abiertos PSCP | CONTR/2026/0000000550; filtro data_publicacio_anunci 24/11/2026 | https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json | verificado | Este campo puede reflejar una rectificación; se contrasta para las inclusiones. |
| initialDate | PSCP publicación inicial | Información complementaria; navegador fresco, evidence/recheck/fgc-initial-real-browser.json | https://contractaciopublica.cat/ca/detall-publicacio/8a694412-474c-415a-8f12-49c302358fb4/300930361 | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

Ver los campos no extraídos y el estado de cada documento.

### CTON2026000038 — excluido

**Contractació del servei per a la gestió del Pla de desenvolupament comunitari Implica’t per Sant Josep de Sant Vicenç dels Horts.**

Órgano: Ajuntament de Sant Vicenç dels Horts. Identificador: no verificado. ID interno: recheck-cat-100.

Decisión: PBL total sin IVA de 99574.52 €: supera el umbral de 70.000 €.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/a2b1cde9-7a35-47cd-bdfa-31987923cd4c/300948103.

#### Qué piden

Gestió del Pla de Desenvolupament Comunitari Implica’t per Sant Josep.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 99574.52 | 120485.17 | 199594.03 |

Importes literales: {}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |


#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| discovery | Datos abiertos PSCP | CTON2026000038; filtro data_publicacio_anunci 24/11/2026 | https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json | verificado | Este campo puede reflejar una rectificación; se contrasta para las inclusiones. |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- Comprobar versión inicial y pliegos.

### CO2026042SI — excluido

**CO2026042SI: Subministraments i serveis per al funcionament i manteniment d’un sistema integral de comptabilitat pública, de gestió de processos electorals i de gestió del patrimoni de l’Ajuntament de Sant Joan Despí**

Órgano: Ajuntament de Sant Joan Despí. Identificador: no verificado. ID interno: recheck-cat-101.

Decisión: PBL total sin IVA de 349526.71 €: supera el umbral de 70.000 €.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/b11dfcd5-c383-45a1-9799-070c109a9364/300948981.

#### Qué piden

Subministraments i serveis per al funcionament i manteniment d’un sistema integral de comptabilitat pública, de gestió de processos electorals i de gestió del patrimoni de l’Ajuntament de Sant Joan Despí

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 349526.71 | 422927.32 | 419432.05 |

Importes literales: {}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |


#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| discovery | Datos abiertos PSCP | CO2026042SI; filtro data_publicacio_anunci 24/11/2026 | https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json | verificado | Este campo puede reflejar una rectificación; se contrasta para las inclusiones. |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- Comprobar versión inicial y pliegos.

### SAB_2026000046 — excluido

**Servei de redacció d'un projecte bàsic i executiu, així com l'estudi de seguretat i salut de la remodelació de la piscina del Poliesportiu Ricart**

Órgano: Ajuntament de Sant Adrià de Besòs. Identificador: no verificado. ID interno: recheck-cat-102.

Decisión: PBL total sin IVA de 147136.59 €: supera el umbral de 70.000 €.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/51675cde-eaf5-4f76-b2ae-c1858ad57709/300948316.

#### Qué piden

L’objecte d’aquest contracte consisteix en la redacció d’un Projecte Bàsic i d’Execució i l’estudi de Seguretat i Salut de la remodelació de la piscina del Poliesportiu Ricart, que desenvolupi l’avantprojecte elaborat per la firma Soldevila Soldevila Soldevila Arquitectes (febrer de 2023), on queden definides les mancances que actualment presenta la instal·lació i la proposta arquitectònica per la seva esmena.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 147136.59 | 178035.27 | 147136.59 |

Importes literales: {}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |


#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| discovery | Datos abiertos PSCP | SAB_2026000046; filtro data_publicacio_anunci 24/11/2026 | https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json | verificado | Este campo puede reflejar una rectificación; se contrasta para las inclusiones. |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- Comprobar versión inicial y pliegos.

### 067-26 — excluido

**Servei d’allotjament al núvol del servidor SALTO**

Órgano: Reactivació Badalona, SA.. Identificador: no verificado. ID interno: recheck-cat-103.

Decisión: Alojamiento y administración del servidor SALTO, copias y monitorización; sin desarrollo exigido.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/79a43024-f3e6-4629-8257-c5cf7a019766/300948335.

#### Qué piden

Expedient 067-26 · Servei d’allotjament al núvol del servidor SALTO Relatiu a la contractació del servei d’allotjament al núvol del servidor SALTO de Reactivació Badalona, SA (REBASA), amb domicili al carrer Marcus Porcius, 1, polígon Les Guixeres, 08915 Badalona.

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 10500 | 12705 | 12600 |

Importes literales: {}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |


#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |
| 067-26_PCAP_Servei_allotjament_nuvol_servidor_SALTO.pdf | https://contractaciopublica.cat/portal-api/descarrega-document/302831259/D2AC354C8F68399DBDED87E7EE44A799 | Descargado; texto extraído. Revisión de páginas indicadas en evidencias. |
| 067-26_PPT_Servei_allotjament_nuvol_servidor.pdf | https://contractaciopublica.cat/portal-api/descarrega-document/302831260/6FBE8050C17C5B1ADFC2595EF01A9E9E | Descargado; texto extraído. Revisión de páginas indicadas en evidencias. |
| 067-26_Annex_A_Quadre_caracteristiques_servidor.pdf | https://contractaciopublica.cat/portal-api/descarrega-document/302831254/32CFAD3651E9040D17C5CD45A2A18187 | Descargado; texto extraído. Revisión de páginas indicadas en evidencias. |

#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| discovery | Datos abiertos PSCP | 067-26; filtro data_publicacio_anunci 24/11/2026 | https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json | verificado | Este campo puede reflejar una rectificación; se contrasta para las inclusiones. |
| scope | 067-26_PPT_Servei_allotjament_nuvol_servidor.pdf | PPT pp. 3–6 | https://contractaciopublica.cat/portal-api/descarrega-document/302831260/6FBE8050C17C5B1ADFC2595EF01A9E9E | verificado |  |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

Ver los campos no extraídos y el estado de cada documento.

### PARLC 2027-3 — excluido

**Equips informàtics i desplegament de noves eines**

Órgano: Parlament de Catalunya. Identificador: no verificado. ID interno: recheck-cat-104.

Decisión: PBL total sin IVA de 2123563.5 €: supera el umbral de 70.000 €.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/97c8a0e8-85ab-4b7a-88fe-902df2b3a0b9/300923447.

#### Qué piden

Subministrament d’equips informàtics per a la transformació digital dels llocs de treball i serveis de suport tècnic especialitzat per al desplegament de noves eines i la capacitació dels usuaris

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 2123563.5 | 2569511.84 | 2548276.2 |

Importes literales: {}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |


#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| discovery | Datos abiertos PSCP | PARLC 2027-3; filtro data_publicacio_anunci 24/11/2026 | https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json | verificado | Este campo puede reflejar una rectificación; se contrasta para las inclusiones. |
| discovery | Datos abiertos PSCP | PARLC 2027-3; filtro data_publicacio_anunci 24/11/2026 | https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json | verificado | Este campo puede reflejar una rectificación; se contrasta para las inclusiones. |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- Comprobar versión inicial y pliegos.

### EC25/000063-003 — excluido

**Sol·licitud d’oferta per la compra de 4 unitats de servidor DELL VSAN Ready Node R670.**

Órgano: Ens d'Abastament d'Aigua Ter-Llobregat (ATL). Identificador: no verificado. ID interno: recheck-cat-105.

Decisión: PBL total sin IVA de 436000 €: supera el umbral de 70.000 €.

Anuncio oficial: https://contractaciopublica.cat/ca/detall-publicacio/8599960c-17e4-4fc1-a620-c143a0af85c3/300948380.

#### Qué piden

Es requereix adquirir per a l’ampliació de l’actual infraestructura de virtualització d‘ATL 4 unitats del servidor model DELL VSAN Ready Node R670

#### Cuánto pagan

| PBL sin IVA (€) | PBL con IVA (€) | Valor estimado (€) |
| --- | --- | --- |
| 436000 | 527560 | 436000 |

Importes literales: {}.

Duración: No extraída

Prórrogas: No extraídas

Pago: No extraído

#### Baremo

No verificado / no extraído para este candidato descartado o pendiente.

Fórmula: No extraída

Variables: No extraídas

Límites: No se reconstruye una fórmula sin respaldo documental.

Anormalidad:

No verificada / no extraída.

#### Cierre

No verificado. Zona oficial: pendiente de confirmar. Plataforma: No verificada. 

#### Publicaciones

| Tipo | Fecha | Dato original | Zona | Enlace |
| --- | --- | --- | --- | --- |


#### Lotes

Sin lotes registrados. En candidatos pendientes no implica que no existan.

#### Documentos y versión

Información estructurada; pliegos pendientes salvo referencia expresa.

| Documento | Enlace | Estado |
| --- | --- | --- |


#### Evidencia por dato

| Dato | Documento | Página / cláusula | Enlace | Estado | Nota |
| --- | --- | --- | --- | --- | --- |
| discovery | Datos abiertos PSCP | EC25/000063-003; filtro data_publicacio_anunci 24/11/2026 | https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json | verificado | Este campo puede reflejar una rectificación; se contrasta para las inclusiones. |

#### Discrepancias

No registradas en la revisión realizada; no implica concordancia documental completa.

#### Pendiente / ausente / inaccesible

- Comprobar versión inicial y pliegos.

## Verificación de la fórmula de Mobility Lab

Escenario de prueba, sin ofertas reales: presupuesto 42.000 €, baja máxima admisible hipotética del 20 %.

| Oferta sin IVA | Baja | Puntos esperados | Puntos calculados |
| --- | --- | --- | --- |
| 42000 | 0 % | 0 | 0 |
| 37800 | 10 % | 25 | 25 |
| 33600 | 20 % | 50 | 50 |

BMáx = 0 se rechaza como indeterminado. Estos escenarios no son licitaciones ni ofertas reales.

## Evidencias y QA

Ver evidence/qa.md, evidence/test-results.txt, evidence/browser-results.json y capturas en evidence/screenshots/. Originales públicos descargados en evidence/raw/; extracción textual y páginas renderizadas en evidence/research/. Los documentos incluidos en el inventario pueden contrastarse con el hash SHA-256 en output/document-hashes.json. Los archivos originales pueden contener firmas públicas; no se trasladan datos de contacto o identificadores personales a las fichas.

## Ejemplos adicionales de cálculo

Solo comprobación matemática, sin ofertas reales. Reus, componente de 67 puntos, máximo 18.798,50 y mejor oferta hipotética 15.038,80: las ofertas 18.798,50 / 16.918,65 / 15.038,80 dan 0.00 / 33.50 / 67.00 puntos. Este ejemplo supone aplicación por componente; no resuelve la ambigüedad del PCAP sobre oferta total.

ICUB sénior: máximo 66,44 €/h y mejor oferta hipotética 53,15 €/h; ofertar 66,44 obtiene 0 y 53,15 obtiene 15 puntos. Denominador cero se rechaza como indeterminado en ambos expedientes.
