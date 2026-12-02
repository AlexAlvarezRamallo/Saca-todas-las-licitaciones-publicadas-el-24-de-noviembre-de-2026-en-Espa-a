import type{Dataset}from'./model.js';
export const review:Dataset={
  "targetDate": "2026-11-24",
  "checkedAt": "2026-12-02T10:52:01+01:00",
  "coverage": "incompleta",
  "methodology": [
    "Ámbito: anuncios iniciales de licitación publicados oficialmente el 24/11/2026 en España, relacionados con desarrollo web, desarrollo de software o IA. La formación o la compra de licencias/hardware sin desarrollo confirmado no bastan.",
    "Umbral estrictamente inferior a 70.000 € aplicado al presupuesto base de licitación total sin IVA, no al valor estimado ni al importe de adjudicación. Importes exactos en euros, con dos decimales como máximo; no se infiere IVA cuando falta.",
    "Se registran por separado PBL con IVA y valor estimado. Un lote inferior al umbral con PBL total >=70.000 € queda como caso de alcance para revisión; no se incluye automáticamente.",
    "Fecha decisoria: publicación del anuncio inicial, no actualización del feed, firma de memoria, comienzo de ejecución, cierre, adjudicación o formalización. Se conservan publicaciones y horas originales; zona oficial no confirmada queda pendiente.",
    "Fuentes oficiales como evidencia. Resultados de buscadores y agregadores solo para descubrimiento. Pistas no verificadas permanecen pendientes y sin importes oficiales atribuidos.",
    "Mobility Lab: anuncio, PCAP, cuadro, PPT y anexos examinados. La prórroga eleva el VEC documental a 84.000 €, sin alterar el PBL inicial de 42.000 €. Discrepancias y ambigüedades se muestran sin inventar aclaraciones.",
    "Las páginas citadas de PDF son ordinales del archivo salvo mención de página impresa. PDF con texto extraíble en documentos revisados; no se detectó necesidad de OCR. Prueba simulada de escaneado solo verifica su derivación a revisión manual.",
    "Fecha de trabajo 02/12/2026, Europe/Madrid. Instantes de descarga reales en evidence/*.json; checkedAt es fecha de corte de esta entrega, no hora exacta de cada consulta. No se publica ni se presenta oferta.",
    "Revisión ampliada: procesado íntegro del ZIP oficial de noviembre de plataformas agregadas sin menores: 52 ficheros ATOM, 24.245 entradas/versiones; 102 candidatos distintos por CPV 48/72 o texto amplio con alguna publicación el 24/11. Son registros/versiones, no 24.245 licitaciones nuevas del día. Se registra cada candidato y se deduplica con los perfiles ya identificados.",
    "Datos abiertos PSCP: consulta completa del campo data_publicacio_anunci del día objetivo, 257 filas recuperadas de 257 (incluye lotes). Cribado CPV y texto: 20 filas / 19 expedientes. Se revisó el histórico inicial para evitar contar rectificaciones. Este conjunto puede no conservar todas las versiones históricas; no sustituye un histórico íntegro.",
    "Fuente oficial Euskadi de procedimientos recientes: 524 registros, 36 fechados el 24/11; es una ventana limitada, no un archivo exhaustivo.",
    "El alcance incluye consultoría técnica directamente relacionada con el desarrollo web, identificada expresamente como tal (ICUB). Las compras de licencias estándar requieren desarrollo confirmado en el PPT; no basta con que sean software.",
    "Instantes UTC con Z en JSON PSCP se conservan; se calcula Europe/Madrid (CET, UTC+1 en estas fechas) y se contrasta la visualización del navegador. Las zonas sin respaldo siguen pendientes."
  ],
  "sources": [
    {
      "id": "placsp",
      "name": "PLACSP: perfiles alojados",
      "territory": "Estatal y entidades alojadas",
      "url": "https://contrataciondelestado.es/wps/portal/plataforma",
      "status": "limitada",
      "access": "Portada y datos abiertos consultados. Feed en dominio contrataciondelestado.es: timeout. Dominio alternativo oficial .gob.es: raíz recibida (183 entradas); página next: timeout. Los dos enlaces individuales revisados devolvieron Request Rejected pese a HTTP 200. Reintentos: next con 45 s e intento de ZIP mensual con 60 s agotados.",
      "aggregation": "Perfiles alojados y agregados son conjuntos distintos según la página oficial de datos abiertos.",
      "limitations": "Solo raíz del feed (cabecera 30/11/2026), sin completar paginación hasta el día objetivo. Dos descartes adicionales por fecha. Sin cobertura nacional acreditada."
    },
    {
      "id": "agregadas",
      "name": "PLACSP: plataformas agregadas",
      "territory": "Interconexión autonómica",
      "url": "https://contrataciondelestado.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores.atom",
      "status": "limitada",
      "access": "Dominio original: timeout. Raíz en contrataciondelsectorpublico.gob.es recibida (161 entradas, cabecera 02/12/2026); siguiente página: timeout. Revisión ampliada: páginas incrementales 2–8 accesibles; se pasa al ZIP mensual completo, documentado como canal separado.",
      "aggregation": "Raíz agregada recibida con identificador de agente Gobierno de Navarra. No se verificó lista completa de plataformas en páginas históricas; el conjunto excluye menores.",
      "limitations": "Feed incremental sin agotar; ZIP mensual procesado íntegramente como fuente separada, sin equivaler a censo nacional."
    },
    {
      "id": "euskadi",
      "name": "Contratación Pública en Euskadi",
      "territory": "País Vasco",
      "url": "https://www.contratacion.euskadi.eus/",
      "status": "limitada",
      "access": "Búsquedas indexadas, perfiles, fichas PDF y pliegos descargados.",
      "aggregation": "Hay canal agregado estatal; correspondencia de los anuncios revisados con PLACSP no contrastada.",
      "limitations": "Revisión documental de candidatos completada; búsqueda territorial y paginación incompletas."
    },
    {
      "id": "catalunya",
      "name": "Plataforma de Serveis de Contractació Pública",
      "territory": "Cataluña",
      "url": "https://contractaciopublica.cat/",
      "status": "limitada",
      "access": "Índice web y Playwright con JavaScript; fases iniciales contrastadas en tres candidatos.",
      "aggregation": "Interconexión prevista en marco general; transmisión efectiva del día no comprobada.",
      "limitations": "No se completó el buscador territorial. Índice y navegador difieren una hora; zona oficial pendiente."
    },
    {
      "id": "andalucia",
      "name": "Junta de Andalucía: perfiles y licitaciones",
      "territory": "Andalucía",
      "url": "https://www.juntadeandalucia.es/temas/contratacion-publica/perfiles-licitaciones.html",
      "status": "limitada",
      "access": "Frontend público accesible. Buscador repetido incluyendo menores: RTVA localizado; perfil y anuncio confirman 25/11/2026. Consulta puntual, no cobertura territorial completa.",
      "aggregation": "No verificada para el día solicitado.",
      "limitations": "No se completó la búsqueda paginada ni se verificó la publicación de RTVA."
    },
    {
      "id": "ugr",
      "name": "Universidad de Granada: contratación electrónica",
      "territory": "Universidad de Granada (no toda Andalucía)",
      "url": "https://econtra.ugr.es/licitacion/",
      "status": "limitada",
      "access": "Dos fichas oficiales verificadas para descarte.",
      "aggregation": "Ficha UGR/2026/0114 muestra enlace a PLACSP; no se verificó sincronización.",
      "limitations": "Solo candidatos localizados; no inventario completo del día."
    },
    {
      "id": "galicia",
      "name": "Contratos Públicos de Galicia",
      "territory": "Galicia",
      "url": "https://contratosdegalicia.gal/",
      "status": "limitada",
      "access": "Portada y buscador identificados; consultas indexadas.",
      "aggregation": "La portada oficial confirma interconexión con PLACSP.",
      "limitations": "No se ejecutó el formulario paginado por fecha; cero candidatos indexados no equivale a cero licitaciones."
    },
    {
      "id": "madrid",
      "name": "Portal de Contratación Pública de Madrid",
      "territory": "Comunidad de Madrid",
      "url": "https://contratos-publicos.comunidad.madrid/",
      "status": "limitada",
      "access": "Portada y consulta indexada.",
      "aggregation": "No comprobada para el día solicitado.",
      "limitations": "El formulario requiere JavaScript; búsqueda del día incompleta."
    },
    {
      "id": "navarra",
      "name": "Portal de Contratación de Navarra",
      "territory": "Navarra",
      "url": "https://hacienda.navarra.es/sicpportal/",
      "status": "limitada",
      "access": "Acceso devolvió cero líneas legibles; búsqueda indexada sin candidato confirmado.",
      "aggregation": "No comprobada.",
      "limitations": "No se acreditó búsqueda ni paginación."
    },
    {
      "id": "resto",
      "name": "Resto de comunidades y ciudades autónomas",
      "territory": "Aragón, Asturias, Illes Balears, Canarias, Cantabria, Castilla-La Mancha, Castilla y León, Comunitat Valenciana, Extremadura, La Rioja, Murcia, Ceuta y Melilla",
      "url": "https://www.hacienda.gob.es/es-es/areas%20tematicas/contratacion/junta%20consultiva%20de%20contratacion%20administrativa/paginas/conveniosccaa.aspx",
      "status": "no consultada",
      "access": "Marco oficial y convenios identificados; no consulta independiente de cada portal.",
      "aggregation": "Hacienda describe publicación directa o agregación; no prueba de entrega efectiva de cada plataforma para 24/11/2026.",
      "limitations": "Pendiente identificar y revisar cada fuente autonómica y local relevante. No se presupone cobertura por obligación normativa."
    },
    {
      "id": "placsp-agregadas-mensual",
      "name": "PLACSP: ZIP mensual plataformas agregadas sin menores",
      "territory": "Plataformas agregadas; alcance efectivo del archivo",
      "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
      "status": "completa",
      "access": "ZIP descargado, 52/52 ATOM procesados; 24.245 entradas/versiones. evidence/recheck/monthly/agregadas-coverage.json.",
      "aggregation": "Se acredita contenido recibido en este archivo, no totalidad de obligaciones de remisión.",
      "limitations": "Completa solo la lectura del archivo de noviembre, no el censo nacional ni el histórico de cada perfil."
    },
    {
      "id": "cat-open-day",
      "name": "Datos abiertos PSCP — consulta del día",
      "territory": "Cataluña / conjunto y campo consultados",
      "url": "https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json",
      "status": "completa",
      "access": "257/257 filas; paginación agotada. 20 filas candidatas, 19 expedientes.",
      "aggregation": "Contrastado con XML agregado y documentos originales para los nuevos incluidos.",
      "limitations": "Datos actualizables; fecha de anuncio puede ser rectificación. No es histórico íntegro de versiones."
    },
    {
      "id": "eu-open-recent",
      "name": "Euskadi: datos abiertos de contrataciones recientes",
      "territory": "País Vasco / ventana reciente",
      "url": "https://opendata.euskadi.eus/contenidos/ds_contrataciones/ultimas_contrataciones_admin/opendata/contratos.json",
      "status": "limitada",
      "access": "524 registros leídos; 36 del 24/11. Mobility y Parlamento contrastados; nuevo caso de 190.000 € descartado.",
      "aggregation": "Coincidencias cruzadas con ZIP agregado.",
      "limitations": "Ventana reciente; no cubre todos los estados ni histórico completo."
    }
  ],
  "searches": [
    {
      "id": "Q01",
      "source": "placsp",
      "query": "site:contrataciondelestado.es \"24/11/2026\" software",
      "pass": 1,
      "date": "2026-12-02",
      "pages": [
        1
      ],
      "paginationComplete": false,
      "candidateIds": [],
      "errors": [],
      "channel": "buscador web sobre dominio oficial"
    },
    {
      "id": "Q02",
      "source": "placsp",
      "query": "\"24/11/2026\" licitación desarrollo software web inteligencia artificial",
      "pass": 1,
      "date": "2026-12-02",
      "pages": [
        1
      ],
      "paginationComplete": false,
      "candidateIds": [
        "ugr-114"
      ],
      "errors": [],
      "channel": "descubrimiento web general"
    },
    {
      "id": "Q03",
      "source": "placsp",
      "query": "\"24 de noviembre de 2026\" licitación software",
      "pass": 1,
      "date": "2026-12-02",
      "pages": [
        1
      ],
      "paginationComplete": false,
      "candidateIds": [],
      "errors": [],
      "channel": "descubrimiento web general"
    },
    {
      "id": "Q04",
      "source": "catalunya",
      "query": "site:contractaciopublica.cat \"24/11/2026\" (\"desenvolupament\" OR \"web\")",
      "pass": 1,
      "date": "2026-12-02",
      "pages": [
        1
      ],
      "paginationComplete": false,
      "candidateIds": [
        "blanes",
        "csuc-e2688",
        "vall-hebron"
      ],
      "errors": [],
      "channel": "buscador web sobre dominio oficial"
    },
    {
      "id": "Q05",
      "source": "euskadi",
      "query": "site:contratacion.euskadi.eus \"24/11/2026\" software",
      "pass": 1,
      "date": "2026-12-02",
      "pages": [
        1
      ],
      "paginationComplete": false,
      "candidateIds": [
        "ejie-154"
      ],
      "errors": [],
      "channel": "buscador web sobre dominio oficial"
    },
    {
      "id": "Q06",
      "source": "galicia",
      "query": "site:contratosdegalicia.gal \"24-11-2026\"",
      "pass": 1,
      "date": "2026-12-02",
      "pages": [
        1
      ],
      "paginationComplete": false,
      "candidateIds": [],
      "errors": [],
      "channel": "buscador web sobre dominio oficial"
    },
    {
      "id": "Q07",
      "source": "placsp",
      "query": "site:contrataciondelestado.es \"24/11/2026\" \"722\"",
      "pass": 1,
      "date": "2026-12-02",
      "pages": [
        1
      ],
      "paginationComplete": false,
      "candidateIds": [],
      "errors": [],
      "channel": "buscador web sobre dominio oficial"
    },
    {
      "id": "Q08",
      "source": "galicia",
      "query": "site:contratosdegalicia.gal \"24/11/2026\" software",
      "pass": 1,
      "date": "2026-12-02",
      "pages": [
        1
      ],
      "paginationComplete": false,
      "candidateIds": [],
      "errors": [],
      "channel": "buscador web sobre dominio oficial"
    },
    {
      "id": "Q09",
      "source": "andalucia",
      "query": "site:juntadeandalucia.es \"24/11/2026\" \"software\"",
      "pass": 1,
      "date": "2026-12-02",
      "pages": [
        1
      ],
      "paginationComplete": false,
      "candidateIds": [],
      "errors": [],
      "channel": "buscador web sobre dominio oficial"
    },
    {
      "id": "Q10",
      "source": "euskadi",
      "query": "site:contratacion.euskadi.eus \"24/11/2026\" \"desarrollo\"",
      "pass": 1,
      "date": "2026-12-02",
      "pages": [
        1
      ],
      "paginationComplete": false,
      "candidateIds": [],
      "errors": [],
      "channel": "buscador web sobre dominio oficial"
    },
    {
      "id": "Q11",
      "source": "placsp",
      "query": "\"24/11/2026\" \"desarrollo\" \"licitación\" \"60.000\"",
      "pass": 1,
      "date": "2026-12-02",
      "pages": [
        1
      ],
      "paginationComplete": false,
      "candidateIds": [],
      "errors": [],
      "channel": "descubrimiento web general"
    },
    {
      "id": "Q12",
      "source": "placsp",
      "query": "\"24/11/2026\" \"web\" \"licitación\" \"presupuesto\"",
      "pass": 1,
      "date": "2026-12-02",
      "pages": [
        1
      ],
      "paginationComplete": false,
      "candidateIds": [
        "pv-962"
      ],
      "errors": [],
      "channel": "descubrimiento web general"
    },
    {
      "id": "Q13",
      "source": "placsp",
      "query": "\"24/11/2026\" \"inteligencia artificial\" \"licitación\" España",
      "pass": 1,
      "date": "2026-12-02",
      "pages": [
        1
      ],
      "paginationComplete": false,
      "candidateIds": [
        "ugr-114"
      ],
      "errors": [],
      "channel": "descubrimiento web general"
    },
    {
      "id": "Q14",
      "source": "galicia",
      "query": "site:contratosdegalicia.gal \"24/11/2026\" \"desenvolvemento\"",
      "pass": 1,
      "date": "2026-12-02",
      "pages": [
        1
      ],
      "paginationComplete": false,
      "candidateIds": [],
      "errors": [],
      "channel": "buscador web sobre dominio oficial"
    },
    {
      "id": "Q15",
      "source": "placsp",
      "query": "\"24/11/2026\" \"desarrollo web\" licitación",
      "pass": 2,
      "date": "2026-12-02",
      "pages": [
        1
      ],
      "paginationComplete": false,
      "candidateIds": [
        "gesplan-lead"
      ],
      "errors": [],
      "channel": "descubrimiento web general"
    },
    {
      "id": "Q16",
      "source": "galicia",
      "query": "site:contratosdegalicia.gal \"24/11/2026\" (\"software\" OR \"web\" OR \"intelixencia\")",
      "pass": 2,
      "date": "2026-12-02",
      "pages": [
        1
      ],
      "paginationComplete": false,
      "candidateIds": [],
      "errors": [],
      "channel": "buscador web sobre dominio oficial"
    },
    {
      "id": "Q17",
      "source": "madrid",
      "query": "site:contratos-publicos.comunidad.madrid \"24/11/2026\" (\"desarrollo\" OR \"software\")",
      "pass": 2,
      "date": "2026-12-02",
      "pages": [
        1
      ],
      "paginationComplete": false,
      "candidateIds": [],
      "errors": [],
      "channel": "buscador web sobre dominio oficial"
    },
    {
      "id": "Q18",
      "source": "navarra",
      "query": "site:contrataciones.navarra.es \"24/11/2026\" (\"web\" OR \"software\" OR \"inteligencia\")",
      "pass": 2,
      "date": "2026-12-02",
      "pages": [
        1
      ],
      "paginationComplete": false,
      "candidateIds": [],
      "errors": [],
      "channel": "buscador web sobre dominio oficial"
    },
    {
      "id": "Q19",
      "source": "andalucia",
      "query": "site:juntadeandalucia.es \"24/11/2026\" (\"desarrollo de software\" OR \"desarrollo web\" OR \"inteligencia artificial\") licitación",
      "pass": 2,
      "date": "2026-12-02",
      "pages": [
        1
      ],
      "paginationComplete": false,
      "candidateIds": [
        "rtva-404035"
      ],
      "errors": [],
      "channel": "buscador web sobre dominio oficial"
    },
    {
      "id": "Q20",
      "source": "catalunya",
      "query": "site:contractaciopublica.cat \"24/11/2026\" \"desenvolupament\" \"Pressupost base\"",
      "pass": 2,
      "date": "2026-12-02",
      "pages": [
        1
      ],
      "paginationComplete": false,
      "candidateIds": [],
      "errors": [],
      "channel": "buscador web sobre dominio oficial"
    },
    {
      "id": "Q21",
      "source": "catalunya",
      "query": "site:contractaciopublica.cat \"24/11/2026\" \"desenvolupament\" \"licitació\" \"sense IVA\"",
      "pass": 2,
      "date": "2026-12-02",
      "pages": [
        1
      ],
      "paginationComplete": false,
      "candidateIds": [],
      "errors": [],
      "channel": "buscador web sobre dominio oficial"
    },
    {
      "id": "Q22",
      "source": "euskadi",
      "query": "site:contratacion.euskadi.eus \"24/11/2026\" (\"programación\" OR \"adimen\" OR \"web\")",
      "pass": 2,
      "date": "2026-12-02",
      "pages": [
        1
      ],
      "paginationComplete": false,
      "candidateIds": [],
      "errors": [],
      "channel": "buscador web sobre dominio oficial"
    },
    {
      "id": "Q23",
      "source": "galicia",
      "query": "site:contratosdegalicia.gal \"24-11-2026\" (\"web\" OR \"software\")",
      "pass": 2,
      "date": "2026-12-02",
      "pages": [
        1
      ],
      "paginationComplete": false,
      "candidateIds": [],
      "errors": [],
      "channel": "buscador web sobre dominio oficial"
    },
    {
      "id": "Q24",
      "source": "placsp",
      "query": "\"24/11/2026\" \"aplicación\" \"licitación\" \"presupuesto\" España",
      "pass": 2,
      "date": "2026-12-02",
      "pages": [
        1
      ],
      "paginationComplete": false,
      "candidateIds": [
        "burgos-lead",
        "calvia-lead"
      ],
      "errors": [],
      "channel": "descubrimiento web general"
    },
    {
      "id": "Q25",
      "source": "catalunya",
      "query": "site:contractaciopublica.cat \"24/11/2026\" \"intel·ligència artificial\" \"licitació\"",
      "pass": 2,
      "date": "2026-12-02",
      "pages": [
        1
      ],
      "paginationComplete": false,
      "candidateIds": [],
      "errors": [],
      "channel": "buscador web sobre dominio oficial"
    },
    {
      "id": "Q26",
      "source": "placsp",
      "query": "site:contrataciondelestado.es \"24-11-2026\" \"web\"",
      "pass": 2,
      "date": "2026-12-02",
      "pages": [
        1
      ],
      "paginationComplete": false,
      "candidateIds": [],
      "errors": [],
      "channel": "buscador web sobre dominio oficial"
    },
    {
      "id": "Q27",
      "source": "placsp",
      "query": "\"24/11/2026\" licitación (\"72262000\" OR \"72230000\" OR \"72413000\")",
      "pass": 2,
      "date": "2026-12-02",
      "pages": [
        1
      ],
      "paginationComplete": false,
      "candidateIds": [
        "ugr-106",
        "mobility-2026-02"
      ],
      "errors": [],
      "channel": "descubrimiento web general"
    },
    {
      "id": "Q28",
      "source": "euskadi",
      "query": "site:contratacion.euskadi.eus \"Mobility Lab\" \"24/11/2026\"",
      "pass": 2,
      "date": "2026-12-02",
      "pages": [
        1
      ],
      "paginationComplete": false,
      "candidateIds": [
        "mobility-2026-02"
      ],
      "errors": [],
      "channel": "buscador web sobre dominio oficial"
    },
    {
      "id": "Q29",
      "source": "placsp",
      "query": "https://contrataciondelestado.es/sindicacion/sindicacion_643/licitacionesPerfilesContratanteCompleto3.atom",
      "pass": 2,
      "date": "2026-12-02",
      "pages": [],
      "paginationComplete": false,
      "candidateIds": [],
      "errors": [
        "Timeout tras 15 segundos; no se recibió página."
      ],
      "channel": "feed oficial"
    },
    {
      "id": "Q30",
      "source": "agregadas",
      "query": "https://contrataciondelestado.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores.atom",
      "pass": 2,
      "date": "2026-12-02",
      "pages": [],
      "paginationComplete": false,
      "candidateIds": [],
      "errors": [
        "Timeout tras 15 segundos; no se recibió página."
      ],
      "channel": "feed oficial"
    },
    {
      "id": "Q31",
      "source": "placsp",
      "query": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_643/licitacionesPerfilesContratanteCompleto3.atom",
      "pass": 2,
      "date": "2026-12-02",
      "pages": [
        1
      ],
      "paginationComplete": false,
      "candidateIds": [
        "selae-336",
        "selae-301"
      ],
      "errors": [
        "Raíz recibida: 183 entradas; next agotó 15 s. Cabecera actualizada 30/11/2026. No se alcanzó la ventana del 24/11."
      ],
      "channel": "feed oficial"
    },
    {
      "id": "Q32",
      "source": "agregadas",
      "query": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores.atom",
      "pass": 2,
      "date": "2026-12-02",
      "pages": [
        1
      ],
      "paginationComplete": false,
      "candidateIds": [],
      "errors": [
        "Raíz recibida: 161 entradas; next agotó 15 s. No se alcanzó la ventana del 24/11."
      ],
      "channel": "feed oficial"
    },
    {
      "id": "recheck-rtva",
      "source": "andalucia",
      "query": "numeroExpediente 404035; todos los procedimientos, incluidos menores",
      "pass": 2,
      "date": "2026-12-02",
      "pages": [
        1
      ],
      "paginationComplete": true,
      "candidateIds": [
        "rtva-404035"
      ],
      "errors": [],
      "channel": "Buscador oficial: 1 resultado; perfil de expediente contrastado. Completa solo esta consulta puntual."
    },
    {
      "id": "recheck-archive",
      "source": "placsp-agregadas-mensual",
      "query": "Todos los 52 ATOM del ZIP; publicación 24/11 y CPV 48/72 o software/programari/programación/desarrollo/desenvolup/web/portal/aplicación/IA/digital/informática.",
      "pass": 2,
      "date": "2026-12-02",
      "pages": [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        12,
        13,
        14,
        15,
        16,
        17,
        18,
        19,
        20,
        21,
        22,
        23,
        24,
        25,
        26,
        27,
        28,
        29,
        30,
        31,
        32,
        33,
        34,
        35,
        36,
        37,
        38,
        39,
        40,
        41,
        42,
        43,
        44,
        45,
        46,
        47,
        48,
        49,
        50,
        51,
        52
      ],
      "paginationComplete": true,
      "candidateIds": [
        "recheck-ag-1",
        "recheck-ag-2",
        "recheck-ag-3",
        "recheck-ag-4",
        "recheck-ag-5",
        "recheck-ag-6",
        "recheck-ag-7",
        "recheck-ag-8",
        "recheck-ag-9",
        "recheck-ag-10",
        "recheck-ag-11",
        "vall-hebron",
        "recheck-ag-12",
        "recheck-ag-13",
        "recheck-ag-14",
        "recheck-ag-15",
        "recheck-ag-16",
        "recheck-ag-17",
        "recheck-ag-18",
        "recheck-ag-19",
        "recheck-ag-20",
        "recheck-ag-21",
        "recheck-ag-22",
        "recheck-ag-23",
        "recheck-ag-24",
        "recheck-ag-25",
        "recheck-ag-26",
        "ejie-154",
        "pv-962",
        "recheck-ag-27",
        "recheck-ag-28",
        "recheck-ag-29",
        "recheck-ag-30",
        "recheck-ag-31",
        "recheck-ag-32",
        "recheck-ag-33",
        "recheck-ag-34",
        "recheck-ag-35",
        "recheck-ag-36",
        "recheck-ag-37",
        "recheck-ag-38",
        "recheck-ag-39",
        "recheck-ag-40",
        "recheck-ag-41",
        "recheck-ag-42",
        "recheck-ag-43",
        "recheck-ag-44",
        "recheck-ag-45",
        "recheck-ag-46",
        "recheck-ag-47",
        "recheck-ag-48",
        "mobility-2026-02",
        "recheck-ag-49",
        "recheck-ag-50",
        "recheck-ag-51",
        "recheck-ag-52",
        "recheck-ag-53",
        "recheck-ag-54",
        "recheck-ag-55",
        "recheck-ag-56",
        "recheck-ag-57",
        "recheck-ag-58",
        "recheck-ag-59",
        "recheck-ag-60",
        "recheck-ag-61",
        "recheck-ag-62",
        "recheck-ag-63",
        "recheck-ag-64",
        "recheck-ag-65",
        "recheck-ag-66",
        "recheck-ag-67",
        "recheck-ag-68",
        "recheck-ag-69",
        "recheck-ag-70",
        "recheck-ag-71",
        "recheck-ag-72",
        "recheck-ag-73",
        "recheck-ag-74",
        "recheck-ag-75",
        "recheck-ag-76",
        "recheck-ag-77",
        "recheck-ag-78",
        "recheck-ag-79",
        "recheck-ag-80",
        "recheck-ag-81",
        "recheck-ag-82",
        "recheck-ag-83",
        "recheck-ag-84",
        "recheck-ag-85",
        "recheck-ag-86",
        "recheck-ag-87",
        "recheck-ag-88",
        "recheck-ag-89",
        "recheck-ag-90",
        "recheck-ag-91",
        "recheck-ag-92",
        "recheck-ag-93",
        "recheck-ag-94",
        "recheck-ag-95",
        "recheck-ag-96",
        "recheck-ag-97",
        "recheck-ag-98"
      ],
      "errors": [],
      "channel": "ZIP oficial; 24.245 entradas/versiones procesadas"
    },
    {
      "id": "recheck-cat",
      "source": "cat-open-day",
      "query": "data_publicacio_anunci >= 2026-11-24T00:00:00 AND < 2026-11-25T00:00:00; sin restricción CPV inicial; cribado posterior amplio.",
      "pass": 2,
      "date": "2026-12-02",
      "pages": [
        1
      ],
      "paginationComplete": true,
      "candidateIds": [
        "recheck-ag-43",
        "recheck-ag-60",
        "recheck-ag-64",
        "recheck-ag-44",
        "recheck-ag-38",
        "recheck-ag-46",
        "recheck-cat-99",
        "recheck-ag-63",
        "recheck-ag-97",
        "recheck-cat-100",
        "recheck-ag-45",
        "recheck-cat-101",
        "recheck-ag-42",
        "recheck-ag-39",
        "recheck-cat-102",
        "recheck-cat-103",
        "recheck-cat-104",
        "recheck-cat-105",
        "recheck-ag-96"
      ],
      "errors": [],
      "channel": "Socrata oficial: count 257, limit 500, offset 0, recibidas 257"
    },
    {
      "id": "recheck-eu",
      "source": "eu-open-recent",
      "query": "JSON completo reciente; fecha 24/11 y objetos web/software/IA.",
      "pass": 2,
      "date": "2026-12-02",
      "pages": [
        1
      ],
      "paginationComplete": false,
      "candidateIds": [
        "mobility-2026-02",
        "pv-962",
        "recheck-ag-92"
      ],
      "errors": [
        "Fuente limitada a ventana reciente"
      ],
      "channel": "JSON oficial 524 registros / 36 del día"
    }
  ],
  "candidates": [
    {
      "authorityId": "G09637703",
      "status": "incluido",
      "source": "euskadi",
      "officialUrl": "https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso744343/es_doc/index.html",
      "initialDate": "2026-11-24",
      "budgetNet": 42000,
      "budgetGross": 50820,
      "estimatedValue": 84000,
      "originalAmounts": {
        "budgetNet": "42.000,00 euros",
        "budgetGross": "50.820 euros",
        "estimatedValueCuadro": "84.000,00 euros",
        "estimatedValueAnuncio": "42.000"
      },
      "scope": "si",
      "summary": "Servicio de comunicación y gestión digital que incluye diseñar nuevas páginas y secciones y desarrollar funcionalidades web. Exige mantenimiento del CMS, SEO, accesibilidad, analítica, seguridad e integraciones; también definición funcional y coordinación de implantación de un CRM. Entregables: planificación editorial, informes mensuales con KPIs, memoria anual, documentación de cambios y repositorio de materiales. El desarrollo web forma parte de un servicio más amplio de comunicación.",
      "duration": "12 meses desde el día siguiente a la formalización.",
      "extensions": "Una prórroga de un año; 42.000,00 € adicionales sin IVA.",
      "payment": "Transferencia bancaria. Facturación mensual: (importe de adjudicación + IVA) / 12; vencimiento máximo de 30 días naturales (PPT §8). Cuadro U: abonos a mes vencido el día 25 o siguiente hábil, previa conformidad y acreditación mensual de salarios/cotizaciones. Ambas previsiones se conservan; no se ha verificado su conciliación.",
      "deadline": {
        "original": "09/12/2026 23:59",
        "local": "2026-12-09T23:59",
        "timezone": null,
        "platform": "Licitación electrónica del Gobierno Vasco (KPE)",
        "url": "https://www.contratacion.euskadi.eus/KPELicitacion"
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-24",
          "original": "24/11/2026 12:28",
          "url": "https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso744343/es_doc/index.html",
          "timezone": null
        }
      ],
      "lots": [],
      "criteria": [
        {
          "name": "Oferta económica",
          "points": 50,
          "type": "automatico",
          "calculation": "P = 50 · (B₀ / BMáx). B₀: baja porcentual de la oferta; BMáx: mayor baja de las ofertas no excluidas por anormalidad.",
          "evidence": "Cuadro M, p. 6"
        },
        {
          "name": "Experiencia acreditada del licitador",
          "points": 15,
          "type": "automatico",
          "calculation": "Hasta 5 puntos por proyectos vinculados a espacios de experimentación; hasta 5 a espacios de datos; hasta 5 a movilidad y logística. Certificados de buena ejecución con objeto, importe, fecha y satisfacción. No consta escala por número de certificados.",
          "evidence": "Cuadro M, pp. 6–7"
        },
        {
          "name": "Metodología y planes de organización",
          "points": 30,
          "type": "juicio",
          "calculation": "Metodología/organización/planificación: 7; estrategia y dinamización: 8; capacidad operativa y contenidos: 6; entorno web y CRM: 6; seguimiento e informes: 3.",
          "evidence": "Cuadro M, pp. 7–8"
        },
        {
          "name": "Mejoras sin coste",
          "points": 5,
          "type": "juicio",
          "calculation": "Captación/dinamización adicional: hasta 1,5; oportunidades en eventos/proyectos europeos: hasta 2,5; formación, mentoring o acompañamiento: hasta 1.",
          "evidence": "Cuadro M, p. 8"
        }
      ],
      "priceFormula": "P = 50 · B₀ / BMáx",
      "variables": "P: puntos de la empresa candidata. B₀: baja de su oferta, en %. BMáx: baja máxima, en %, entre las candidatas no excluidas por ser declaradas anormalmente bajas o desproporcionadas. Para los ejemplos: B₀ = 100 · (42.000 − oferta sin IVA) / 42.000.",
      "formulaCaveat": "El pliego no resuelve BMáx = 0 (todas las ofertas sin baja): la división queda indefinida. Tampoco establece escala intermedia para los 15 puntos de experiencia. Solicitar aclaración al órgano; no se inventa una regla.",
      "abnormality": [
        "Un licitador: oferta inferior al PBL sin IVA en más de 25 puntos porcentuales (para 42.000 €, menos de 31.500 €).",
        "Dos: oferta inferior a la otra en más de 20 puntos porcentuales.",
        "Tres: ofertas inferiores en más de 10 puntos porcentuales a la media; excluir del cómputo la oferta más alta si supera la media en más de 10 puntos. El texto añade: «se considerará anormal, la baja superior a las 25 unidades porcentuales». Se conserva esta redacción; no se aclara expresamente su base en esa frase.",
        "Cuatro o más: ofertas inferiores a la media en más de 10 puntos porcentuales. Recalcular la media sin las superiores a la media en más de 10 puntos; si quedan menos de tres, utilizar las tres ofertas de menor cuantía.",
        "Presunción inicial, no exclusión automática: cinco días hábiles desde la comunicación para justificar la oferta. Cuadro N, pp. 8–9; PCAP §7.4 remite al cuadro."
      ],
      "documents": [
        {
          "name": "Anuncio / perfil oficial",
          "url": "https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso744343/es_doc/index.html",
          "state": "consultado; sin históricos en la página descargada"
        },
        {
          "name": "Ficha oficial PDF",
          "url": "https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso744343/es_doc/adjuntos/fichaExpediente.pdf",
          "state": "consultada en fuente oficial"
        },
        {
          "name": "Cuadro de características (18/11/2026)",
          "url": "https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6562009&R01HNoPortal=true",
          "state": "descargado y revisado"
        },
        {
          "name": "PCAP (18/11/2026)",
          "url": "https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6562007&R01HNoPortal=true",
          "state": "descargado y revisado"
        },
        {
          "name": "PPT (18/11/2026)",
          "url": "https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6562008&R01HNoPortal=true",
          "state": "descargado y revisado"
        },
        {
          "name": "Anexos",
          "url": "https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6562010&R01HNoPortal=true",
          "state": "descargados y revisados; modelos de declaraciones y oferta"
        }
      ],
      "evidence": [
        {
          "field": "initialDate",
          "document": "Anuncio oficial",
          "locator": "Cabecera: Fecha de publicación",
          "url": "https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso744343/es_doc/index.html",
          "state": "verificado"
        },
        {
          "field": "budgetNet",
          "document": "Cuadro de características",
          "locator": "B.1, p. 1",
          "url": "https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6562009&R01HNoPortal=true",
          "state": "verificado"
        },
        {
          "field": "budgetGross",
          "document": "Cuadro de características",
          "locator": "B, p. 2",
          "url": "https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6562009&R01HNoPortal=true",
          "state": "verificado"
        },
        {
          "field": "estimatedValue",
          "document": "Cuadro de características",
          "locator": "B.1, p. 1",
          "url": "https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6562009&R01HNoPortal=true",
          "state": "verificado"
        },
        {
          "field": "estimatedValueDiscrepancy",
          "document": "Anuncio oficial",
          "locator": "Datos económicos: valor estimado 42.000",
          "url": "https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso744343/es_doc/index.html",
          "state": "verificado"
        },
        {
          "field": "scope",
          "document": "PPT",
          "locator": "§3.7, PDF pp. 7–8 (impresas 5–6)",
          "url": "https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6562008&R01HNoPortal=true",
          "state": "verificado"
        },
        {
          "field": "summary",
          "document": "PPT",
          "locator": "§3.2–3.8, PDF pp. 4–9",
          "url": "https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6562008&R01HNoPortal=true",
          "state": "verificado"
        },
        {
          "field": "duration",
          "document": "Cuadro de características",
          "locator": "R, p. 9",
          "url": "https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6562009&R01HNoPortal=true",
          "state": "verificado"
        },
        {
          "field": "payment",
          "document": "PPT",
          "locator": "§8, PDF p. 11 (impresa 9)",
          "url": "https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6562008&R01HNoPortal=true",
          "state": "verificado"
        },
        {
          "field": "paymentAlternative",
          "document": "Cuadro de características",
          "locator": "U, pp. 10–11",
          "url": "https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6562009&R01HNoPortal=true",
          "state": "verificado"
        },
        {
          "field": "criteria",
          "document": "Cuadro de características",
          "locator": "M, pp. 6–8",
          "url": "https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6562009&R01HNoPortal=true",
          "state": "verificado"
        },
        {
          "field": "abnormality",
          "document": "Cuadro de características",
          "locator": "N, pp. 8–9",
          "url": "https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6562009&R01HNoPortal=true",
          "state": "verificado"
        },
        {
          "field": "abnormalityReference",
          "document": "PCAP",
          "locator": "§7.4, PDF pp. 8–9 (impresas 6–7)",
          "url": "https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6562007&R01HNoPortal=true",
          "state": "verificado"
        },
        {
          "field": "deadline",
          "document": "Anuncio oficial",
          "locator": "Fecha límite de presentación",
          "url": "https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso744343/es_doc/index.html",
          "state": "verificado"
        },
        {
          "field": "deadlineContrast",
          "document": "Cuadro de características",
          "locator": "I, p. 4: 15 días naturales desde el siguiente a la publicación; no fija hora",
          "url": "https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6562009&R01HNoPortal=true",
          "state": "verificado"
        },
        {
          "field": "timezone",
          "document": "Anuncio oficial",
          "locator": "Publicación y cierre: zona no indicada",
          "url": "https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso744343/es_doc/index.html",
          "state": "pendiente",
          "note": "No se presupone Europe/Madrid sin confirmación de la plataforma."
        },
        {
          "field": "version",
          "document": "Perfil oficial",
          "locator": "Histórico: No existe información de históricos",
          "url": "https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso744343/es_doc/index.html",
          "state": "verificado",
          "note": "No se observó rectificación; no acredita ausencia futura."
        },
        {
          "field": "identification",
          "document": "Anuncio oficial",
          "locator": "Cabecera y organismo contratante",
          "url": "https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso744343/es_doc/index.html",
          "state": "verificado"
        },
        {
          "field": "lots",
          "document": "Cuadro de características",
          "locator": "A.2, p. 1: no división en lotes",
          "url": "https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6562009&R01HNoPortal=true",
          "state": "verificado"
        },
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997692; actualizado 2026-11-24T13:27:36.929+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        }
      ],
      "discrepancies": [
        "Valor estimado: 42.000 € en anuncio frente a 84.000 € en cuadro B.1, que desglosa 42.000 € iniciales + 42.000 € de prórroga. Se usa 84.000 € documental con discrepancia abierta; el PBL sin IVA coincide y determina la inclusión. No se halló rectificación que la resuelva.",
        "Pago: PPT §8 establece máximo 30 días naturales; cuadro U fija abonos el día 25 o siguiente hábil. Se conservan ambas previsiones.",
        "El perfil y algunos documentos llaman al programa «Espacio de Datos» y los pliegos «Datos Espaciales»; se mantiene el título del perfil y se citan los títulos documentales originales."
      ],
      "pending": [
        "Zona horaria oficial de publicación y cierre no confirmada.",
        "Aclaración del valor estimado discrepante y conciliación de las previsiones de pago.",
        "Regla de puntuación cuando BMáx = 0 y escala de experiencia no explicitadas."
      ],
      "version": "PCAP, PPT y cuadro fechados 18/11/2026, descargados 02/12/2026. Perfil sin históricos; no se observó rectificación.",
      "id": "mobility-2026-02",
      "expediente": "2026-02",
      "authority": "Fundación Vitoria-Gasteiz Araba Mobility Lab",
      "title": "Contratación del servicio integral de comunicación, difusión y gestión del entorno digital de Mobility Lab Vitoria-Gasteiz, incluyendo la comunicación y diseminación de los proyectos del Programa del Espacio de Datos.",
      "reason": "Convocatoria del día objetivo, presupuesto total sin IVA inferior al umbral y desarrollo web exigido expresamente en el PPT §3.7."
    },
    {
      "authorityId": "S0133001H",
      "status": "excluido",
      "source": "euskadi",
      "officialUrl": "https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso766292/es_doc/index.html",
      "initialDate": "2026-11-24",
      "budgetNet": 45700,
      "budgetGross": 55297,
      "estimatedValue": 45700,
      "originalAmounts": {
        "budgetNet": "45.700",
        "budgetGross": "55.297"
      },
      "scope": "no",
      "summary": "Mantenimiento onsite, repuestos, incidencias y administración de infraestructura; excluido tras leer el PPT.",
      "duration": "Pendiente de verificar",
      "extensions": "Pendiente de verificar",
      "payment": "Pendiente de verificar",
      "deadline": {
        "original": "Pendiente de verificar",
        "local": null,
        "timezone": null,
        "platform": "Pendiente de verificar",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-24",
          "original": "24/11/2026 14:31",
          "url": "https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso766292/es_doc/index.html",
          "timezone": null
        }
      ],
      "lots": [
        {
          "id": "1",
          "title": "Huawei",
          "budgetNet": 3700,
          "relevant": false
        },
        {
          "id": "2",
          "title": "Librerías de cintas",
          "budgetNet": 12000,
          "relevant": false
        },
        {
          "id": "3",
          "title": "Mitel",
          "budgetNet": 17000,
          "relevant": false
        },
        {
          "id": "4",
          "title": "HPE Simplivity",
          "budgetNet": 13000,
          "relevant": false
        }
      ],
      "criteria": [],
      "priceFormula": "No verificada",
      "variables": "No verificadas",
      "formulaCaveat": "No se ha reconstruido una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [
        {
          "name": "PPT",
          "url": "https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6559819&R01HNoPortal=true",
          "state": "revisado"
        },
        {
          "name": "PCAP",
          "url": "https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6559794&R01HNoPortal=true",
          "state": "descargado"
        },
        {
          "name": "Ficha PDF",
          "url": "https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso766292/es_doc/adjuntos/fichaExpediente.pdf",
          "state": "revisada"
        }
      ],
      "evidence": [
        {
          "field": "scope",
          "document": "PPT",
          "locator": "§1–2.1, pp. 2–4",
          "url": "https://www.contratacion.euskadi.eus/ac70cPublicidadWar/downloadDokusiREST/descargaFicheroPorIdFichero?idFichero=6559819&R01HNoPortal=true",
          "state": "verificado"
        },
        {
          "field": "budgetNet",
          "document": "Ficha oficial PDF",
          "locator": "p. 7",
          "url": "https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso766292/es_doc/adjuntos/fichaExpediente.pdf",
          "state": "verificado"
        },
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997611; actualizado 2026-11-24T15:11:52.888+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        }
      ],
      "discrepancies": [
        "El HTML de trazabilidad repite 45.700 como PBL de cada lote; la ficha PDF desglosa 3.700, 12.000, 17.000 y 13.000.",
        "PPT lote 1 menciona 2025, mientras §2.1 fija 2027; no afecta a la exclusión por alcance."
      ],
      "pending": [],
      "version": "Versión documental no determinada",
      "id": "pv-962",
      "expediente": "962/2026",
      "authority": "Parlamento Vasco",
      "title": "Servicios de mantenimiento de equipos y aplicaciones informáticas",
      "reason": "PPT: mantenimiento de hardware, centralita y entorno de virtualización; no exige desarrollo web, software a medida ni IA."
    },
    {
      "authorityId": "P1702600F",
      "status": "excluido",
      "source": "catalunya",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/fe8fbff7-5ea7-4921-9a12-14f4e9994adb/300916671",
      "initialDate": "2026-10-23",
      "budgetNet": 163323.84,
      "budgetGross": 197621.85,
      "estimatedValue": 195988.61,
      "originalAmounts": {},
      "scope": "si",
      "summary": "Alcance pendiente de contraste documental.",
      "duration": "Pendiente de verificar",
      "extensions": "Pendiente de verificar",
      "payment": "Pendiente de verificar",
      "deadline": {
        "original": "Pendiente de verificar",
        "local": null,
        "timezone": null,
        "platform": "Pendiente de verificar",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-10-23",
          "original": "23/10/2026 15:26 (navegador Europe/Madrid)",
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/fe8fbff7-5ea7-4921-9a12-14f4e9994adb/300916671",
          "timezone": "Europe/Madrid (contexto del navegador; zona oficial sin confirmar)"
        },
        {
          "kind": "evaluacion",
          "date": "2026-11-24",
          "original": "24/11/2026 09:58 (navegador); 08:58 (índice web)",
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/fe8fbff7-5ea7-4921-9a12-14f4e9994adb/300939523",
          "timezone": null
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No verificada",
      "variables": "No verificadas",
      "formulaCaveat": "No se ha reconstruido una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "initialDate",
          "document": "Anuncio inicial PSCP",
          "locator": "Información complementaria",
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/fe8fbff7-5ea7-4921-9a12-14f4e9994adb/300916671",
          "state": "verificado"
        },
        {
          "field": "budgetNet",
          "document": "Anuncio inicial PSCP",
          "locator": "Objeto",
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/fe8fbff7-5ea7-4921-9a12-14f4e9994adb/300916671",
          "state": "verificado"
        }
      ],
      "discrepancies": [
        "El índice web y el navegador muestran una hora de diferencia; no se normaliza sin confirmar la zona de la fuente."
      ],
      "pending": [],
      "version": "Versión documental no determinada",
      "id": "blanes",
      "expediente": "2026/15089Q",
      "authority": "Ajuntament de Blanes",
      "title": "Desarrollo y puesta en marcha del nuevo portal web municipal",
      "reason": "Convocatoria inicial de 23/10/2026 y PBL de 163.323,84 €; la publicación del 24/11 es la fase de evaluación."
    },
    {
      "authorityId": "Q5856253I",
      "status": "excluido",
      "source": "catalunya",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/04ba034e-e4fd-455b-ba5b-7969dfde14e2/300933123",
      "initialDate": "2026-11-09",
      "budgetNet": 3900,
      "budgetGross": 4719,
      "estimatedValue": 3900,
      "originalAmounts": {},
      "scope": "si",
      "summary": "Alcance pendiente de contraste documental.",
      "duration": "Pendiente de verificar",
      "extensions": "Pendiente de verificar",
      "payment": "Pendiente de verificar",
      "deadline": {
        "original": "Pendiente de verificar",
        "local": null,
        "timezone": null,
        "platform": "Pendiente de verificar",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-09",
          "original": "09/11/2026 12:46 (navegador Europe/Madrid)",
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/04ba034e-e4fd-455b-ba5b-7969dfde14e2/300933123",
          "timezone": null
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-23",
          "original": "23/11/2026 11:50 (navegador); 10:50 (índice web)",
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/04ba034e-e4fd-455b-ba5b-7969dfde14e2/300947206",
          "timezone": null
        },
        {
          "kind": "formalizacion",
          "date": "2026-11-25",
          "original": "25/11/2026 14:42 (índice web)",
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/04ba034e-e4fd-455b-ba5b-7969dfde14e2/300951007",
          "timezone": null
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No verificada",
      "variables": "No verificadas",
      "formulaCaveat": "No se ha reconstruido una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "initialDate",
          "document": "Anuncio inicial PSCP",
          "locator": "Información complementaria",
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/04ba034e-e4fd-455b-ba5b-7969dfde14e2/300933123",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [],
      "version": "Versión documental no determinada",
      "id": "csuc-e2688",
      "expediente": "E2688",
      "authority": "Consorci de Serveis Universitaris de Catalunya",
      "title": "Actualización OJS y nuevo tema para revistas EAPC",
      "reason": "Anuncio inicial de 09/11/2026. El 24/11 corresponde al inicio de ejecución, no a la publicación inicial."
    },
    {
      "authorityId": null,
      "status": "excluido",
      "source": "catalunya",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/7598498a-550b-41d9-8b3b-aa3e7b1e47ca/300949495",
      "initialDate": "2026-07-20",
      "budgetNet": 117347,
      "budgetGross": 141989.87,
      "estimatedValue": 234694,
      "originalAmounts": {},
      "scope": "si",
      "summary": "Alcance pendiente de contraste documental.",
      "duration": "Pendiente de verificar",
      "extensions": "Pendiente de verificar",
      "payment": "Pendiente de verificar",
      "deadline": {
        "original": "Pendiente de verificar",
        "local": null,
        "timezone": null,
        "platform": "Pendiente de verificar",
        "url": null
      },
      "publications": [
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "24/11/2026 16:14 (navegador Europe/Madrid)",
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/7598498a-550b-41d9-8b3b-aa3e7b1e47ca/300949495",
          "timezone": null
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No verificada",
      "variables": "No verificadas",
      "formulaCaveat": "No se ha reconstruido una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "budgetNet",
          "document": "Publicación PSCP",
          "locator": "Objeto y adjudicación",
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/7598498a-550b-41d9-8b3b-aa3e7b1e47ca/300949495",
          "state": "verificado"
        },
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20132767; actualizado 2026-11-24T20:00:29.289+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        }
      ],
      "discrepancies": [],
      "pending": [
        "Fecha inicial no extraída; existe enlace al anuncio inicial 300879075. No necesaria para excluir por importe."
      ],
      "version": "Versión documental no determinada",
      "id": "vall-hebron",
      "expediente": "CSE/AH01/1101476885/26/PO",
      "authority": "ICS - Hospital Universitari Vall Hebron",
      "title": "Mantenimiento, evolución e integración del ecosistema digital",
      "reason": "La convocatoria inicial identificada en el histórico oficial es de 2026-07-20."
    },
    {
      "authorityId": null,
      "status": "excluido",
      "source": "ugr",
      "officialUrl": "https://econtra.ugr.es/licitacion/descargaAdjuntoPub?idAdjunto=195392",
      "initialDate": "2026-11-24",
      "budgetNet": 5000000,
      "budgetGross": 6050000,
      "estimatedValue": null,
      "originalAmounts": {},
      "scope": "pendiente",
      "summary": "Alcance pendiente de contraste documental.",
      "duration": "Pendiente de verificar",
      "extensions": "Pendiente de verificar",
      "payment": "Pendiente de verificar",
      "deadline": {
        "original": "Pendiente de verificar",
        "local": null,
        "timezone": null,
        "platform": "Pendiente de verificar",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-24",
          "original": "24 - 11 - 2026",
          "url": "https://econtra.ugr.es/licitacion/descargaAdjuntoPub?idAdjunto=195392",
          "timezone": null
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No verificada",
      "variables": "No verificadas",
      "formulaCaveat": "No se ha reconstruido una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "budgetNet",
          "document": "Información general UGR",
          "locator": "p. 1",
          "url": "https://econtra.ugr.es/licitacion/descargaAdjuntoPub?idAdjunto=195392",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [],
      "version": "Versión documental no determinada",
      "id": "ugr-114",
      "expediente": "UGR/2026/0114",
      "authority": "Rectorado de la Universidad de Granada",
      "title": "Adquisición de un sistema de inteligencia artificial generativa",
      "reason": "PBL sin impuestos de 5.000.000 €, superior al umbral."
    },
    {
      "authorityId": null,
      "status": "excluido",
      "source": "ugr",
      "officialUrl": "https://econtra.ugr.es/licitacion/descargaAdjuntoPub?idAdjunto=195321",
      "initialDate": "2026-11-23",
      "budgetNet": 16661.16,
      "budgetGross": 20160,
      "estimatedValue": null,
      "originalAmounts": {},
      "scope": "si",
      "summary": "Alcance pendiente de contraste documental.",
      "duration": "Pendiente de verificar",
      "extensions": "Pendiente de verificar",
      "payment": "Pendiente de verificar",
      "deadline": {
        "original": "Pendiente de verificar",
        "local": null,
        "timezone": null,
        "platform": "Pendiente de verificar",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-23",
          "original": "23 - 11 - 2026",
          "url": "https://econtra.ugr.es/licitacion/descargaAdjuntoPub?idAdjunto=195321",
          "timezone": null
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No verificada",
      "variables": "No verificadas",
      "formulaCaveat": "No se ha reconstruido una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "initialDate",
          "document": "Información general UGR",
          "locator": "p. 1",
          "url": "https://econtra.ugr.es/licitacion/descargaAdjuntoPub?idAdjunto=195321",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [],
      "version": "Versión documental no determinada",
      "id": "ugr-106",
      "expediente": "UGR/2026/0106",
      "authority": "Rectorado de la Universidad de Granada",
      "title": "Desarrollo, mantenimiento y gestión de sistemas digitales de la Facultad de Ciencias",
      "reason": "La fecha oficial de publicación es 23/11/2026; el 24/11 es inicio del plazo."
    },
    {
      "authorityId": "A01022664",
      "status": "excluido",
      "source": "euskadi",
      "officialUrl": "https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso766539/es_doc/adjuntos/fichaExpediente.pdf",
      "initialDate": "2026-11-24",
      "budgetNet": 133391.4,
      "budgetGross": 161403.59,
      "estimatedValue": null,
      "originalAmounts": {},
      "scope": "pendiente",
      "summary": "Alcance pendiente de contraste documental.",
      "duration": "Pendiente de verificar",
      "extensions": "Pendiente de verificar",
      "payment": "Pendiente de verificar",
      "deadline": {
        "original": "Pendiente de verificar",
        "local": null,
        "timezone": null,
        "platform": "Pendiente de verificar",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-24",
          "original": "24/11/2026 14:35",
          "url": "https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso766539/es_doc/adjuntos/fichaExpediente.pdf",
          "timezone": null
        },
        {
          "kind": "desconocido",
          "date": "2026-11-27",
          "original": "27/11/2026 11:40 (última publicación; tipo sin confirmar)",
          "url": "https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso766539/es_doc/adjuntos/fichaExpediente.pdf",
          "timezone": null
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No verificada",
      "variables": "No verificadas",
      "formulaCaveat": "No se ha reconstruido una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "budgetNet",
          "document": "Ficha oficial PDF",
          "locator": "p. 1",
          "url": "https://www.contratacion.euskadi.eus/contenidos/anuncio_contratacion/expjaso766539/es_doc/adjuntos/fichaExpediente.pdf",
          "state": "verificado"
        },
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261128_030105.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997610; actualizado 2026-11-27T13:14:05.222+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        }
      ],
      "discrepancies": [],
      "pending": [],
      "version": "Versión documental no determinada",
      "id": "ejie-154",
      "expediente": "EJIE-2026-154",
      "authority": "EJIE, S.A. - Sociedad Informática del Gobierno Vasco",
      "title": "Suministro de suscripciones para productos Microsoft 2027",
      "reason": "PBL sin IVA de 133.391,40 €, superior al umbral."
    },
    {
      "authorityId": "Q4191001I",
      "status": "excluido",
      "source": "andalucia",
      "officialUrl": "https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc-front-publico/perfiles-licitaciones/detalle-licitacion?idExpediente=1039522",
      "initialDate": "2026-11-25",
      "budgetNet": 14900,
      "budgetGross": 18029,
      "estimatedValue": 14900,
      "originalAmounts": {},
      "scope": "si",
      "summary": "Alcance pendiente de contraste documental.",
      "duration": "12 meses (anuncio)",
      "extensions": "Pendiente de verificar",
      "payment": "Pendiente de verificar",
      "deadline": {
        "original": "10/12/2026 10:00",
        "local": "2026-12-10T10:00",
        "timezone": null,
        "platform": "SIREC",
        "url": "https://www.juntadeandalucia.es/licitacion-electronica/"
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-25",
          "original": "2026-11-25T13:35:12+0100 (anuncio); expediente 13:35:23+0100",
          "timezone": "UTC+01:00 explícita en respuesta oficial",
          "url": "https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc-front-publico/perfiles-licitaciones/detalle-licitacion?idExpediente=1039522"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No verificada",
      "variables": "No verificadas",
      "formulaCaveat": "No se ha reconstruido una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [
        {
          "name": "Anuncio",
          "url": "https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc_sirec_documentacion/rest/descargar/anuncio/963371",
          "state": "consultado"
        },
        {
          "name": "Invitación y memoria técnica",
          "url": "https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc_sirec_documentacion/rest/descargar/documento/446819",
          "state": "consultada parcialmente; firmas no son fecha de publicación"
        }
      ],
      "evidence": [
        {
          "field": "budgetNet",
          "document": "Anuncio",
          "locator": "p. 2",
          "url": "https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc_sirec_documentacion/rest/descargar/anuncio/963371",
          "state": "verificado"
        },
        {
          "field": "initialDate",
          "document": "Anuncio",
          "locator": "Sin fecha de publicación explícita; pie 25/11/2026",
          "url": "https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc_sirec_documentacion/rest/descargar/anuncio/963371",
          "state": "pendiente"
        },
        {
          "field": "initialDate",
          "document": "Buscador oficial SIREC y perfil",
          "locator": "anuncios[0].fechaPublicacion; evidence/recheck/rtva-search.json y rtva-detail.json",
          "url": "https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc-front-publico/perfiles-licitaciones/detalle-licitacion?idExpediente=1039522",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "Baremo completo, regla de anormalidad, versiones y zona horaria."
      ],
      "version": "Versión documental no determinada",
      "id": "rtva-404035",
      "expediente": "CONTR 2026 0000404035",
      "authority": "Agencia Pública Empresarial de la Radio y Televisión de Andalucía",
      "title": "Asesoramiento técnico en IA para aplicaciones de apoyo a las oposiciones 2027",
      "reason": "Resuelto en nueva consulta: el buscador y el perfil oficial confirman publicación inicial el 25/11/2026, no el día objetivo 24/11."
    },
    {
      "authorityId": null,
      "status": "pendiente",
      "source": "placsp",
      "officialUrl": null,
      "initialDate": null,
      "budgetNet": null,
      "budgetGross": null,
      "estimatedValue": null,
      "originalAmounts": {},
      "scope": "pendiente",
      "summary": "Alcance pendiente de contraste documental.",
      "duration": "Pendiente de verificar",
      "extensions": "Pendiente de verificar",
      "payment": "Pendiente de verificar",
      "deadline": {
        "original": "Pendiente de verificar",
        "local": null,
        "timezone": null,
        "platform": "Pendiente de verificar",
        "url": null
      },
      "publications": [],
      "lots": [],
      "criteria": [],
      "priceFormula": "No verificada",
      "variables": "No verificadas",
      "formulaCaveat": "No se ha reconstruido una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [],
      "discrepancies": [],
      "pending": [
        "Identificación oficial, publicación inicial, importes, documentos, alcance y condiciones."
      ],
      "version": "Versión documental no determinada",
      "id": "burgos-lead",
      "expediente": "2026000129/SERV/HAC (identificador pendiente de fuente oficial)",
      "authority": "Ayuntamiento de Burgos (pendiente de contraste)",
      "title": "Mantenimiento de control de presencia y tabletas de firma biométrica",
      "reason": "Pista de búsqueda: falta acceso al anuncio oficial y PPT para determinar si hay desarrollo; no se incluyen importes secundarios como verificados.",
      "discoveryUrl": "https://licto.es/licitaciones/castilla-y-leon/burgos/servicio-de-mantenimiento-del-sistema-de-control-de-presencia-y-de-las-tabletas-de-firma-electronica-biometrica-2026000129servhac"
    },
    {
      "authorityId": null,
      "status": "pendiente",
      "source": "placsp",
      "officialUrl": null,
      "initialDate": null,
      "budgetNet": null,
      "budgetGross": null,
      "estimatedValue": null,
      "originalAmounts": {},
      "scope": "pendiente",
      "summary": "Alcance pendiente de contraste documental.",
      "duration": "Pendiente de verificar",
      "extensions": "Pendiente de verificar",
      "payment": "Pendiente de verificar",
      "deadline": {
        "original": "Pendiente de verificar",
        "local": null,
        "timezone": null,
        "platform": "Pendiente de verificar",
        "url": null
      },
      "publications": [],
      "lots": [],
      "criteria": [],
      "priceFormula": "No verificada",
      "variables": "No verificadas",
      "formulaCaveat": "No se ha reconstruido una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [],
      "discrepancies": [],
      "pending": [
        "Expediente oficial, publicación inicial, presupuesto y alcance del PPT."
      ],
      "version": "Versión documental no determinada",
      "id": "calvia-lead",
      "expediente": "Sin identificar: pista Calvià A3NNUVA",
      "authority": "Calvià 2000, S.A. (pendiente de contraste)",
      "title": "Suministro SaaS A3NNUVA y mantenimiento",
      "reason": "Pista de búsqueda sin evidencia oficial accesible. Una licencia estándar no basta: falta comprobar si el PPT exige desarrollo.",
      "discoveryUrl": "https://licitaciones.io/licitacion/licitacion-de-saas-gestion-rrhh-y-nominas-a3innuva-c9430bde1a52"
    },
    {
      "authorityId": null,
      "status": "pendiente",
      "source": "placsp",
      "officialUrl": "https://contrataciondelestado.es/wps/poc?uri=deeplink:detalle_licitacion&idEvl=5ONOXKbqfcW8ebB%2FXTwy0A%3D%3D",
      "initialDate": null,
      "budgetNet": null,
      "budgetGross": null,
      "estimatedValue": null,
      "originalAmounts": {},
      "scope": "pendiente",
      "summary": "Alcance pendiente de contraste documental.",
      "duration": "Pendiente de verificar",
      "extensions": "Pendiente de verificar",
      "payment": "Pendiente de verificar",
      "deadline": {
        "original": "Pendiente de verificar",
        "local": null,
        "timezone": null,
        "platform": "Pendiente de verificar",
        "url": null
      },
      "publications": [],
      "lots": [],
      "criteria": [],
      "priceFormula": "No verificada",
      "variables": "No verificadas",
      "formulaCaveat": "No se ha reconstruido una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "officialProfile",
          "document": "Perfil PLACSP",
          "locator": "Reintento 02/12/2026; gesplan-official-check.json",
          "url": "https://contrataciondelestado.es/wps/poc?uri=deeplink:detalle_licitacion&idEvl=5ONOXKbqfcW8ebB%2FXTwy0A%3D%3D",
          "state": "inaccesible",
          "note": "HTTP 200 con Request Rejected; no se acepta como contenido oficial verificado."
        }
      ],
      "discrepancies": [],
      "pending": [
        "Tipo de anuncio y fechas oficiales; presupuesto y documentos originales.",
        "Deeplink oficial localizado en nueva revisión; contenido del perfil aún sin validar."
      ],
      "version": "Versión documental no determinada",
      "id": "gesplan-lead",
      "expediente": "24802/2026 (identificador pendiente de fuente oficial)",
      "authority": "Gestión y Planeamiento Territorial y Medioambiental, S.A. (pendiente de contraste)",
      "title": "Mantenimiento de seguridad y desarrollos evolutivos web/software de Gesplan",
      "reason": "Pista secundaria informa de adjudicación publicada el 24/11, no convocatoria inicial; pendiente de contraste oficial para cerrar la clasificación.",
      "discoveryUrl": "https://www.alicitar.es/licitacion/31178728/servicio-denominado-mantenimiento-de-seguridad-desarrollos-evolutivos-y-desarrol"
    },
    {
      "authorityId": "A86171964",
      "status": "excluido",
      "source": "placsp",
      "officialUrl": "https://contrataciondelestado.es/wps/poc?uri=deeplink:detalle_licitacion&idEvl=QZI0BcodmlYZDGvgaZEVxQ%3D%3D",
      "initialDate": "2026-10-09",
      "budgetNet": 2700,
      "budgetGross": 3267,
      "estimatedValue": 2700,
      "originalAmounts": {},
      "scope": "pendiente",
      "summary": "Alcance pendiente de contraste documental.",
      "duration": "Pendiente de verificar",
      "extensions": "Pendiente de verificar",
      "payment": "Pendiente de verificar",
      "deadline": {
        "original": "Pendiente de verificar",
        "local": null,
        "timezone": null,
        "platform": "Pendiente de verificar",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-10-09",
          "original": "2026-10-09",
          "url": "https://contrataciondelestado.es/wps/poc?uri=deeplink:detalle_licitacion&idEvl=QZI0BcodmlYZDGvgaZEVxQ%3D%3D",
          "timezone": null
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "2026-11-24 (ValidNoticeInfo DOC_CAN_ADJ)",
          "url": "https://contrataciondelestado.es/wps/poc?uri=deeplink:detalle_licitacion&idEvl=QZI0BcodmlYZDGvgaZEVxQ%3D%3D",
          "timezone": null
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No verificada",
      "variables": "No verificadas",
      "formulaCaveat": "No se ha reconstruido una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "initialDate",
          "document": "Feed oficial PLACSP",
          "locator": "entry 26/336 / ValidNoticeInfo / DOC_CN",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_643/licitacionesPerfilesContratanteCompleto3.atom",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados: exclusión resuelta por fecha en el feed oficial.",
        "Enlace al anuncio individual sin verificar; raíz del feed descargada y conservada."
      ],
      "version": "Versión documental no determinada",
      "id": "selae-336",
      "expediente": "26/336",
      "authority": "Comisión de Contratación de la Sociedad Estatal Loterías y Apuestas del Estado, S.M.E., S.A.",
      "title": "Mantenimiento correctivo, soporte técnico y actualización de software de un servidor HP",
      "reason": "El feed oficial sitúa la convocatoria inicial antes del día objetivo; el 24/11 corresponde a adjudicación. Descartado por fecha, sin evaluar alcance técnico."
    },
    {
      "authorityId": "A86171964",
      "status": "excluido",
      "source": "placsp",
      "officialUrl": "https://contrataciondelestado.es/wps/poc?uri=deeplink:detalle_licitacion&idEvl=YCwQJ4KkzldxseVhcqrkhw%3D%3D",
      "initialDate": "2026-09-10",
      "budgetNet": 32000,
      "budgetGross": 38720,
      "estimatedValue": 32000,
      "originalAmounts": {},
      "scope": "pendiente",
      "summary": "Alcance pendiente de contraste documental.",
      "duration": "Pendiente de verificar",
      "extensions": "Pendiente de verificar",
      "payment": "Pendiente de verificar",
      "deadline": {
        "original": "Pendiente de verificar",
        "local": null,
        "timezone": null,
        "platform": "Pendiente de verificar",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-09-10",
          "original": "2026-09-10",
          "url": "https://contrataciondelestado.es/wps/poc?uri=deeplink:detalle_licitacion&idEvl=YCwQJ4KkzldxseVhcqrkhw%3D%3D",
          "timezone": null
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "2026-11-24 (ValidNoticeInfo DOC_CAN_ADJ)",
          "url": "https://contrataciondelestado.es/wps/poc?uri=deeplink:detalle_licitacion&idEvl=YCwQJ4KkzldxseVhcqrkhw%3D%3D",
          "timezone": null
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No verificada",
      "variables": "No verificadas",
      "formulaCaveat": "No se ha reconstruido una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "initialDate",
          "document": "Feed oficial PLACSP",
          "locator": "entry 26/301 / ValidNoticeInfo / DOC_CN",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_643/licitacionesPerfilesContratanteCompleto3.atom",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados: exclusión resuelta por fecha en el feed oficial.",
        "Enlace al anuncio individual sin verificar; raíz del feed descargada y conservada."
      ],
      "version": "Versión documental no determinada",
      "id": "selae-301",
      "expediente": "26/301",
      "authority": "Comisión de Contratación de la Sociedad Estatal Loterías y Apuestas del Estado, S.M.E., S.A.",
      "title": "Actualización de versiones y soporte técnico de software Toad",
      "reason": "El feed oficial sitúa la convocatoria inicial antes del día objetivo; el 24/11 corresponde a adjudicación. Descartado por fecha, sin evaluar alcance técnico."
    },
    {
      "id": "recheck-ag-1",
      "expediente": "1952",
      "authority": "Sociedad Pública de Gestión Ambiental, IHOBE, S.A.-Director general",
      "authorityId": null,
      "title": "Servicio de mantenimiento, desarrollos evolutivos, actualizaciones y soporte y acompañamiento al usuario para Microsoft Dynamics 365 Business Central",
      "reason": "La fecha DOC_CN inicial conservada es 2026-11-02; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso748809/es_doc/index.html",
      "initialDate": "2026-11-02",
      "budgetNet": 25200,
      "budgetGross": null,
      "estimatedValue": 75600,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "25200",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "75600"
      },
      "scope": "pendiente",
      "summary": "Servicio de mantenimiento, desarrollos evolutivos, actualizaciones y soporte y acompañamiento al usuario para Microsoft Dynamics 365 Business Central",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-02",
          "original": "DOC_CN 2026-11-02 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso748809/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-16",
          "original": "DOC_CN 2026-11-16 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso748809/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-18",
          "original": "DOC_CN 2026-11-18 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso748809/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso748809/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-25",
          "original": "DOC_CN 2026-11-25 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso748809/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-27",
          "original": "DOC_CN 2026-11-27 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso748809/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-30",
          "original": "DOC_CN 2026-11-30 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso748809/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-30",
          "original": "DOC_CN 2026-11-30 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso748809/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261201_030043.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20825532; actualizado 2026-11-30T11:12:17.794+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261201_030043.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20825532",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-2",
      "expediente": "50/2026-8044F",
      "authority": "Ayuntamiento de Leioa-Alcaldia",
      "authorityId": null,
      "title": "Suministro de la licencia del software para la realización y gestión de las copias de seguridad de los servidores municipales.",
      "reason": "La fecha DOC_CN inicial conservada es 2026-11-10; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso758222/es_doc/index.html",
      "initialDate": "2026-11-10",
      "budgetNet": 5418.9,
      "budgetGross": null,
      "estimatedValue": 5418.9,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "5418.9",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "5418.9"
      },
      "scope": "pendiente",
      "summary": "Suministro de la licencia del software para la realización y gestión de las copias de seguridad de los servidores municipales.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-10",
          "original": "DOC_CN 2026-11-10 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso758222/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso758222/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-25",
          "original": "DOC_CN 2026-11-25 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso758222/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-25",
          "original": "DOC_CN 2026-11-25 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso758222/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20881484; actualizado 2026-11-25T15:11:34.568+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20881484",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-3",
      "expediente": "CON-2026-SE-0044",
      "authority": "ALOKABIDE - Sociedad de Alquiler S.A.-Director General de ALOKABIDE",
      "authorityId": null,
      "title": "Licitación para la adjudicación del contrato de servicio de mantenimiento, evolución y asesoramiento MS POWER BI",
      "reason": "La fecha DOC_CN inicial conservada es 2026-11-03; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso753437/es_doc/index.html",
      "initialDate": "2026-11-03",
      "budgetNet": 187000,
      "budgetGross": null,
      "estimatedValue": 607750,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "187000",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "607750"
      },
      "scope": "pendiente",
      "summary": "Licitación para la adjudicación del contrato de servicio de mantenimiento, evolución y asesoramiento MS POWER BI",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-03",
          "original": "DOC_CN 2026-11-03 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso753437/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-05",
          "original": "DOC_CN 2026-11-05 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso753437/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-19",
          "original": "DOC_CN 2026-11-19 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso753437/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso753437/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-25",
          "original": "DOC_CN 2026-11-25 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso753437/es_doc/index.html"
        },
        {
          "kind": "licitacion",
          "date": "2026-11-03",
          "original": "DOC_CN 2026-11-03 — DOUE",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso753437/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_1.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20831508; actualizado 2026-11-25T11:11:55.576+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_1.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20831508",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-4",
      "expediente": "2026/02231",
      "authority": "OSAKIDETZA - Servicio Vasco de Salud -Director Gerente",
      "authorityId": null,
      "title": "Suministro, instalación y puesta en marcha de un detector digital neonatal compatible con el equipo instalado en el Servicio de Radiología de la OSI BilbaoBasurto.",
      "reason": "La fecha DOC_CN inicial conservada es 2026-11-03; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/exposakisap2026002231/es_doc/index.html",
      "initialDate": "2026-11-03",
      "budgetNet": 27000,
      "budgetGross": null,
      "estimatedValue": 27000,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "27000",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "27000"
      },
      "scope": "pendiente",
      "summary": "Suministro, instalación y puesta en marcha de un detector digital neonatal compatible con el equipo instalado en el Servicio de Radiología de la OSI BilbaoBasurto.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-03",
          "original": "DOC_CN 2026-11-03 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/exposakisap2026002231/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/exposakisap2026002231/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/exposakisap2026002231/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-25",
          "original": "DOC_CN 2026-11-25 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/exposakisap2026002231/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-25",
          "original": "DOC_CN 2026-11-25 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/exposakisap2026002231/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-26",
          "original": "DOC_CN 2026-11-26 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/exposakisap2026002231/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-26",
          "original": "DOC_CN 2026-11-26 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/exposakisap2026002231/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-27",
          "original": "DOC_CN 2026-11-27 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/exposakisap2026002231/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261128_030105.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20831337; actualizado 2026-11-27T13:14:12.711+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261128_030105.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20831337",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-5",
      "expediente": "B071-2026-00019",
      "authority": "Ayuntamiento de Muskiz-Junta de Gobierno Local",
      "authorityId": null,
      "title": "Servicio para programación y dinamizaciónde actividades socioeducativas parajuventud e infancia",
      "reason": "La fecha DOC_CN inicial conservada es 2026-10-01; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3663195/es_doc/index.html",
      "initialDate": "2026-10-01",
      "budgetNet": 1363239.68,
      "budgetGross": null,
      "estimatedValue": 1363239.68,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "1363239.68",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "1363239.68"
      },
      "scope": "pendiente",
      "summary": "Servicio para programación y dinamizaciónde actividades socioeducativas parajuventud e infancia",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-10-01",
          "original": "DOC_CN 2026-10-01 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3663195/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-09",
          "original": "DOC_CN 2026-11-09 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3663195/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-14",
          "original": "DOC_CN 2026-11-14 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3663195/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-16",
          "original": "DOC_CN 2026-11-16 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3663195/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-23",
          "original": "DOC_CN 2026-11-23 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3663195/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-23",
          "original": "DOC_CN 2026-11-23 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3663195/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3663195/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-25",
          "original": "DOC_CN 2026-11-25 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3663195/es_doc/index.html"
        },
        {
          "kind": "licitacion",
          "date": "2026-10-01",
          "original": "DOC_CN 2026-10-01 — DOUE",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3663195/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_1.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20606821; actualizado 2026-11-25T11:11:49.323+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_1.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20606821",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-6",
      "expediente": "EXPT26-00040",
      "authority": "Sociedad Andaluza para el Desarrollo de las Telecomunicaciones, S.A. (SANDETEL)",
      "authorityId": null,
      "title": "implantación del erp microsoft dynamics 365 business central",
      "reason": "El presupuesto total sin IVA publicado alcanza o supera 70.000 €; no cumple el umbral.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc_sirec/perfiles-licitaciones/detalle-licitacion.jsf?idExpediente=1036313",
      "initialDate": "2026-11-24",
      "budgetNet": 739656,
      "budgetGross": null,
      "estimatedValue": 739656,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "739656",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "739656"
      },
      "scope": "pendiente",
      "summary": "implantación del erp microsoft dynamics 365 business central",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc_sirec/perfiles-licitaciones/detalle-licitacion.jsf?idExpediente=1036313"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261128_030105.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20858411; actualizado 2026-11-27T13:43:03.779+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261128_030105.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20858411",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-7",
      "expediente": "1260/2025",
      "authority": "Ajuntament de Parets del Vallès",
      "authorityId": null,
      "title": "És objecte del present plec la contractació promoguda pel departament de Cultura, consistent en la licitació contracte administratiu per a la prestació del servei de transport muntatge i desmuntatge d'infraestructures per a esdeveniments en els diferents equipaments i espais municipals de les activitats que realitzi l'ajuntament. \n\nL’objecte del contracte és la realització del servei de transport, muntatge, desmuntatge, d'infraestructures temporals, i de lloguer, si s’escau, i suport a activitats artístiques, culturals, esportives, socials, festives i altres, organitzades o coorganitzades per l’Ajuntament de Parets del Vallès que es desenvolupin en l’interior d’equipaments o en espais exteriors (carrers, places i parcs).",
      "reason": "La fecha DOC_CN inicial conservada es 2025-10-03; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/81b7617d-6f49-4bfb-bf50-8918c7889ef6/300949889",
      "initialDate": "2025-10-03",
      "budgetNet": 127089.7,
      "budgetGross": null,
      "estimatedValue": 216052.49,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "127089.7",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "216052.49"
      },
      "scope": "pendiente",
      "summary": "És objecte del present plec la contractació promoguda pel departament de Cultura, consistent en la licitació contracte administratiu per a la prestació del servei de transport muntatge i desmuntatge d'infraestructures per a esdeveniments en els diferents equipaments i espais municipals de les activitats que realitzi l'ajuntament. \n\nL’objecte del contracte és la realització del servei de transport, muntatge, desmuntatge, d'infraestructures temporals, i de lloguer, si s’escau, i suport a activitats artístiques, culturals, esportives, socials, festives i altres, organitzades o coorganitzades per l’Ajuntament de Parets del Vallès que es desenvolupin en l’interior d’equipaments o en espais exteriors (carrers, places i parcs).",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2025-10-03",
          "original": "DOC_CN 2025-10-03 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/81b7617d-6f49-4bfb-bf50-8918c7889ef6/300949889"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/81b7617d-6f49-4bfb-bf50-8918c7889ef6/300949889"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-25",
          "original": "DOC_FORM 2026-11-25 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/81b7617d-6f49-4bfb-bf50-8918c7889ef6/300949889"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_1.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/18100400; actualizado 2026-11-25T10:06:53.876+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_1.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/18100400",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-8",
      "expediente": "LAN/A-70/2025",
      "authority": "LANBIDE, Servicio Vasco de Empleo-Director /a General de LANBIDE-Servicio Vasco de Empleo",
      "authorityId": null,
      "title": "Consultoría y apoyo experto para la optimización de recursos de orientación a través del desarrollo de una solución informática basada en tecnologías de inteligencia artificial.",
      "reason": "La fecha DOC_CN inicial conservada es 2025-07-29; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso635114/es_doc/index.html",
      "initialDate": "2025-07-29",
      "budgetNet": 160000,
      "budgetGross": null,
      "estimatedValue": 160000,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "160000",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "160000"
      },
      "scope": "pendiente",
      "summary": "Consultoría y apoyo experto para la optimización de recursos de orientación a través del desarrollo de una solución informática basada en tecnologías de inteligencia artificial.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2025-07-29",
          "original": "DOC_CN 2025-07-29 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso635114/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2025-07-30",
          "original": "DOC_CN 2025-07-30 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso635114/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2025-08-14",
          "original": "DOC_CN 2025-08-14 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso635114/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2025-08-18",
          "original": "DOC_CN 2025-08-18 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso635114/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2025-08-18",
          "original": "DOC_CN 2025-08-18 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso635114/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2025-08-18",
          "original": "DOC_CN 2025-08-18 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso635114/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2025-08-19",
          "original": "DOC_CN 2025-08-19 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso635114/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2025-09-11",
          "original": "DOC_CN 2025-09-11 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso635114/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2025-10-01",
          "original": "DOC_CN 2025-10-01 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso635114/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2025-10-22",
          "original": "DOC_CN 2025-10-22 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso635114/es_doc/index.html"
        },
        {
          "kind": "adjudicacion",
          "date": "2025-11-10",
          "original": "DOC_CAN_ADJ 2025-11-10 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso635114/es_doc/index.html"
        },
        {
          "kind": "desconocido",
          "date": "2025-12-03",
          "original": "DOC_FORM 2025-12-03 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso635114/es_doc/index.html"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-24",
          "original": "DOC_MOD 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso635114/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_1.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/17757344; actualizado 2026-11-25T08:42:03.046+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_1.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/17757344",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-9",
      "expediente": "EJIE-2026-149",
      "authority": "EJIE, S.A. - Sociedad Informática del Gobierno Vasco-Director General, Presidente, Vicepresidente del Consejo de Administración o Consejo de Administraci",
      "authorityId": null,
      "title": "Servicios de Mantenimiento Evolutivo del Sistema Registro General de Aguas de la Agencia Vasca del Agua para el periodo 2026-2028",
      "reason": "El presupuesto total sin IVA publicado alcanza o supera 70.000 €; no cumple el umbral.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso766541/es_doc/index.html",
      "initialDate": "2026-11-24",
      "budgetNet": 205811.14,
      "budgetGross": null,
      "estimatedValue": 205811.14,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "205811.14",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "205811.14"
      },
      "scope": "pendiente",
      "summary": "Servicios de Mantenimiento Evolutivo del Sistema Registro General de Aguas de la Agencia Vasca del Agua para el periodo 2026-2028",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso766541/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_1.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997551; actualizado 2026-11-25T08:42:00.217+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_1.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997551",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-10",
      "expediente": "2026/00795",
      "authority": "OSAKIDETZA - Servicio Vasco de Salud -Director General",
      "authorityId": null,
      "title": "Mantenimiento del software DietTools para la Gestión de la Cocina y Menús a la Carta de los hospitales de Osakidetza",
      "reason": "El presupuesto total sin IVA publicado alcanza o supera 70.000 €; no cumple el umbral.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/exposakisap2026000795/es_doc/index.html",
      "initialDate": null,
      "budgetNet": 254071.32,
      "budgetGross": null,
      "estimatedValue": 474266.46,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "254071.32",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "474266.46"
      },
      "scope": "pendiente",
      "summary": "Mantenimiento del software DietTools para la Gestión de la Cocina y Menús a la Carta de los hospitales de Osakidetza",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/exposakisap2026000795/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_1.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997552; actualizado 2026-11-25T08:41:59.840+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_1.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997552",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-11",
      "expediente": "LAN/A-08/2027",
      "authority": "LANBIDE, Servicio Vasco de Empleo-Director /a General de LANBIDE-Servicio Vasco de Empleo",
      "authorityId": null,
      "title": "Provisión de contenidos web en Lanbide.euskadi.eus",
      "reason": "La fecha DOC_CN inicial conservada es 2026-10-22; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751687/es_doc/index.html",
      "initialDate": "2026-10-22",
      "budgetNet": 99173.54,
      "budgetGross": null,
      "estimatedValue": 198347.08,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "99173.54",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "198347.08"
      },
      "scope": "pendiente",
      "summary": "Provisión de contenidos web en Lanbide.euskadi.eus",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-10-22",
          "original": "DOC_CN 2026-10-22 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751687/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-10-23",
          "original": "DOC_CN 2026-10-23 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751687/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-10-26",
          "original": "DOC_CN 2026-10-26 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751687/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-10",
          "original": "DOC_CN 2026-11-10 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751687/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-16",
          "original": "DOC_CN 2026-11-16 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751687/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-16",
          "original": "DOC_CN 2026-11-16 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751687/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-23",
          "original": "DOC_CN 2026-11-23 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751687/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751687/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_1.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20761853; actualizado 2026-11-25T08:41:53.054+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_1.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20761853",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-12",
      "expediente": "L2/2026",
      "authority": "Sigma Gestión Universitaria, A.I.E. (M.P.)",
      "authorityId": null,
      "title": "Contratación del servicio de gestión y monitorización de las bases de datos de Oracle Database Appliance (ODA) de SIGMA.",
      "reason": "La fecha DOC_CN inicial conservada es 2026-04-01; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/c698d081-b502-4dc4-ac4b-e62807c97da0/300949558",
      "initialDate": "2026-04-01",
      "budgetNet": 67200,
      "budgetGross": null,
      "estimatedValue": 208992,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "67200",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "208992"
      },
      "scope": "pendiente",
      "summary": "Contratación del servicio de gestión y monitorización de las bases de datos de Oracle Database Appliance (ODA) de SIGMA.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-04-01",
          "original": "DOC_CN 2026-04-01 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/c698d081-b502-4dc4-ac4b-e62807c97da0/300949558"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/c698d081-b502-4dc4-ac4b-e62807c97da0/300949558"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/19382929; actualizado 2026-11-24T18:01:18.589+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/19382929",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-13",
      "expediente": "601.2026.151",
      "authority": "Barcelona d'Infraestructures Municipals SA",
      "authorityId": null,
      "title": "Serveis de integració de noves càmeres al sistema de videovigilància i desenvolupament d’una plataforma de Pre-Producció del Projecte executiu d'implantació de videocàmeres a Plaça Reial a la ciutat de Barcelona (Agrupació 1.4)",
      "reason": "El presupuesto total sin IVA publicado alcanza o supera 70.000 €; no cumple el umbral.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/a4ddcf6f-8230-40f8-8d6f-dfd22cff7631/300949523",
      "initialDate": null,
      "budgetNet": 83048.26,
      "budgetGross": null,
      "estimatedValue": 99657.91,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "83048.26",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "99657.91"
      },
      "scope": "pendiente",
      "summary": "Serveis de integració de noves càmeres al sistema de videovigilància i desenvolupament d’una plataforma de Pre-Producció del Projecte executiu d'implantació de videocàmeres a Plaça Reial a la ciutat de Barcelona (Agrupació 1.4)",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "adjudicacion",
          "date": "2026-11-16",
          "original": "DOC_CAN_ADJ 2026-11-16 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/a4ddcf6f-8230-40f8-8d6f-dfd22cff7631/300949523"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-24",
          "original": "DOC_FORM 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/a4ddcf6f-8230-40f8-8d6f-dfd22cff7631/300949523"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20924055; actualizado 2026-11-24T18:01:08.691+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20924055",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-14",
      "expediente": "601.2026.149",
      "authority": "Barcelona d'Infraestructures Municipals SA",
      "authorityId": null,
      "title": "Serveis de integració de noves càmeres al sistema de videovigilància i desenvolupament d’una plataforma de Pre-Producció del Projecte executiu d'implantació de videocàmeres a l’avinguda Catedral a la ciutat de Barcelona.",
      "reason": "Falta contrastar el alcance y/o la publicación inicial y los importes con los documentos del perfil.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/b57ca3cc-d3fb-4598-b82f-be079816bbcd/300949514",
      "initialDate": null,
      "budgetNet": 35313.93,
      "budgetGross": null,
      "estimatedValue": 42376.71,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "35313.93",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "42376.71"
      },
      "scope": "pendiente",
      "summary": "Serveis de integració de noves càmeres al sistema de videovigilància i desenvolupament d’una plataforma de Pre-Producció del Projecte executiu d'implantació de videocàmeres a l’avinguda Catedral a la ciutat de Barcelona.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "adjudicacion",
          "date": "2026-11-17",
          "original": "DOC_CAN_ADJ 2026-11-17 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/b57ca3cc-d3fb-4598-b82f-be079816bbcd/300949514"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-24",
          "original": "DOC_FORM 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/b57ca3cc-d3fb-4598-b82f-be079816bbcd/300949514"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20943714; actualizado 2026-11-24T18:01:06.727+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20943714",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "pendiente"
    },
    {
      "id": "recheck-ag-15",
      "expediente": "SA-2027-95",
      "authority": "Departament de Salut",
      "authorityId": null,
      "title": "Subscripció de la plataforma de descoberta que permet accedir a la informació que contenen els recursos bibliogràfics digital subscrits per la Biblioteca (bases de dades, revistes i llibres), especialitzada en ciències de la salut.",
      "reason": "Falta contrastar el alcance y/o la publicación inicial y los importes con los documentos del perfil.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/0d890773-18bc-4c5d-a3fa-9037193cae5a/300949508",
      "initialDate": null,
      "budgetNet": 17171,
      "budgetGross": null,
      "estimatedValue": 17171,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "17171",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "17171"
      },
      "scope": "pendiente",
      "summary": "Subscripció de la plataforma de descoberta que permet accedir a la informació que contenen els recursos bibliogràfics digital subscrits per la Biblioteca (bases de dades, revistes i llibres), especialitzada en ciències de la salut.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/0d890773-18bc-4c5d-a3fa-9037193cae5a/300949508"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997572; actualizado 2026-11-24T18:01:05.127+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997572",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "pendiente"
    },
    {
      "id": "recheck-ag-16",
      "expediente": "8004330008-2026-0011456",
      "authority": "Diputació de Tarragona",
      "authorityId": null,
      "title": "Subscripcions de suport dels equips d’electrònica de xarxa de la Diputació de Tarragona, i el suport avançat.",
      "reason": "La fecha DOC_CN inicial conservada es 2026-09-09; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/87aeb1ab-d0f9-4f3d-bccc-a60fa60acf55/300949491",
      "initialDate": "2026-09-09",
      "budgetNet": 82250,
      "budgetGross": null,
      "estimatedValue": 82250,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "82250",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "82250"
      },
      "scope": "pendiente",
      "summary": "Subscripcions de suport dels equips d’electrònica de xarxa de la Diputació de Tarragona, i el suport avançat.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-09-09",
          "original": "DOC_CN 2026-09-09 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/87aeb1ab-d0f9-4f3d-bccc-a60fa60acf55/300949491"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/87aeb1ab-d0f9-4f3d-bccc-a60fa60acf55/300949491"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20541010; actualizado 2026-11-24T18:00:49.140+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20541010",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-17",
      "expediente": "SA-2027-104",
      "authority": "Departament de Salut",
      "authorityId": null,
      "title": "Subscripció del programa de control estadístic Celus per a la gestió automatitzada de les estadístiques d'ús dels recurs bibliogràfics contractats per la Biblioteca",
      "reason": "Falta contrastar el alcance y/o la publicación inicial y los importes con los documentos del perfil.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/2c4eabd4-7692-4c64-bc94-5d3390adf794/300949488",
      "initialDate": null,
      "budgetNet": 2000,
      "budgetGross": null,
      "estimatedValue": 2000,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "2000",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "2000"
      },
      "scope": "pendiente",
      "summary": "Subscripció del programa de control estadístic Celus per a la gestió automatitzada de les estadístiques d'ús dels recurs bibliogràfics contractats per la Biblioteca",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/2c4eabd4-7692-4c64-bc94-5d3390adf794/300949488"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997574; actualizado 2026-11-24T18:00:47.845+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997574",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "pendiente"
    },
    {
      "id": "recheck-ag-18",
      "expediente": "E26-0161",
      "authority": "Barcelona Cicle de l'Aigua, S.A",
      "authorityId": null,
      "title": "L’objecte del present contracte és la contractació per part de BCASA del subministrament relatiu a la renovació del llicenciament del programari GE Smallworld GIS, amb mesures de contractació pública sostenible",
      "reason": "La fecha DOC_CN inicial conservada es 2026-10-27; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/14102d97-f447-44a8-ae50-b459e8434cfc/300948948",
      "initialDate": "2026-10-27",
      "budgetNet": 26250,
      "budgetGross": null,
      "estimatedValue": 26250,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "26250",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "26250"
      },
      "scope": "pendiente",
      "summary": "L’objecte del present contracte és la contractació per part de BCASA del subministrament relatiu a la renovació del llicenciament del programari GE Smallworld GIS, amb mesures de contractació pública sostenible",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-10-27",
          "original": "DOC_CN 2026-10-27 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/14102d97-f447-44a8-ae50-b459e8434cfc/300948948"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-23",
          "original": "DOC_CAN_ADJ 2026-11-23 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/14102d97-f447-44a8-ae50-b459e8434cfc/300948948"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-24",
          "original": "DOC_FORM 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/14102d97-f447-44a8-ae50-b459e8434cfc/300948948"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20792129; actualizado 2026-11-24T16:05:48.496+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20792129",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-19",
      "expediente": "BC-2026-135",
      "authority": "Biblioteca de Catalunya",
      "authorityId": null,
      "title": "Servei de digitalització de documents (publicacions periòdiques, documents impresos i manuscrits i documents gràfics) de la Biblioteca de Catalunya\nDia de visita (opcional) :\nEl dimecres 26 d’agost de 2026 a les 10 hores al carrer Hospital, 56 de Barcelona. Les empreses interessades a fer la visita hauran d'enviar un correu electrònic a fnavarro@bnc.cat,i a, contractacio@bnc.catper comunicar el seu interès a participar-hi.",
      "reason": "La fecha DOC_CN inicial conservada es 2026-07-13; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/c4d79f15-8de8-432c-9f71-bf67b1574513/300949318",
      "initialDate": "2026-07-13",
      "budgetNet": 21428.57,
      "budgetGross": null,
      "estimatedValue": 150000,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "21428.57",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "150000"
      },
      "scope": "pendiente",
      "summary": "Servei de digitalització de documents (publicacions periòdiques, documents impresos i manuscrits i documents gràfics) de la Biblioteca de Catalunya\nDia de visita (opcional) :\nEl dimecres 26 d’agost de 2026 a les 10 hores al carrer Hospital, 56 de Barcelona. Les empreses interessades a fer la visita hauran d'enviar un correu electrònic a fnavarro@bnc.cat,i a, contractacio@bnc.catper comunicar el seu interès a participar-hi.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-07-13",
          "original": "DOC_CN 2026-07-13 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/c4d79f15-8de8-432c-9f71-bf67b1574513/300949318"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-02",
          "original": "DOC_CAN_ADJ 2026-11-02 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/c4d79f15-8de8-432c-9f71-bf67b1574513/300949318"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-02",
          "original": "DOC_CAN_ADJ 2026-11-02 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/c4d79f15-8de8-432c-9f71-bf67b1574513/300949318"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-09",
          "original": "DOC_CAN_ADJ 2026-11-09 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/c4d79f15-8de8-432c-9f71-bf67b1574513/300949318"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-24",
          "original": "DOC_FORM 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/c4d79f15-8de8-432c-9f71-bf67b1574513/300949318"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-24",
          "original": "DOC_FORM 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/c4d79f15-8de8-432c-9f71-bf67b1574513/300949318"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20132471; actualizado 2026-11-24T16:04:22.876+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20132471",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-20",
      "expediente": "25003202/2026/01",
      "authority": "Centres educatius - Serveis Territorials a Lleida",
      "authorityId": null,
      "title": "L’objecte del contracte és el subministrament, instal·lació, configuració i posada en funcionament d’un sistema de simulació per a la formació en el maneig de retroexcavadora, destinat a l’Institut de Mollerussa, incloent-hi tant els elements físics del lloc de simulació com el programari necessari per al desenvolupament d’activitats formatives, pràctiques, exercicis d’avaluació i seguiment de l’aprenentatge, segons les especificacions establertes al Plec de Prescripcions tècniques (PPT, en endavant).",
      "reason": "La fecha DOC_CN inicial conservada es 2026-09-21; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/f30b2db0-4ede-4008-b06b-d58f8feef19b/300949274",
      "initialDate": "2026-09-21",
      "budgetNet": 100000,
      "budgetGross": null,
      "estimatedValue": 100000,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "100000",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "100000"
      },
      "scope": "pendiente",
      "summary": "L’objecte del contracte és el subministrament, instal·lació, configuració i posada en funcionament d’un sistema de simulació per a la formació en el maneig de retroexcavadora, destinat a l’Institut de Mollerussa, incloent-hi tant els elements físics del lloc de simulació com el programari necessari per al desenvolupament d’activitats formatives, pràctiques, exercicis d’avaluació i seguiment de l’aprenentatge, segons les especificacions establertes al Plec de Prescripcions tècniques (PPT, en endavant).",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-09-21",
          "original": "DOC_CN 2026-09-21 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/f30b2db0-4ede-4008-b06b-d58f8feef19b/300949274"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/f30b2db0-4ede-4008-b06b-d58f8feef19b/300949274"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20486491; actualizado 2026-11-24T16:04:04.160+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20486491",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-21",
      "expediente": "E2486",
      "authority": "Consorci de Serveis Universitaris de Catalunya (CSUC)",
      "authorityId": null,
      "title": "Contractació conjunta, mitjançant procediment obert subjecte a regulació harmonitzada, de la prestació integrada dels serveis de centre de procés de dades (CPD), infraestructura digital i serveis associats necessaris per donar suport a l’allotjament, processament, emmagatzematge, connectivitat, seguretat i explotació dels sistemes d’informació de les entitats participants, d’acord amb les condicions establertes en aquest Plec i en el Plec de Prescripcions Tècniques.\n\nLa contractació té per finalitat posar a disposició de les entitats participants una infraestructura tecnològica comuna, segura, escalable i eficient, que permeti donar resposta a les necessitats presents i futures derivades de la prestació dels seus serveis públics, garantint la continuïtat operativa, la seguretat de la informació, la disponibilitat dels serveis i la racionalització de la despesa pública mitjançant una compra conjunta coordinada pel Consorci de Serveis Universitaris de Catalunya (CSUC).",
      "reason": "La fecha DOC_CN inicial conservada es 2026-08-07; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/dfc81472-8b63-4010-a82b-bbd5f5c1d8e3/300949262",
      "initialDate": "2026-08-07",
      "budgetNet": 829206.87,
      "budgetGross": null,
      "estimatedValue": 2653461.98,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "829206.87",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "2653461.98"
      },
      "scope": "pendiente",
      "summary": "Contractació conjunta, mitjançant procediment obert subjecte a regulació harmonitzada, de la prestació integrada dels serveis de centre de procés de dades (CPD), infraestructura digital i serveis associats necessaris per donar suport a l’allotjament, processament, emmagatzematge, connectivitat, seguretat i explotació dels sistemes d’informació de les entitats participants, d’acord amb les condicions establertes en aquest Plec i en el Plec de Prescripcions Tècniques.\n\nLa contractació té per finalitat posar a disposició de les entitats participants una infraestructura tecnològica comuna, segura, escalable i eficient, que permeti donar resposta a les necessitats presents i futures derivades de la prestació dels seus serveis públics, garantint la continuïtat operativa, la seguretat de la informació, la disponibilitat dels serveis i la racionalització de la despesa pública mitjançant una compra conjunta coordinada pel Consorci de Serveis Universitaris de Catalunya (CSUC).",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-08-07",
          "original": "DOC_CN 2026-08-07 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/dfc81472-8b63-4010-a82b-bbd5f5c1d8e3/300949262"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/dfc81472-8b63-4010-a82b-bbd5f5c1d8e3/300949262"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20272390; actualizado 2026-11-24T16:04:00.722+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20272390",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-22",
      "expediente": "CAC-2026-31",
      "authority": "Consell de l'Audiovisual de Catalunya",
      "authorityId": null,
      "title": "Servei TIC integral tipus \"Claus en mà\" per a l'actualització del Centre de Processament de Dades i de l'electrònica de xarxa del Consell de l'Audiovisual de Catalunya.",
      "reason": "La fecha DOC_CN inicial conservada es 2026-09-29; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/58ebc68f-6241-4999-bce7-ab962d160b42/300949198",
      "initialDate": "2026-09-29",
      "budgetNet": 265000,
      "budgetGross": null,
      "estimatedValue": 265000,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "265000",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "265000"
      },
      "scope": "pendiente",
      "summary": "Servei TIC integral tipus \"Claus en mà\" per a l'actualització del Centre de Processament de Dades i de l'electrònica de xarxa del Consell de l'Audiovisual de Catalunya.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-09-29",
          "original": "DOC_CN 2026-09-29 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/58ebc68f-6241-4999-bce7-ab962d160b42/300949198"
        },
        {
          "kind": "licitacion",
          "date": "2026-09-29",
          "original": "DOC_CN 2026-09-29 — DOUE",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/58ebc68f-6241-4999-bce7-ab962d160b42/300949198"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/58ebc68f-6241-4999-bce7-ab962d160b42/300949198"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20589379; actualizado 2026-11-24T16:03:33.311+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20589379",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-23",
      "expediente": "E26-0163",
      "authority": "Barcelona Cicle de l'Aigua, S.A",
      "authorityId": null,
      "title": "L’objecte del present contracte és la contractació per part de BCASA del subministrament relatiu a la renovació del llicenciament del programari ManageEngine (EndPoint Central UEM Edition, EndPoint Central Addons-Secure Gateway Server, AD360 AD Auditing Professional i AD360 AD Auditing Addons), amb mesures de contractació pública sostenible.",
      "reason": "La fecha DOC_CN inicial conservada es 2026-10-27; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/31261499-f965-4ad9-a0f3-e5fb89e3d087/300948989",
      "initialDate": "2026-10-27",
      "budgetNet": 7600,
      "budgetGross": null,
      "estimatedValue": 7600,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "7600",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "7600"
      },
      "scope": "pendiente",
      "summary": "L’objecte del present contracte és la contractació per part de BCASA del subministrament relatiu a la renovació del llicenciament del programari ManageEngine (EndPoint Central UEM Edition, EndPoint Central Addons-Secure Gateway Server, AD360 AD Auditing Professional i AD360 AD Auditing Addons), amb mesures de contractació pública sostenible.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-10-27",
          "original": "DOC_CN 2026-10-27 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/31261499-f965-4ad9-a0f3-e5fb89e3d087/300948989"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-23",
          "original": "DOC_CAN_ADJ 2026-11-23 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/31261499-f965-4ad9-a0f3-e5fb89e3d087/300948989"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-24",
          "original": "DOC_FORM 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/31261499-f965-4ad9-a0f3-e5fb89e3d087/300948989"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20792198; actualizado 2026-11-24T16:03:25.599+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20792198",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-24",
      "expediente": "8004330048-2026-0000312",
      "authority": "Patronat de Turisme de la Diputació de Tarragona",
      "authorityId": null,
      "title": "Servei d’assessorament, desenvolupament estratègic, planificació, negociació de preus i descomptes, contractació d’espais publicitaris, continguts, i/o accions especials en els suports que ofereixen les companyies aèries, touroperadors, agències de viatge i agències de viatge online (OTAs),",
      "reason": "La fecha DOC_CN inicial conservada es 2026-09-16; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/5641f4f8-fb1f-436d-b4de-6bb8d5084431/300948621",
      "initialDate": "2026-09-16",
      "budgetNet": 2291867.77,
      "budgetGross": null,
      "estimatedValue": 9625844.63,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "2291867.77",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "9625844.63"
      },
      "scope": "pendiente",
      "summary": "Servei d’assessorament, desenvolupament estratègic, planificació, negociació de preus i descomptes, contractació d’espais publicitaris, continguts, i/o accions especials en els suports que ofereixen les companyies aèries, touroperadors, agències de viatge i agències de viatge online (OTAs),",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-09-16",
          "original": "DOC_CN 2026-09-16 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/5641f4f8-fb1f-436d-b4de-6bb8d5084431/300948621"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-10-29",
          "original": "DOC_CAN_ADJ 2026-10-29 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/5641f4f8-fb1f-436d-b4de-6bb8d5084431/300948621"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-24",
          "original": "DOC_FORM 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/5641f4f8-fb1f-436d-b4de-6bb8d5084431/300948621"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20810404; actualizado 2026-11-24T16:02:49.069+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20810404",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-25",
      "expediente": "248/2026",
      "authority": "Centre de Recerca Agrigenòmica (CRAG)",
      "authorityId": null,
      "title": "El Centre de Recerca en Agrigenòmica (en endavant, CRAG) té la necessitat de contractar el \nsubministrament relatiu a les llicències d’ús del programari Microsoft Office 365 per al seu personal. \nConscients de la importància de garantir la continuïtat en el funcionament de les llicències actualment \ndisponibles —imprescindibles per al correcte desenvolupament de les tasques del personal del CRAG—, es \nproposa la subscripció anual d’aquestes llicències, tal com s’ha realitzat fins a la data.",
      "reason": "La fecha DOC_CN inicial conservada es 2026-10-23; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/56dc9cf1-3bfe-48e7-93a3-273252bc10d8/300947848",
      "initialDate": "2026-10-23",
      "budgetNet": 8038.11,
      "budgetGross": null,
      "estimatedValue": 9645.73,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "8038.11",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "9645.73"
      },
      "scope": "pendiente",
      "summary": "El Centre de Recerca en Agrigenòmica (en endavant, CRAG) té la necessitat de contractar el \nsubministrament relatiu a les llicències d’ús del programari Microsoft Office 365 per al seu personal. \nConscients de la importància de garantir la continuïtat en el funcionament de les llicències actualment \ndisponibles —imprescindibles per al correcte desenvolupament de les tasques del personal del CRAG—, es \nproposa la subscripció anual d’aquestes llicències, tal com s’ha realitzat fins a la data.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-10-23",
          "original": "DOC_CN 2026-10-23 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/56dc9cf1-3bfe-48e7-93a3-273252bc10d8/300947848"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/56dc9cf1-3bfe-48e7-93a3-273252bc10d8/300947848"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20773430; actualizado 2026-11-24T16:02:41.586+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20773430",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-26",
      "expediente": "2026/CO_ASER/0118",
      "authority": "Ayuntamiento de Vitoria-Gasteiz-Junta de Gobierno Local",
      "authorityId": null,
      "title": "Servicio de Secretaría Técnica para la atención, dinamización y gestión técnica y de apoyo para el desarrollo del Proyecto de la Casa de las Mujeres.",
      "reason": "La fecha DOC_CN inicial conservada es 2026-10-29; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso754671/es_doc/index.html",
      "initialDate": "2026-10-29",
      "budgetNet": 92227.27,
      "budgetGross": null,
      "estimatedValue": 442690.9,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "92227.27",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "442690.9"
      },
      "scope": "pendiente",
      "summary": "Servicio de Secretaría Técnica para la atención, dinamización y gestión técnica y de apoyo para el desarrollo del Proyecto de la Casa de las Mujeres.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-10-29",
          "original": "DOC_CN 2026-10-29 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso754671/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-16",
          "original": "DOC_CN 2026-11-16 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso754671/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-16",
          "original": "DOC_CN 2026-11-16 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso754671/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso754671/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20810345; actualizado 2026-11-24T15:11:53.390+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20810345",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-27",
      "expediente": "2026/CO_SSUM/0046",
      "authority": "Ayuntamiento de Vitoria-Gasteiz-Concejala Delegada del Departamento de Modernización de la Administración",
      "authorityId": null,
      "title": "Renovación soporte y mantenimiento de 10 licencias perpetuas CA-PLEX",
      "reason": "Falta contrastar el alcance y/o la publicación inicial y los importes con los documentos del perfil.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso766529/es_doc/index.html",
      "initialDate": "2026-11-24",
      "budgetNet": 44628.09,
      "budgetGross": null,
      "estimatedValue": 44628.09,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "44628.09",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "44628.09"
      },
      "scope": "pendiente",
      "summary": "Renovación soporte y mantenimiento de 10 licencias perpetuas CA-PLEX",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso766529/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997613; actualizado 2026-11-24T15:11:50.668+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997613",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "pendiente"
    },
    {
      "id": "recheck-ag-28",
      "expediente": "1223/2026",
      "authority": "Ayuntamiento de Galdakao-Alcalde",
      "authorityId": null,
      "title": "Contrato de asistencia técnica al departamento de informática",
      "reason": "La fecha DOC_CN inicial conservada es 2026-11-20; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso765570/es_doc/index.html",
      "initialDate": "2026-11-20",
      "budgetNet": 33057.85,
      "budgetGross": null,
      "estimatedValue": 132231.4,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "33057.85",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "132231.4"
      },
      "scope": "pendiente",
      "summary": "Contrato de asistencia técnica al departamento de informática",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-20",
          "original": "DOC_CN 2026-11-20 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso765570/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso765570/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20972005; actualizado 2026-11-24T15:11:48.163+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20972005",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-29",
      "expediente": "737/2026",
      "authority": "Parlamento Vasco-Mesa del Parlamento Vasco",
      "authorityId": null,
      "title": "Implantación, configuración y mantenimiento de una plataforma de administración electrónica para el Parlamento Vasco",
      "reason": "La fecha DOC_CN inicial conservada es 2026-10-25; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso745047/es_doc/index.html",
      "initialDate": "2026-10-25",
      "budgetNet": 350000,
      "budgetGross": null,
      "estimatedValue": 350000,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "350000",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "350000"
      },
      "scope": "pendiente",
      "summary": "Implantación, configuración y mantenimiento de una plataforma de administración electrónica para el Parlamento Vasco",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-10-25",
          "original": "DOC_CN 2026-10-25 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso745047/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso745047/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-10-26",
          "original": "DOC_CN 2026-10-26 — DOUE",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso745047/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20777544; actualizado 2026-11-24T15:11:40.925+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20777544",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-30",
      "expediente": "ZUG007-2026",
      "authority": "ZUGAZTEL, M. P., S. A.-Gerencia, concurriendo con Resp. Org. y Sistemas o con Resp. Serv. y Coordinación de Zugaztel MP SA",
      "authorityId": null,
      "title": "Contratación de la prestación del servicio de soporte para el diseño, parametrización y configuración del registro de entrada de los datos de cada modelo tributario",
      "reason": "La fecha DOC_CN inicial conservada es 2026-10-09; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3678133/es_doc/index.html",
      "initialDate": "2026-10-09",
      "budgetNet": 94900,
      "budgetGross": null,
      "estimatedValue": 185055,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "94900",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "185055"
      },
      "scope": "pendiente",
      "summary": "Contratación de la prestación del servicio de soporte para el diseño, parametrización y configuración del registro de entrada de los datos de cada modelo tributario",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-10-09",
          "original": "DOC_CN 2026-10-09 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3678133/es_doc/index.html"
        },
        {
          "kind": "licitacion",
          "date": "2026-10-09",
          "original": "DOC_CN 2026-10-09 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3678133/es_doc/index.html"
        },
        {
          "kind": "licitacion",
          "date": "2026-10-09",
          "original": "DOC_CN 2026-10-09 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3678133/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-10-26",
          "original": "DOC_CN 2026-10-26 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3678133/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-03",
          "original": "DOC_CN 2026-11-03 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3678133/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-09",
          "original": "DOC_CN 2026-11-09 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3678133/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-09",
          "original": "DOC_CN 2026-11-09 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3678133/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3678133/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20673841; actualizado 2026-11-24T15:11:40.138+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20673841",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-31",
      "expediente": "26/079",
      "authority": "Metro Bilbao, S.A.-Consejo de Administración",
      "authorityId": null,
      "title": "Mantenimiento y Gestión de Garantías de equipamiento microinformático.",
      "reason": "La fecha DOC_CN inicial conservada es 2026-09-11; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso740663/es_doc/index.html",
      "initialDate": "2026-09-11",
      "budgetNet": 2800000,
      "budgetGross": null,
      "estimatedValue": 2800000,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "2800000",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "2800000"
      },
      "scope": "pendiente",
      "summary": "Mantenimiento y Gestión de Garantías de equipamiento microinformático.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-09-11",
          "original": "DOC_CN 2026-09-11 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso740663/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-10-13",
          "original": "DOC_CN 2026-10-13 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso740663/es_doc/index.html"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-02",
          "original": "DOC_CAN_ADJ 2026-11-02 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso740663/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-02",
          "original": "DOC_CN 2026-11-02 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso740663/es_doc/index.html"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-24",
          "original": "DOC_FORM 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso740663/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20400918; actualizado 2026-11-24T15:11:37.900+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20400918",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-32",
      "expediente": "28/2026-AVP",
      "authority": "Gobierno Vasco-Dirección de Servicios",
      "authorityId": null,
      "title": "Servicio para la puesta en marcha de un programa de sensibilización y acompañamiento en la gestión documental con soluciones digitales para las entidades dedicadas a acompañar a personas en riesgo de exclusión social en Euskadi (Agiria Agerian)»",
      "reason": "La fecha DOC_CN inicial conservada es 2026-10-30; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso734067/es_doc/index.html",
      "initialDate": "2026-10-30",
      "budgetNet": 148760.33,
      "budgetGross": null,
      "estimatedValue": 148760.33,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "148760.33",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "148760.33"
      },
      "scope": "pendiente",
      "summary": "Servicio para la puesta en marcha de un programa de sensibilización y acompañamiento en la gestión documental con soluciones digitales para las entidades dedicadas a acompañar a personas en riesgo de exclusión social en Euskadi (Agiria Agerian)»",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-10-30",
          "original": "DOC_CN 2026-10-30 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso734067/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-16",
          "original": "DOC_CN 2026-11-16 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso734067/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-17",
          "original": "DOC_CN 2026-11-17 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso734067/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-17",
          "original": "DOC_CN 2026-11-17 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso734067/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-18",
          "original": "DOC_CN 2026-11-18 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso734067/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso734067/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20820032; actualizado 2026-11-24T15:11:37.154+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20820032",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-33",
      "expediente": "18/26-B",
      "authority": "Badesa, S.A.-Consejo de Administración",
      "authorityId": null,
      "title": "Suministro de un terminal para suministro de carburante, instalación, mantenimiento y acceso a su software de gestión en la Planta de Eibar",
      "reason": "La fecha DOC_CN inicial conservada es 2026-10-07; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso743241/es_doc/index.html",
      "initialDate": "2026-10-07",
      "budgetNet": 12973.5,
      "budgetGross": null,
      "estimatedValue": 16993.5,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "12973.5",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "16993.5"
      },
      "scope": "pendiente",
      "summary": "Suministro de un terminal para suministro de carburante, instalación, mantenimiento y acceso a su software de gestión en la Planta de Eibar",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-10-07",
          "original": "DOC_CN 2026-10-07 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso743241/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-10-23",
          "original": "DOC_CN 2026-10-23 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso743241/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-10-26",
          "original": "DOC_CN 2026-10-26 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso743241/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-10",
          "original": "DOC_CN 2026-11-10 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso743241/es_doc/index.html"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso743241/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20651332; actualizado 2026-11-24T15:11:35.393+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20651332",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-34",
      "expediente": "CONTR 2026 0000185738",
      "authority": "Instituto de Estadística y Cartografía de Andalucía",
      "authorityId": null,
      "title": "sistema integral longitudinal de base empresarial (silbe)",
      "reason": "El presupuesto total sin IVA publicado alcanza o supera 70.000 €; no cumple el umbral.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc_sirec/perfiles-licitaciones/detalle-licitacion.jsf?idExpediente=1022143",
      "initialDate": "2026-11-24",
      "budgetNet": 809011.33,
      "budgetGross": null,
      "estimatedValue": 809011.33,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "809011.33",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "809011.33"
      },
      "scope": "pendiente",
      "summary": "sistema integral longitudinal de base empresarial (silbe)",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc_sirec/perfiles-licitaciones/detalle-licitacion.jsf?idExpediente=1022143"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20734005; actualizado 2026-11-24T14:41:42.052+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20734005",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-35",
      "expediente": "PcPG/2026/829308",
      "authority": "Consellería de Sanidade- SERGAS",
      "authorityId": null,
      "title": "AB-SER1-26-064. Suministro de lectores de códigos por tecnología de imagen y él software asociado con destino a la red de centros de salud de él Servicio Gallego de Salud. (Programa financiado por él Ministerio de Sanidad).",
      "reason": "La fecha DOC_CN inicial conservada es 2026-10-06; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratosdegalicia.gal/licitacion?N=829308",
      "initialDate": "2026-10-06",
      "budgetNet": 147462.7,
      "budgetGross": null,
      "estimatedValue": 121870,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "147462.7",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "121870"
      },
      "scope": "pendiente",
      "summary": "AB-SER1-26-064. Suministro de lectores de códigos por tecnología de imagen y él software asociado con destino a la red de centros de salud de él Servicio Gallego de Salud. (Programa financiado por él Ministerio de Sanidad).",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-10-06",
          "original": "DOC_CN 2026-10-06 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratosdegalicia.gal/licitacion?N=829308"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratosdegalicia.gal/licitacion?N=829308"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20635689; actualizado 2026-11-24T14:11:27.661+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20635689",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-36",
      "expediente": "PcPG/2026/829652",
      "authority": "Axencia para a Modernización Tecnolóxica de Galicia (AMTEGA)",
      "authorityId": null,
      "title": "AMT-2027-0009: Contratación del suministro de las suscripciones del software comercial para la textualización y el dictado Invox en el Instituto de Medicina Legal de Galicia",
      "reason": "Falta contrastar el alcance y/o la publicación inicial y los importes con los documentos del perfil.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratosdegalicia.gal/licitacion?N=829652",
      "initialDate": "2026-11-24",
      "budgetNet": null,
      "budgetGross": null,
      "estimatedValue": 24000,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "29040",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "24000"
      },
      "scope": "pendiente",
      "summary": "AMT-2027-0009: Contratación del suministro de las suscripciones del software comercial para la textualización y el dictado Invox en el Instituto de Medicina Legal de Galicia",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratosdegalicia.gal/licitacion?N=829652"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997632; actualizado 2026-11-24T14:11:27.543+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997632",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [
        "El feed etiqueta 29.040 como TaxExclusiveAmount, pero publica VEC 24.000. 29.040 = 24.000 × 1,21; posible IVA incluido. No se normaliza sin confirmar el perfil."
      ],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV.",
        "Perfil de Galicia no devuelve contenido útil en la nueva consulta."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "pendiente"
    },
    {
      "id": "recheck-ag-37",
      "expediente": "2610MS03",
      "authority": "Corporació Catalana de Mitjans Audiovisuals, SA (CCMA, SA)",
      "authorityId": null,
      "title": "L’objecte d’aquesta concurrència és la contractació, per part de la Corporació Catalana de Mitjans Audiovisuals, SA del lloguer de l'eina de programació musical MusicMaster Scheduling.",
      "reason": "La fecha DOC_CN inicial conservada es 2026-10-29; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/d6dfd0fc-2c25-4e38-b76d-14ac76c92491/300948998",
      "initialDate": "2026-10-29",
      "budgetNet": 23000,
      "budgetGross": null,
      "estimatedValue": 23000,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "23000",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "23000"
      },
      "scope": "pendiente",
      "summary": "L’objecte d’aquesta concurrència és la contractació, per part de la Corporació Catalana de Mitjans Audiovisuals, SA del lloguer de l'eina de programació musical MusicMaster Scheduling.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-10-29",
          "original": "DOC_CN 2026-10-29 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/d6dfd0fc-2c25-4e38-b76d-14ac76c92491/300948998"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/d6dfd0fc-2c25-4e38-b76d-14ac76c92491/300948998"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20810417; actualizado 2026-11-24T14:09:37.090+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20810417",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-38",
      "expediente": "8004330008-2026-0011604",
      "authority": "Diputació de Tarragona",
      "authorityId": null,
      "title": "L’objecte d’aquest contracte és el subministrament de la plataforma GLPI en modalitat SaaS (Software as a Service), model de distribució on les aplicacions informàtiques s’allotgen al núvol i s’utilitzen a través d’internet, amb la subscripció de les llicències dels productes GLPI i de manteniment i suport per la Diputació de Tarragona i els Consells Comarcals del Camp de Tarragona, Terres de l’Ebre i Baix Penedès.",
      "reason": "Licencias, alojamiento, configuración y soporte de GLPI. Admite plugins propios y exige interoperabilidad, pero no encarga crear desarrollos a medida; no se confirma la excepción para licencias estándar.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/eed8f7af-3fd6-4bdd-b7a7-de98a64f5c05/300948818",
      "initialDate": "2026-11-24",
      "budgetNet": 57600,
      "budgetGross": null,
      "estimatedValue": 59904,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "57600",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "59904"
      },
      "scope": "no",
      "summary": "L’objecte d’aquest contracte és el subministrament de la plataforma GLPI en modalitat SaaS (Software as a Service), model de distribució on les aplicacions informàtiques s’allotgen al núvol i s’utilitzen a través d’internet, amb la subscripció de les llicències dels productes GLPI i de manteniment i suport per la Diputació de Tarragona i els Consells Comarcals del Camp de Tarragona, Terres de l’Ebre i Baix Penedès.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/eed8f7af-3fd6-4bdd-b7a7-de98a64f5c05/300948818"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [
        {
          "name": "PCA_8004330008_2026_0011604.pdf",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302833707/406E60BB62A68B7FB33DFBB90FC218CB",
          "state": "Descargado; texto extraído. Revisión de páginas indicadas en evidencias."
        },
        {
          "name": "PPT_8004330008_2026_0011604.pdf",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302833708/F0D0A561A41B7722591273E3D01DBEE3",
          "state": "Descargado; texto extraído. Revisión de páginas indicadas en evidencias."
        }
      ],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997641; actualizado 2026-11-24T14:09:12.535+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997641",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        },
        {
          "field": "discovery",
          "document": "Datos abiertos PSCP",
          "locator": "8004330008-2026-0011604; filtro data_publicacio_anunci 24/11/2026",
          "url": "https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json",
          "state": "verificado",
          "note": "Este campo puede reflejar una rectificación; se contrasta para las inclusiones."
        },
        {
          "field": "scope",
          "document": "PPT_8004330008_2026_0011604.pdf",
          "locator": "PPT pp. 3–8, especialmente 1.3 y 2.2–2.3",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302833708/F0D0A561A41B7722591273E3D01DBEE3",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-39",
      "expediente": "ESP/2026/738",
      "authority": "Ajuntament de Sabadell",
      "authorityId": null,
      "title": "L'objecte del present contracte de serveis és la prestació d'un servei de gestió consistent en la realització de tasques d'administració, taquillatge i guarda-roba a les piscines municipals de Sabadell i manteniment de l'aigua del vas de La Bassa.\nL'àmbit d'actuació del contracte inclou les instal·lacions següents:\n-Complex esportiu municipal de Olímpia\n-Piscina Municipal del Poliesportiu de Can Marcet.\n-Piscina Municipal del Parc del Nord.\n-Piscina del Complex Esportiu Municipal Sabadell Sud.\n-La Bassa.\nLa finalitat del contracte és garantir el servei de piscines d'estiu en relació amb la venta d'entrades a les taquilles de les piscines, la realització de tasques administratives pròpies de la campanya d'estiu i la\nneteja de l'aigua del vas de la Bassa, mitjançant la prestació d'un servei especialitzat i continuat. Aquest servei haurà de contribuir activament a la prestació del servei públic de les Piscines Municipals de Sabadell, vetllant pel compliment de les normativa vigent en la matèria així com del reglament municipal i actuant de manera immediata davant qualsevol incidència que es pugui produir.\nEn aquest sentit, l'empresa adjudicatària haurà de posar a disposició els mitjans personals i materials necessaris per a la prestació del contracte disposant de personal capacitat per desenvolupar les funcions pròpies del servei, així com dels recursos tècnics i organitzatius necessaris per garantir una correcta prestació del servei.\nLa descripció detallada del servei, així com la resta de requeriments amb les que caldrà executar-lo, es recullen al Plec de Prescripcions Tècniques Particulars. No obstant indicar que el servei haurà d'incloure:\n-Personal suficient destinat al conjunt de tores les instal·lacions en la totalitat del servei\n-Coordinador/a general localitzable durant tot l'horari de prestació dels serveis objecte del contracte.\n-Substitució immediata del personal destinat en la instal·lació en cas de necessita",
      "reason": "El presupuesto total sin IVA publicado alcanza o supera 70.000 €; no cumple el umbral.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/39984bab-e95e-465e-b59f-05c47000685b/300945930",
      "initialDate": "2026-11-24",
      "budgetNet": 419415.4,
      "budgetGross": null,
      "estimatedValue": 503298.48,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "419415.4",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "503298.48"
      },
      "scope": "pendiente",
      "summary": "L'objecte del present contracte de serveis és la prestació d'un servei de gestió consistent en la realització de tasques d'administració, taquillatge i guarda-roba a les piscines municipals de Sabadell i manteniment de l'aigua del vas de La Bassa.\nL'àmbit d'actuació del contracte inclou les instal·lacions següents:\n-Complex esportiu municipal de Olímpia\n-Piscina Municipal del Poliesportiu de Can Marcet.\n-Piscina Municipal del Parc del Nord.\n-Piscina del Complex Esportiu Municipal Sabadell Sud.\n-La Bassa.\nLa finalitat del contracte és garantir el servei de piscines d'estiu en relació amb la venta d'entrades a les taquilles de les piscines, la realització de tasques administratives pròpies de la campanya d'estiu i la\nneteja de l'aigua del vas de la Bassa, mitjançant la prestació d'un servei especialitzat i continuat. Aquest servei haurà de contribuir activament a la prestació del servei públic de les Piscines Municipals de Sabadell, vetllant pel compliment de les normativa vigent en la matèria així com del reglament municipal i actuant de manera immediata davant qualsevol incidència que es pugui produir.\nEn aquest sentit, l'empresa adjudicatària haurà de posar a disposició els mitjans personals i materials necessaris per a la prestació del contracte disposant de personal capacitat per desenvolupar les funcions pròpies del servei, així com dels recursos tècnics i organitzatius necessaris per garantir una correcta prestació del servei.\nLa descripció detallada del servei, així com la resta de requeriments amb les que caldrà executar-lo, es recullen al Plec de Prescripcions Tècniques Particulars. No obstant indicar que el servei haurà d'incloure:\n-Personal suficient destinat al conjunt de tores les instal·lacions en la totalitat del servei\n-Coordinador/a general localitzable durant tot l'horari de prestació dels serveis objecte del contracte.\n-Substitució immediata del personal destinat en la instal·lació en cas de necessita",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/39984bab-e95e-465e-b59f-05c47000685b/300945930"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997646; actualizado 2026-11-24T14:08:48.458+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997646",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        },
        {
          "field": "discovery",
          "document": "Datos abiertos PSCP",
          "locator": "ESP/2026/738; filtro data_publicacio_anunci 24/11/2026",
          "url": "https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json",
          "state": "verificado",
          "note": "Este campo puede reflejar una rectificación; se contrasta para las inclusiones."
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-40",
      "expediente": "CSI-2026-101",
      "authority": "Consorci Sanitari Integral",
      "authorityId": null,
      "title": "Subministrament de llicències iservei de manteniment de la plataforma InterSystems IRIS for Health",
      "reason": "La fecha DOC_CN inicial conservada es 2026-10-08; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/0a4c2ba1-9748-4682-972d-159acfdfae5e/300948861",
      "initialDate": "2026-10-08",
      "budgetNet": 210000,
      "budgetGross": null,
      "estimatedValue": 210000,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "210000",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "210000"
      },
      "scope": "pendiente",
      "summary": "Subministrament de llicències iservei de manteniment de la plataforma InterSystems IRIS for Health",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-10-08",
          "original": "DOC_CN 2026-10-08 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/0a4c2ba1-9748-4682-972d-159acfdfae5e/300948861"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/0a4c2ba1-9748-4682-972d-159acfdfae5e/300948861"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997654; actualizado 2026-11-24T14:05:57.175+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997654",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-41",
      "expediente": "2026/000034322",
      "authority": "Ajuntament de Mataró",
      "authorityId": null,
      "title": "subministrament de la subscripció on premise de les llicències FotoWare.",
      "reason": "La fecha DOC_CN inicial conservada es 2026-08-24; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/74cc2eb8-26f7-43dd-ae5b-4c6a85cff3c2/300948744",
      "initialDate": "2026-08-24",
      "budgetNet": 25519.27,
      "budgetGross": null,
      "estimatedValue": 25519.27,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "25519.27",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "25519.27"
      },
      "scope": "pendiente",
      "summary": "subministrament de la subscripció on premise de les llicències FotoWare.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-08-24",
          "original": "DOC_CN 2026-08-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/74cc2eb8-26f7-43dd-ae5b-4c6a85cff3c2/300948744"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/74cc2eb8-26f7-43dd-ae5b-4c6a85cff3c2/300948744"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-24",
          "original": "DOC_FORM 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/74cc2eb8-26f7-43dd-ae5b-4c6a85cff3c2/300948744"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997659; actualizado 2026-11-24T14:04:24.289+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997659",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-42",
      "expediente": "914787/26",
      "authority": "Àrea Metropolitana de Barcelona",
      "authorityId": null,
      "title": "Contracte administratiu de subministrament consistent en la subscripció de llicencies del programari BIMcollab",
      "reason": "Suscripciones estándar BIMcollab Zoom Pro y Nexus; no exige desarrollo a medida.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/570d7a9a-2ec6-4a26-89d0-4990beadccff/300948704",
      "initialDate": "2026-11-24",
      "budgetNet": 32793,
      "budgetGross": null,
      "estimatedValue": 32793,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "32793",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "32793"
      },
      "scope": "no",
      "summary": "Contracte administratiu de subministrament consistent en la subscripció de llicencies del programari BIMcollab",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/570d7a9a-2ec6-4a26-89d0-4990beadccff/300948704"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [
        {
          "name": "914787-26 plec administratiu.pdf",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302832984/EF1E0635F2287EBC3D59A69CD4E58ECD",
          "state": "Descargado; texto extraído. Revisión de páginas indicadas en evidencias."
        },
        {
          "name": "914787-26 plec tècnic.pdf",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302832987/98FF69252160B7565D9957764062280C",
          "state": "Descargado; texto extraído. Revisión de páginas indicadas en evidencias."
        }
      ],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997661; actualizado 2026-11-24T14:04:16.389+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997661",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        },
        {
          "field": "discovery",
          "document": "Datos abiertos PSCP",
          "locator": "914787/26; filtro data_publicacio_anunci 24/11/2026",
          "url": "https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json",
          "state": "verificado",
          "note": "Este campo puede reflejar una rectificación; se contrasta para las inclusiones."
        },
        {
          "field": "scope",
          "document": "914787-26 plec tècnic.pdf",
          "locator": "PPT pp. 1–2",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302832987/98FF69252160B7565D9957764062280C",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-43",
      "expediente": "CONMIX-0310/2026",
      "authority": "Ajuntament de Reus",
      "authorityId": "P4312500D",
      "title": "Subministrament d’un sistema de digitalització i classificació automàtica de documents de l’arxiu en paper de RRHH i d’un xatbot per l’espai laboral.",
      "reason": "Publicación inicial del 24/11, PBL sin IVA 28.181,76 € y solución IA con chatbot web e integración municipal confirmados en PPT.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/d1a0b606-81fb-462d-b1c7-4766eb3b33f6/300948441",
      "initialDate": "2026-11-24",
      "budgetNet": 28181.76,
      "budgetGross": 34099.93,
      "estimatedValue": 33818.11,
      "originalAmounts": {
        "budgetNet": "28181.76",
        "budgetGross": "34099.93",
        "estimatedValue": "33818.11"
      },
      "scope": "si",
      "summary": "Implantar dos sistemas: digitalización y clasificación automática con IA del archivo de RRHH, y asistente web con IA generativa integrado en la intranet laboral. Incluye instalación, configuración, integración, pruebas, transferencia de conocimiento y documentación; soporte en la nube durante un año.",
      "duration": "18 meses desde el día siguiente a la formalización: 6 meses de implantación y 12 de soporte en la nube.",
      "extensions": "No se prevén prórrogas. VEC incluye posibles modificaciones del 20 % (5.636,35 €).",
      "payment": "Implantación de cada sistema tras acta de recepción conforme. Soporte y mantenimiento en la nube: trimestral a servicios prestados. Factura electrónica. PPT §18, p. 35.",
      "deadline": {
        "original": "2026-12-09T22:59:00.000Z (JSON oficial)",
        "local": "2026-12-09T23:59",
        "timezone": "UTC original; conversión a Europe/Madrid (CET, UTC+1)",
        "platform": "PSCP — presentación telemática",
        "url": "https://contractaciopublica.cat/ca/detall-publicacio/d1a0b606-81fb-462d-b1c7-4766eb3b33f6/300948441"
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-24",
          "original": "2026-11-24T11:30:06.617Z",
          "timezone": "UTC (Z explícita en JSON oficial)",
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/d1a0b606-81fb-462d-b1c7-4766eb3b33f6/300948441"
        }
      ],
      "lots": [],
      "criteria": [
        {
          "name": "Sistema de digitalización y clasificación",
          "points": 67,
          "type": "automatico",
          "calculation": "Pi = Pmax × (IMax − Ov) / (IMax − Om). IMax del componente: 18798.5 € sin IVA. Redondeo a dos decimales.",
          "evidence": "PCAP H, p. 13"
        },
        {
          "name": "Asistente virtual web / chatbot",
          "points": 13,
          "type": "automatico",
          "calculation": "Pi = Pmax × (IMax − Ov) / (IMax − Om). IMax del componente: 3759.7 € sin IVA. Redondeo a dos decimales.",
          "evidence": "PCAP H, p. 13"
        },
        {
          "name": "Soporte y mantenimiento cloud",
          "points": 20,
          "type": "automatico",
          "calculation": "Pi = Pmax × (IMax − Ov) / (IMax − Om). IMax del componente: 5623.56 € sin IVA. Redondeo a dos decimales.",
          "evidence": "PCAP H, p. 13"
        }
      ],
      "priceFormula": "Pi = Pmax × (IMax − Ov) / (IMax − Om)",
      "variables": "Pi: puntuación; Pmax: máximo del criterio; IMax: importe máximo; Ov: oferta valorada; Om: oferta más económica. El PCAP denomina Om y Ov «oferta total», aunque divide los puntos en tres componentes.",
      "formulaCaveat": "Debe aclararse la aplicación por componente frente a la expresión «oferta total». Si Om = IMax el denominador es cero; el pliego no resuelve este supuesto. No se inventa una regla.",
      "abnormality": [
        "Se evalúa el precio global, suma de todos los componentes (PCAP I, p. 15).",
        "Una oferta: más del 25 % por debajo del PBL. Dos: más del 20 % inferior a la otra.",
        "Tres: más del 10 % por debajo de la media; excluir del cálculo la más alta si supera la media en más del 10 %.",
        "Cuatro o más: más del 10 % por debajo de la media. Recalcular sin las ofertas más del 10 % superiores a la media; si quedan menos de tres, utilizar las tres de menor cuantía.",
        "Remisión al trámite previsto legalmente. No se ha identificado en esta cláusula un plazo propio de justificación."
      ],
      "documents": [
        {
          "name": "PCAP dilignciat.pdf",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302831738/E999FA2A65356B7BF6DAA741DECA3B64",
          "state": "Descargado; texto extraído. Revisión de páginas indicadas en evidencias."
        },
        {
          "name": "Plec prescripcions tècniques dilig.pdf",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302831740/26E0714757E8ACC66A0232185C227FD5",
          "state": "Descargado; texto extraído. Revisión de páginas indicadas en evidencias."
        }
      ],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997668; actualizado 2026-11-24T14:03:29.549+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997668",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        },
        {
          "field": "discovery",
          "document": "Datos abiertos PSCP",
          "locator": "CONMIX-0310/2026; filtro data_publicacio_anunci 24/11/2026",
          "url": "https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json",
          "state": "verificado",
          "note": "Este campo puede reflejar una rectificación; se contrasta para las inclusiones."
        },
        {
          "field": "initialDate",
          "document": "JSON oficial PSCP",
          "locator": "dataPublicacioReal; fase anuncio de licitación, contrastado con navegador",
          "url": "https://contractaciopublica.cat/portal-api/documents-publicacio/json-xifrat/300948441/hBTKC8KTNnUwGug9R7S-GeZYax7QY8pzYoat6u-Ef2ToNtyLvgdwk4mgBkcgQzSk7xmklNudAVYn6_GSOpegnZ2-x_rOSuQRvqN0tq1Uf1gofk_LxHbgI9TKu_FMtsAwfJt0Kxkl1CTj95jjkm3YlPeK-VELLgMDRUiVyFVsLoHaOFpJ-ImIQNjbpUWiREZQ0U8R3SxtzhibH9FVS9kdMsvrccfJx4q74G5mxcT6tNQsPYjBs5P5jpRvnAN3qL1HAukJg-dR3MzSL9dZrDmCsx-3cuFBlLrLLbVmeDJfmxOG2bO0sLI8QQ7YC1Ul6cLFrspqQ4LuN1F7x1qXH-s45g==",
          "state": "verificado"
        },
        {
          "field": "budgetNet",
          "document": "PCAP dilignciat.pdf",
          "locator": "B.2–B.3, pp. 5–6",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302831738/E999FA2A65356B7BF6DAA741DECA3B64",
          "state": "verificado"
        },
        {
          "field": "scope",
          "document": "Plec prescripcions tècniques dilig.pdf",
          "locator": "Objeto y requisitos; pp. 1–9, perfiles de implantación §19",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302831740/26E0714757E8ACC66A0232185C227FD5",
          "state": "verificado"
        },
        {
          "field": "duration",
          "document": "PCAP",
          "locator": "G, p. 9",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302831738/E999FA2A65356B7BF6DAA741DECA3B64",
          "state": "verificado"
        },
        {
          "field": "criteria",
          "document": "PCAP",
          "locator": "H, p. 13; fórmula revisada visualmente",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302831738/E999FA2A65356B7BF6DAA741DECA3B64",
          "state": "verificado"
        },
        {
          "field": "abnormality",
          "document": "PCAP",
          "locator": "I, p. 15",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302831738/E999FA2A65356B7BF6DAA741DECA3B64",
          "state": "verificado"
        },
        {
          "field": "payment",
          "document": "PPT",
          "locator": "§18, p. 35",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302831740/26E0714757E8ACC66A0232185C227FD5",
          "state": "verificado"
        },
        {
          "field": "deadline",
          "document": "PSCP JSON y navegador",
          "locator": "Termini de presentació: 09/12/2026 23:59 CET",
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/d1a0b606-81fb-462d-b1c7-4766eb3b33f6/300948441",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "Aplicación por componente de la fórmula y tratamiento del denominador cero pendientes de aclaración."
      ],
      "version": "Anuncio de licitación y pliegos iniciales descargados 02/12/2026; no se observó rectificación en la consulta. Véanse hashes y registro PDF.",
      "status": "incluido"
    },
    {
      "id": "recheck-ag-44",
      "expediente": "006_26001948",
      "authority": "Institut de Cultura de Barcelona",
      "authorityId": null,
      "title": "L’objecte del contracte és el lloguer de material d’infraestructura, equips d’il·luminació, així com el transport, muntatge, assistència tècnica i desmuntatge dels mateixos per al desenvolupament dels diferents actes que organitza el Reial Monestir de Santa Maria de Pedralbes.",
      "reason": "Alquiler de material e iluminación para actos; «desenvolupament» se refiere a los eventos, no a software.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/4b3adbc2-52d4-459d-b958-2bdee00692d0/300948436",
      "initialDate": "2026-11-24",
      "budgetNet": 26677,
      "budgetGross": null,
      "estimatedValue": 44017.05,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "26677",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "44017.05"
      },
      "scope": "no",
      "summary": "L’objecte del contracte és el lloguer de material d’infraestructura, equips d’il·luminació, així com el transport, muntatge, assistència tècnica i desmuntatge dels mateixos per al desenvolupament dels diferents actes que organitza el Reial Monestir de Santa Maria de Pedralbes.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/4b3adbc2-52d4-459d-b958-2bdee00692d0/300948436"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997669; actualizado 2026-11-24T14:03:25.931+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997669",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        },
        {
          "field": "discovery",
          "document": "Datos abiertos PSCP",
          "locator": "006_26001948; filtro data_publicacio_anunci 24/11/2026",
          "url": "https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json",
          "state": "verificado",
          "note": "Este campo puede reflejar una rectificación; se contrasta para las inclusiones."
        },
        {
          "field": "scope",
          "document": "Objeto oficial PSCP",
          "locator": "objecte_contracte",
          "url": "https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-45",
      "expediente": "LA10255",
      "authority": "Aigües de Mataró, SA",
      "authorityId": null,
      "title": "L'objecte d'aquest Plec consisteix en establir els pactes i condicions definidors dels drets i obligacions que regeixen la preparació, adjudicació, desenvolupament, efectes i extinció del contracte del servei analític de suport al laboratori d'Aigües de Mataró SA, laboratori municipal.",
      "reason": "El presupuesto total sin IVA publicado alcanza o supera 70.000 €; no cumple el umbral.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/8dea00ad-6b22-491e-9f20-4db9906c69eb/300948245",
      "initialDate": "2026-11-24",
      "budgetNet": 145873,
      "budgetGross": null,
      "estimatedValue": 291746,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "145873",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "291746"
      },
      "scope": "pendiente",
      "summary": "L'objecte d'aquest Plec consisteix en establir els pactes i condicions definidors dels drets i obligacions que regeixen la preparació, adjudicació, desenvolupament, efectes i extinció del contracte del servei analític de suport al laboratori d'Aigües de Mataró SA, laboratori municipal.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/8dea00ad-6b22-491e-9f20-4db9906c69eb/300948245"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997672; actualizado 2026-11-24T14:03:09.902+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997672",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        },
        {
          "field": "discovery",
          "document": "Datos abiertos PSCP",
          "locator": "LA10255; filtro data_publicacio_anunci 24/11/2026",
          "url": "https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json",
          "state": "verificado",
          "note": "Este campo puede reflejar una rectificación; se contrasta para las inclusiones."
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-46",
      "expediente": "PR-2027-50",
      "authority": "Departament de la Presidència",
      "authorityId": null,
      "title": "Servei de prestació de treballs tècnics de gestió documental especialitzat per anonimitzar dades personals i/o identificatives de documents (resolucions i comunicacions substitutives en matèria de dret d'accés) que s'han de publicar al Portal de la transparència de la Generalitat de Catalunya",
      "reason": "Servicio humano de gestión documental: anonimización y accesibilidad de PDF, sin desarrollo de software ni IA exigidos.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/c95c7518-40bc-4aed-bf2d-e391ddb591e5/300948211",
      "initialDate": "2026-11-24",
      "budgetNet": 14235.8,
      "budgetGross": null,
      "estimatedValue": 51248.88,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "14235.8",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "51248.88"
      },
      "scope": "no",
      "summary": "Servei de prestació de treballs tècnics de gestió documental especialitzat per anonimitzar dades personals i/o identificatives de documents (resolucions i comunicacions substitutives en matèria de dret d'accés) que s'han de publicar al Portal de la transparència de la Generalitat de Catalunya",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/c95c7518-40bc-4aed-bf2d-e391ddb591e5/300948211"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [
        {
          "name": "50_PCAP_S.pdf",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302830660/6B2C90BA15F109504C0E200EBCD0DB33",
          "state": "Descargado; texto extraído. Revisión de páginas indicadas en evidencias."
        },
        {
          "name": "50_PPT_S.pdf",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302830661/57A93D3C8158601B092856C472D42A09",
          "state": "Descargado; texto extraído. Revisión de páginas indicadas en evidencias."
        }
      ],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997673; actualizado 2026-11-24T14:03:06.175+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_2.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997673",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        },
        {
          "field": "discovery",
          "document": "Datos abiertos PSCP",
          "locator": "PR-2027-50; filtro data_publicacio_anunci 24/11/2026",
          "url": "https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json",
          "state": "verificado",
          "note": "Este campo puede reflejar una rectificación; se contrasta para las inclusiones."
        },
        {
          "field": "scope",
          "document": "50_PPT_S.pdf",
          "locator": "PPT pp. 1–4",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302830661/57A93D3C8158601B092856C472D42A09",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-47",
      "expediente": "117-2025",
      "authority": "Canal de Isabel II, S.A.",
      "authorityId": null,
      "title": "Suministro para la suscripción de licencias de los productos de la suite infoworks para modelado de redes de abastecimiento y saneamiento de Canal de Isabel II, S.A., M.P.",
      "reason": "La fecha DOC_CN inicial conservada es 2025-09-15; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contratos-publicos.comunidad.madrid/contrato-publico/suministro-suscripcion-licencias-productos-suite-infoworks-modelado-redes",
      "initialDate": "2025-09-15",
      "budgetNet": 772940,
      "budgetGross": null,
      "estimatedValue": 772940,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "772940",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "772940"
      },
      "scope": "pendiente",
      "summary": "Suministro para la suscripción de licencias de los productos de la suite infoworks para modelado de redes de abastecimiento y saneamiento de Canal de Isabel II, S.A., M.P.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2025-09-15",
          "original": "DOC_CN 2025-09-15 — Perfil del contratante",
          "timezone": null,
          "url": "https://contratos-publicos.comunidad.madrid/contrato-publico/suministro-suscripcion-licencias-productos-suite-infoworks-modelado-redes"
        },
        {
          "kind": "licitacion",
          "date": "2025-09-15",
          "original": "DOC_CN 2025-09-15 — DOUE",
          "timezone": null,
          "url": "https://contratos-publicos.comunidad.madrid/contrato-publico/suministro-suscripcion-licencias-productos-suite-infoworks-modelado-redes"
        },
        {
          "kind": "licitacion",
          "date": "2025-09-15",
          "original": "DOC_CN 2025-09-15 — Perfil del contratante",
          "timezone": null,
          "url": "https://contratos-publicos.comunidad.madrid/contrato-publico/suministro-suscripcion-licencias-productos-suite-infoworks-modelado-redes"
        },
        {
          "kind": "rectificacion",
          "date": "2025-09-24",
          "original": "DOC_CN 2025-09-24 — BOCM",
          "timezone": null,
          "url": "https://contratos-publicos.comunidad.madrid/contrato-publico/suministro-suscripcion-licencias-productos-suite-infoworks-modelado-redes"
        },
        {
          "kind": "licitacion",
          "date": "2025-09-15",
          "original": "DOC_CN 2025-09-15 — PCPCM – Perfil contratante",
          "timezone": null,
          "url": "https://contratos-publicos.comunidad.madrid/contrato-publico/suministro-suscripcion-licencias-productos-suite-infoworks-modelado-redes"
        },
        {
          "kind": "licitacion",
          "date": "2025-09-15",
          "original": "DOC_CN 2025-09-15 — Perfil del contratante",
          "timezone": null,
          "url": "https://contratos-publicos.comunidad.madrid/contrato-publico/suministro-suscripcion-licencias-productos-suite-infoworks-modelado-redes"
        },
        {
          "kind": "desconocido",
          "date": "2026-06-19",
          "original": "RENUNCIA 2026-06-19 — PCPCM – Perfil contratante",
          "timezone": null,
          "url": "https://contratos-publicos.comunidad.madrid/contrato-publico/suministro-suscripcion-licencias-productos-suite-infoworks-modelado-redes"
        },
        {
          "kind": "desconocido",
          "date": "2026-06-19",
          "original": "RENUNCIA 2026-06-19 — Perfil del contratante",
          "timezone": null,
          "url": "https://contratos-publicos.comunidad.madrid/contrato-publico/suministro-suscripcion-licencias-productos-suite-infoworks-modelado-redes"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-10-13",
          "original": "DOC_CAN_ADJ 2026-10-13 — PCPCM – Perfil contratante",
          "timezone": null,
          "url": "https://contratos-publicos.comunidad.madrid/contrato-publico/suministro-suscripcion-licencias-productos-suite-infoworks-modelado-redes"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-10-13",
          "original": "DOC_CAN_ADJ 2026-10-13 — Perfil del contratante",
          "timezone": null,
          "url": "https://contratos-publicos.comunidad.madrid/contrato-publico/suministro-suscripcion-licencias-productos-suite-infoworks-modelado-redes"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-23",
          "original": "DOC_FORM 2026-11-23 — Perfil del contratante",
          "timezone": null,
          "url": "https://contratos-publicos.comunidad.madrid/contrato-publico/suministro-suscripcion-licencias-productos-suite-infoworks-modelado-redes"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-24",
          "original": "DOC_FORM 2026-11-24 — DOUE",
          "timezone": null,
          "url": "https://contratos-publicos.comunidad.madrid/contrato-publico/suministro-suscripcion-licencias-productos-suite-infoworks-modelado-redes"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/17989627; actualizado 2026-11-24T13:41:32.932+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/17989627",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-48",
      "expediente": "10/2026",
      "authority": "DonostiaTIK-Gerente",
      "authorityId": null,
      "title": "Suministro para la suscripción anual de los productos software AUTODESK del Ayuntamiento de San Sebastián y demás entidades municipales",
      "reason": "La fecha DOC_CN inicial conservada es 2026-11-02; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso755170/es_doc/index.html",
      "initialDate": "2026-11-02",
      "budgetNet": 66115.7,
      "budgetGross": null,
      "estimatedValue": 132231.4,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "66115.7",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "132231.4"
      },
      "scope": "pendiente",
      "summary": "Suministro para la suscripción anual de los productos software AUTODESK del Ayuntamiento de San Sebastián y demás entidades municipales",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-02",
          "original": "DOC_CN 2026-11-02 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso755170/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-18",
          "original": "DOC_CN 2026-11-18 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso755170/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso755170/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20825462; actualizado 2026-11-24T13:27:40.928+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20825462",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-49",
      "expediente": "2026-061155",
      "authority": "Ayuntamiento de Bilbao-Concejal Delegado de Contratación",
      "authorityId": null,
      "title": "Desarrollo del Programa Talleres Educativos de Prevención de Adicciones en los centros educativos de Bilbao",
      "reason": "La fecha DOC_CN inicial conservada es 2026-11-06; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso755590/es_doc/index.html",
      "initialDate": "2026-11-06",
      "budgetNet": 193488,
      "budgetGross": null,
      "estimatedValue": 314418,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "193488",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "314418"
      },
      "scope": "pendiente",
      "summary": "Desarrollo del Programa Talleres Educativos de Prevención de Adicciones en los centros educativos de Bilbao",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-06",
          "original": "DOC_CN 2026-11-06 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso755590/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-23",
          "original": "DOC_CN 2026-11-23 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso755590/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-23",
          "original": "DOC_CN 2026-11-23 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso755590/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso755590/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20858459; actualizado 2026-11-24T13:27:35.065+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20858459",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-50",
      "expediente": "26/085",
      "authority": "Metro Bilbao, S.A.-Consejo de Administración",
      "authorityId": null,
      "title": "Asistencia técnica para el desarrollo, seguimiento y evaluación del VIII Plan de Igualdad 2027-2030.",
      "reason": "La fecha DOC_CN inicial conservada es 2026-10-29; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso754747/es_doc/index.html",
      "initialDate": "2026-10-29",
      "budgetNet": 38500,
      "budgetGross": null,
      "estimatedValue": 38500,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "38500",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "38500"
      },
      "scope": "pendiente",
      "summary": "Asistencia técnica para el desarrollo, seguimiento y evaluación del VIII Plan de Igualdad 2027-2030.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-10-29",
          "original": "DOC_CN 2026-10-29 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso754747/es_doc/index.html"
        },
        {
          "kind": "licitacion",
          "date": "2026-10-29",
          "original": "DOC_CN 2026-10-29 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso754747/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso754747/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-30",
          "original": "DOC_CN 2026-11-30 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso754747/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261201_030043.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20805523; actualizado 2026-11-30T13:12:19.917+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261201_030043.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20805523",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-51",
      "expediente": "B089-2026-00009",
      "authority": "Ayuntamiento de Urduliz-Alcalde",
      "authorityId": null,
      "title": "Contrato de servicio de cine digital de Urduliz",
      "reason": "La fecha DOC_CN inicial conservada es 2026-09-02; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3621028/es_doc/index.html",
      "initialDate": "2026-09-02",
      "budgetNet": 118750,
      "budgetGross": null,
      "estimatedValue": 193750,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "118750",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "193750"
      },
      "scope": "pendiente",
      "summary": "Contrato de servicio de cine digital de Urduliz",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-09-02",
          "original": "DOC_CN 2026-09-02 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3621028/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-09-18",
          "original": "DOC_CN 2026-09-18 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3621028/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-09-18",
          "original": "DOC_CN 2026-09-18 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3621028/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-09-23",
          "original": "DOC_CN 2026-09-23 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3621028/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-09-25",
          "original": "DOC_CN 2026-09-25 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3621028/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-10-21",
          "original": "DOC_CN 2026-10-21 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3621028/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-14",
          "original": "DOC_CN 2026-11-14 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3621028/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-14",
          "original": "DOC_CN 2026-11-14 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3621028/es_doc/index.html"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-17",
          "original": "DOC_CAN_ADJ 2026-11-17 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3621028/es_doc/index.html"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-24",
          "original": "DOC_FORM 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3621028/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20463529; actualizado 2026-11-24T13:27:32.425+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20463529",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-52",
      "expediente": "33/2026",
      "authority": "Aguas Municipales de Vitoria-Gasteiz, S.A.U. -Consejo de Administración",
      "authorityId": null,
      "title": "Servicios de soporte y mantenimiento Forticare premium y otros servicios de suscripción para el hardware y software de los equipos de comunicaciones y seguridad Fortinet propiedad de AMVISA",
      "reason": "La fecha DOC_CN inicial conservada es 2026-11-11; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso762098/es_doc/index.html",
      "initialDate": "2026-11-11",
      "budgetNet": 35050,
      "budgetGross": null,
      "estimatedValue": 77110,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "35050",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "77110"
      },
      "scope": "pendiente",
      "summary": "Servicios de soporte y mantenimiento Forticare premium y otros servicios de suscripción para el hardware y software de los equipos de comunicaciones y seguridad Fortinet propiedad de AMVISA",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-11",
          "original": "DOC_CN 2026-11-11 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso762098/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso762098/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-26",
          "original": "DOC_CN 2026-11-26 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso762098/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-30",
          "original": "DOC_CN 2026-11-30 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso762098/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261201_030043.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20891246; actualizado 2026-11-30T13:12:19.969+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261201_030043.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20891246",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-53",
      "expediente": "2024.10.SDA.037",
      "authority": "Grupo Euskal Irrati Telebista-Director/a Gerente EITB",
      "authorityId": null,
      "title": "Suministro Licencias Backup Exec",
      "reason": "Falta contrastar el alcance y/o la publicación inicial y los importes con los documentos del perfil.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso752952/es_doc/index.html",
      "initialDate": null,
      "budgetNet": 5500,
      "budgetGross": null,
      "estimatedValue": 5500,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "5500",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "5500"
      },
      "scope": "pendiente",
      "summary": "Suministro Licencias Backup Exec",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "desconocido",
          "date": "2026-11-24",
          "original": "DOC_FORM 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso752952/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997698; actualizado 2026-11-24T13:27:30.115+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997698",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "pendiente"
    },
    {
      "id": "recheck-ag-54",
      "expediente": "2026IK200012",
      "authority": "Ayuntamiento de Zarautz-Alcalde",
      "authorityId": null,
      "title": "Desarrollar el servicio de intervención socioeducativa y psicosocial en el municipio de Zarautz",
      "reason": "La fecha DOC_CN inicial conservada es 2026-07-09; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso725823/es_doc/index.html",
      "initialDate": "2026-07-09",
      "budgetNet": 180000,
      "budgetGross": null,
      "estimatedValue": 720000,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "180000",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "720000"
      },
      "scope": "pendiente",
      "summary": "Desarrollar el servicio de intervención socioeducativa y psicosocial en el municipio de Zarautz",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-07-09",
          "original": "DOC_CN 2026-07-09 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso725823/es_doc/index.html"
        },
        {
          "kind": "licitacion",
          "date": "2026-07-09",
          "original": "DOC_CN 2026-07-09 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso725823/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-07-25",
          "original": "DOC_CN 2026-07-25 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso725823/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-08-10",
          "original": "DOC_CN 2026-08-10 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso725823/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-08-20",
          "original": "DOC_CN 2026-08-20 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso725823/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso725823/es_doc/index.html"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso725823/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20018833; actualizado 2026-11-24T13:27:29.775+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20018833",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-55",
      "expediente": "EJIE-2026-118",
      "authority": "EJIE, S.A. - Sociedad Informática del Gobierno Vasco-Director General, Presidente, Vicepresidente del Consejo de Administración o Consejo de Administraci",
      "authorityId": null,
      "title": "Mantenimiento licencias Visual COBOL y COBOL Server 2027",
      "reason": "La fecha DOC_CN inicial conservada es 2026-09-18; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso742767/es_doc/index.html",
      "initialDate": "2026-09-18",
      "budgetNet": 58620.04,
      "budgetGross": null,
      "estimatedValue": 58620.04,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "58620.04",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "58620.04"
      },
      "scope": "pendiente",
      "summary": "Mantenimiento licencias Visual COBOL y COBOL Server 2027",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-09-18",
          "original": "DOC_CN 2026-09-18 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso742767/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-10-01",
          "original": "DOC_CN 2026-10-01 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso742767/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-10-08",
          "original": "DOC_CN 2026-10-08 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso742767/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-10-14",
          "original": "DOC_CN 2026-10-14 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso742767/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-10-21",
          "original": "DOC_CN 2026-10-21 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso742767/es_doc/index.html"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-24",
          "original": "DOC_FORM 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso742767/es_doc/index.html"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso742767/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20463743; actualizado 2026-11-24T13:27:28.558+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20463743",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-56",
      "expediente": "2026KOES0034",
      "authority": "IZFE - Sociedad Foral de Servicios Informáticos-Dirección General",
      "authorityId": null,
      "title": "Licencias Dynatrace, soporte y mantenimiento",
      "reason": "La fecha DOC_CN inicial conservada es 2026-10-28; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso753577/es_doc/index.html",
      "initialDate": "2026-10-28",
      "budgetNet": 150000,
      "budgetGross": null,
      "estimatedValue": 150000,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "150000",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "150000"
      },
      "scope": "pendiente",
      "summary": "Licencias Dynatrace, soporte y mantenimiento",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-10-28",
          "original": "DOC_CN 2026-10-28 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso753577/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-20",
          "original": "DOC_CN 2026-11-20 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso753577/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-20",
          "original": "DOC_CN 2026-11-20 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso753577/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-20",
          "original": "DOC_CN 2026-11-20 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso753577/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso753577/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20800319; actualizado 2026-11-24T13:27:25.421+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20800319",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-57",
      "expediente": "09/2026",
      "authority": "DonostiaTIK-Gerente",
      "authorityId": null,
      "title": "Suministro de licencias SQL Server para DonostiaTIK del Ayuntamiento de Donostia/ San Sebastián",
      "reason": "La fecha DOC_CN inicial conservada es 2026-08-31; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso739239/es_doc/index.html",
      "initialDate": "2026-08-31",
      "budgetNet": 29749.47,
      "budgetGross": null,
      "estimatedValue": 29749.47,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "29749.47",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "29749.47"
      },
      "scope": "pendiente",
      "summary": "Suministro de licencias SQL Server para DonostiaTIK del Ayuntamiento de Donostia/ San Sebastián",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-08-31",
          "original": "DOC_CN 2026-08-31 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso739239/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-09-16",
          "original": "DOC_CN 2026-09-16 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso739239/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-09-24",
          "original": "DOC_CN 2026-09-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso739239/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-09-30",
          "original": "DOC_CN 2026-09-30 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso739239/es_doc/index.html"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso739239/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20438566; actualizado 2026-11-24T13:27:21.450+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20438566",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-58",
      "expediente": "PcPG/2026/829082",
      "authority": "Concello de Nigrán",
      "authorityId": null,
      "title": "Suministro de equipación informático para adaptación al sistema operativo Windows 11",
      "reason": "La fecha DOC_CN inicial conservada es 2026-09-09; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratosdegalicia.gal/licitacion?N=829082",
      "initialDate": "2026-09-09",
      "budgetNet": 54716.19,
      "budgetGross": null,
      "estimatedValue": 45220,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "54716.19",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "45220"
      },
      "scope": "pendiente",
      "summary": "Suministro de equipación informático para adaptación al sistema operativo Windows 11",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-09-09",
          "original": "DOC_CN 2026-09-09 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratosdegalicia.gal/licitacion?N=829082"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratosdegalicia.gal/licitacion?N=829082"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20542823; actualizado 2026-11-24T12:11:39.612+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20542823",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-59",
      "expediente": "12720/2026",
      "authority": "Ajuntament del Prat de Llobregat",
      "authorityId": null,
      "title": "Servei per a la Gestió i el Desenvolupament del projecte Cultural La Capsa",
      "reason": "La fecha DOC_CN inicial conservada es 2026-06-17; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/d100cf0b-7eee-477f-9b7e-d7f0c3d84607/300948657",
      "initialDate": "2026-06-17",
      "budgetNet": 978484.32,
      "budgetGross": null,
      "estimatedValue": 2369364.07,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "978484.32",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "2369364.07"
      },
      "scope": "pendiente",
      "summary": "Servei per a la Gestió i el Desenvolupament del projecte Cultural La Capsa",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-06-17",
          "original": "DOC_CN 2026-06-17 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/d100cf0b-7eee-477f-9b7e-d7f0c3d84607/300948657"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/d100cf0b-7eee-477f-9b7e-d7f0c3d84607/300948657"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/19889918; actualizado 2026-11-24T12:11:38.480+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/19889918",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-60",
      "expediente": "002_26000121",
      "authority": "Institut Municipal Barcelona Innovació i Tecnologia",
      "authorityId": null,
      "title": "Evolució i renovació i manteniment i explotació de l’actual plataforma multicanal d’atenció ciutadana (PMAC) de l’Ajuntament de Barcelona, amb mesures de contractació pública sostenible",
      "reason": "El presupuesto total sin IVA publicado alcanza o supera 70.000 €; no cumple el umbral.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/0a72d56f-60e7-4606-856f-c285496f1770/300948426",
      "initialDate": "2026-11-24",
      "budgetNet": 4212936.81,
      "budgetGross": null,
      "estimatedValue": 5808242.36,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "4212936.81",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "5808242.36"
      },
      "scope": "pendiente",
      "summary": "Evolució i renovació i manteniment i explotació de l’actual plataforma multicanal d’atenció ciutadana (PMAC) de l’Ajuntament de Barcelona, amb mesures de contractació pública sostenible",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/0a72d56f-60e7-4606-856f-c285496f1770/300948426"
        },
        {
          "kind": "licitacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — DOUE",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/0a72d56f-60e7-4606-856f-c285496f1770/300948426"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997715; actualizado 2026-11-24T12:09:59.172+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997715",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        },
        {
          "field": "discovery",
          "document": "Datos abiertos PSCP",
          "locator": "002_26000121; filtro data_publicacio_anunci 24/11/2026",
          "url": "https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json",
          "state": "verificado",
          "note": "Este campo puede reflejar una rectificación; se contrasta para las inclusiones."
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-61",
      "expediente": "2026/83",
      "authority": "Universitat de Barcelona",
      "authorityId": null,
      "title": "Subministrament d’equips informàtics portàtils per al PTGAS i PDI de la Universitat de Barcelona i serveis associats, d’acord a les característiques tècniques recollides en el plec de prescripcions tècniques (des d’ara PPT).\nEn aquesta contractació es sol·liciten 1.472 unitats mínimes d’equips informàtics portàtils.",
      "reason": "La fecha DOC_CN inicial conservada es 2026-09-01; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/338c8587-93d9-4c42-94ae-e848e37dacbd/300948528",
      "initialDate": "2026-09-01",
      "budgetNet": 2743530,
      "budgetGross": null,
      "estimatedValue": 2743530,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "2743530",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "2743530"
      },
      "scope": "pendiente",
      "summary": "Subministrament d’equips informàtics portàtils per al PTGAS i PDI de la Universitat de Barcelona i serveis associats, d’acord a les característiques tècniques recollides en el plec de prescripcions tècniques (des d’ara PPT).\nEn aquesta contractació es sol·liciten 1.472 unitats mínimes d’equips informàtics portàtils.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-09-01",
          "original": "DOC_CN 2026-09-01 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/338c8587-93d9-4c42-94ae-e848e37dacbd/300948528"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-10-28",
          "original": "DOC_CAN_ADJ 2026-10-28 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/338c8587-93d9-4c42-94ae-e848e37dacbd/300948528"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-24",
          "original": "DOC_FORM 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/338c8587-93d9-4c42-94ae-e848e37dacbd/300948528"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-24",
          "original": "DOC_FORM 2026-11-24 — DOUE",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/338c8587-93d9-4c42-94ae-e848e37dacbd/300948528"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20801946; actualizado 2026-11-24T12:07:01.366+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20801946",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-62",
      "expediente": "SER_OBE_2026_0007",
      "authority": "Ajuntament de Lleida",
      "authorityId": null,
      "title": "La contractació d’un servei comunitari per a la dinamització dels barris de la ciutat, que preferentment, es durà a terme en els barris en els quals es desenvolupa el projecte Barris Vius: La Mariola, Mangraners i Clot de les Granotes i Centre Històric.\n\nPer dur a terme aquest servei caldrà adscriure a l’execució del contracte un mínim de tres professionals especialitzats en la matèria per als programes descrits en aquest objecte, amb perfil d’educadors/es socials i/o en el camp de les humanitats i coordinats amb la figura d’un coordinador amb dedicació parcial. En el Plec de Prescripcions Tècniques es detalla el perfil d’aquests professionals.",
      "reason": "La fecha DOC_CN inicial conservada es 2026-08-04; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/82bd3c2b-c0b2-4cd5-afdc-dd98992ee6d2/300948391",
      "initialDate": "2026-08-04",
      "budgetNet": 122281.15,
      "budgetGross": null,
      "estimatedValue": 383208.96,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "122281.15",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "383208.96"
      },
      "scope": "pendiente",
      "summary": "La contractació d’un servei comunitari per a la dinamització dels barris de la ciutat, que preferentment, es durà a terme en els barris en els quals es desenvolupa el projecte Barris Vius: La Mariola, Mangraners i Clot de les Granotes i Centre Històric.\n\nPer dur a terme aquest servei caldrà adscriure a l’execució del contracte un mínim de tres professionals especialitzats en la matèria per als programes descrits en aquest objecte, amb perfil d’educadors/es socials i/o en el camp de les humanitats i coordinats amb la figura d’un coordinador amb dedicació parcial. En el Plec de Prescripcions Tècniques es detalla el perfil d’aquests professionals.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-08-04",
          "original": "DOC_CN 2026-08-04 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/82bd3c2b-c0b2-4cd5-afdc-dd98992ee6d2/300948391"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/82bd3c2b-c0b2-4cd5-afdc-dd98992ee6d2/300948391"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20251593; actualizado 2026-11-24T12:04:26.444+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20251593",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-63",
      "expediente": "2611MS04",
      "authority": "Corporació Catalana de Mitjans Audiovisuals, SA (CCMA, SA)",
      "authorityId": null,
      "title": "Renovar per un any més la subscripció de les llicències de RedHat actuals. * 17 Red Hat Enterprise Linux Server, Standard (Physical or Virtual Nodes) * 1 Red Hat JBoss Enterprise Application Platform, 16-Core Standard",
      "reason": "Renovación de suscripciones Red Hat; no exige desarrollo a medida.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/4f2c6e23-791f-4bcb-abf9-fda32fbc0089/300947898",
      "initialDate": "2026-11-24",
      "budgetNet": 22000,
      "budgetGross": null,
      "estimatedValue": 22000,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "22000",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "22000"
      },
      "scope": "no",
      "summary": "Renovar per un any més la subscripció de les llicències de RedHat actuals. * 17 Red Hat Enterprise Linux Server, Standard (Physical or Virtual Nodes) * 1 Red Hat JBoss Enterprise Application Platform, 16-Core Standard",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/4f2c6e23-791f-4bcb-abf9-fda32fbc0089/300947898"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [
        {
          "name": "PCA QC 2611MS04.pdf",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302829724/7FAD866EDDC8DBBACBE3752C26E01977",
          "state": "Descargado; texto extraído. Revisión de páginas indicadas en evidencias."
        },
        {
          "name": "PPT 2611MS04.pdf",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302829725/925E93E27BC2C1A81C6AF6B604672CAA",
          "state": "Descargado; texto extraído. Revisión de páginas indicadas en evidencias."
        }
      ],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997733; actualizado 2026-11-24T12:03:10.102+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997733",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        },
        {
          "field": "discovery",
          "document": "Datos abiertos PSCP",
          "locator": "2611MS04; filtro data_publicacio_anunci 24/11/2026",
          "url": "https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json",
          "state": "verificado",
          "note": "Este campo puede reflejar una rectificación; se contrasta para las inclusiones."
        },
        {
          "field": "scope",
          "document": "PPT 2611MS04.pdf",
          "locator": "PPT p. 1",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302829725/925E93E27BC2C1A81C6AF6B604672CAA",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-64",
      "expediente": "006_26001719",
      "authority": "Institut de Cultura de Barcelona",
      "authorityId": "P5890006I",
      "title": "Contracte de servei d’oficina tècnica especialitzada en la planificació, coordinació i seguiment de projectes web, aplicacions i altres serveis digitals adreçats a la ciutadania, i suport a la definició de solucions tecnològiques en l’àmbit digital, amb mesures de contractació pública sostenible",
      "reason": "Publicación inicial del 24/11 y PBL sin IVA 57.953,80 €. Incluido por relación directa con proyectos web: consultoría técnica y definición de soluciones; no es un encargo de programación directa.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/11d02b68-ffda-455e-9986-2ff66b62ef0f/300946888",
      "initialDate": "2026-11-24",
      "budgetNet": 57953.8,
      "budgetGross": 70124.1,
      "estimatedValue": 278178.24,
      "originalAmounts": {
        "budgetNet": "57953.8",
        "budgetGross": "70124.1",
        "estimatedValue": "278178.24"
      },
      "scope": "si",
      "summary": "Oficina técnica para planificar, coordinar y seguir proyectos web, aplicaciones y servicios digitales de ICUB. Analiza necesidades y requisitos, define soluciones, arquitectura e integración y valida la calidad técnica. Entrega informes, documentación funcional y técnica, cuadros de seguimiento y trazabilidad; coordina a las empresas desarrolladoras.",
      "duration": "Un año desde 01/01/2027 o desde el acta de inicio si es posterior.",
      "extensions": "Hasta tres años adicionales. Posible continuidad excepcional hasta nueve meses bajo las condiciones del PCAP. VEC 278.178,24 € incorpora prórrogas y modificaciones; el filtro usa PBL inicial sin IVA.",
      "payment": "Factura electrónica mensual, previa comprobación y aprobación en un máximo de 10 días naturales (PCAP §17, p. 28). Plazo efectivo de abono no extraído.",
      "deadline": {
        "original": "2026-12-28T11:00:00.000Z (JSON oficial)",
        "local": "2026-12-28T12:00",
        "timezone": "UTC original; conversión a Europe/Madrid (CET, UTC+1)",
        "platform": "Portal de licitaciones del Ayuntamiento de Barcelona",
        "url": "https://licitacions.bcn.cat/"
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-24",
          "original": "2026-11-24T09:02:10.453Z",
          "timezone": "UTC (Z explícita en JSON oficial)",
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/11d02b68-ffda-455e-9986-2ff66b62ef0f/300946888"
        }
      ],
      "lots": [],
      "criteria": [
        {
          "name": "B1. Metodología",
          "points": 15,
          "type": "juicio",
          "calculation": "Método de trabajo 6; organización y roles 5; adaptación a ICUB 4.",
          "evidence": "PCAP pp. 19–20"
        },
        {
          "name": "B2. Gobernanza",
          "points": 15,
          "type": "juicio",
          "calculation": "Roles y decisiones 5; coordinación de agentes 5; dependencias entre proyectos 5.",
          "evidence": "PCAP pp. 20"
        },
        {
          "name": "B3. Definición técnica de soluciones",
          "points": 15,
          "type": "juicio",
          "calculation": "Necesidades y requisitos 5; calidad técnica 6; integración en el ecosistema 4.",
          "evidence": "PCAP pp. 20–21"
        },
        {
          "name": "C1. Precio por hora",
          "points": 25,
          "type": "automatico",
          "calculation": "Sénior: hasta 15 puntos, máximo 66,44 €/h. Júnior: hasta 10, máximo 27,18 €/h. Aplicar fórmula por perfil.",
          "evidence": "PCAP pp. 21"
        },
        {
          "name": "C2. Seguimiento",
          "points": 10,
          "type": "automatico",
          "calculation": "KPI avanzados 5; monitorización automatizada / dashboard 5.",
          "evidence": "PCAP pp. 22"
        },
        {
          "name": "C3. Informes",
          "points": 10,
          "type": "automatico",
          "calculation": "Periodicidad adicional quincenal 3 o semanal 5; informe ejecutivo de riesgos/desviaciones/medidas correctoras 5.",
          "evidence": "PCAP pp. 22"
        },
        {
          "name": "C4. Riesgos e incidencias",
          "points": 10,
          "type": "automatico",
          "calculation": "Clasificación y prioridad 3; respuesta y escalado documentados 3; registro corporativo trazable 4.",
          "evidence": "PCAP pp. 22–23"
        }
      ],
      "priceFormula": "P = [(precio unitario máximo − precio unitario ofertado) / (precio unitario máximo − mejor precio unitario ofertado)] × puntos máximos",
      "variables": "Se aplica por perfil: sénior (66,44 €/h, 15 puntos) y júnior (27,18 €/h, 10 puntos). La mejor oferta válida obtiene el máximo y la oferta al precio máximo obtiene cero si el denominador es positivo.",
      "formulaCaveat": "Si todas las ofertas igualan el máximo, el denominador es cero; no se establece solución expresa. Para anormalidad debe aclararse cómo se combina la oferta de precios unitarios con la referencia al presupuesto neto.",
      "abnormality": [
        "PCAP §10.6, p. 23: oferta inferior en un 10 % a la media aritmética. Si solo hay una, inferior en un 20 % al presupuesto neto de licitación.",
        "PCAP §10.7: audiencia y justificación; rechazo por incumplimientos laborales/sociales/ambientales o subcontratación. Contiene previsión relativa a salarios por debajo de mercado. No se sustituye este texto por los umbrales de otro expediente."
      ],
      "documents": [
        {
          "name": "006_26001719 PCAP.pdf",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302826009/E8190E4A7D8E7BD2CB13D6FB2B32D99A",
          "state": "Descargado; texto extraído. Revisión de páginas indicadas en evidencias."
        },
        {
          "name": "006_26001719 PPT.pdf",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302826013/5B3033364B2C3E6B5036D7301CFB97A9",
          "state": "Descargado; texto extraído. Revisión de páginas indicadas en evidencias."
        }
      ],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997736; actualizado 2026-11-24T12:02:28.919+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997736",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        },
        {
          "field": "discovery",
          "document": "Datos abiertos PSCP",
          "locator": "006_26001719; filtro data_publicacio_anunci 24/11/2026",
          "url": "https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json",
          "state": "verificado",
          "note": "Este campo puede reflejar una rectificación; se contrasta para las inclusiones."
        },
        {
          "field": "initialDate",
          "document": "JSON oficial PSCP",
          "locator": "dataPublicacioReal; fase anuncio de licitación, contrastado con navegador",
          "url": "https://contractaciopublica.cat/portal-api/documents-publicacio/json-xifrat/300946888/O_2Ixw5phqnbc38qreW_Zbq9poASCcG5ueoW7HcHuyeIg0j6_9xK5JduDhJHhN1GaSaN_VCw8o52Swk8wFQk4bTW8DvP7QnkSneqQxCDb81mnRe-RV9Pc8W4kh5Zs-PpMoHkcdMuE3peGuIGWWYlPrtOBNtpPJoZGjRqnA3k9nNFpS_umIiLBDGZrE9eG-hHufkMz-86tPD8w0dyatTELP4KFuEyuBv0uMuxLspX0Lb5gqzBCGqfUrIaeh07KlJ_LzH2x3wZ7HJ36qxyg5kudulhIGFrFCsCtlG-CC01ZqXrwmQDTBbh69ctNI3sqKVIefWimuitp-OKqCL-GMMR_A==",
          "state": "verificado"
        },
        {
          "field": "budgetNet",
          "document": "006_26001719 PCAP.pdf",
          "locator": "Cláusulas 2–3, pp. 5–6",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302826009/E8190E4A7D8E7BD2CB13D6FB2B32D99A",
          "state": "verificado"
        },
        {
          "field": "scope",
          "document": "006_26001719 PPT.pdf",
          "locator": "§1–3, pp. 1–5: definición técnica y coordinación de proyectos web",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302826013/5B3033364B2C3E6B5036D7301CFB97A9",
          "state": "verificado"
        },
        {
          "field": "duration",
          "document": "PCAP",
          "locator": "§3, p. 7",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302826009/E8190E4A7D8E7BD2CB13D6FB2B32D99A",
          "state": "verificado"
        },
        {
          "field": "criteria",
          "document": "PCAP",
          "locator": "§10, pp. 19–23; fórmula p. 21 contrastada visualmente",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302826009/E8190E4A7D8E7BD2CB13D6FB2B32D99A",
          "state": "verificado"
        },
        {
          "field": "abnormality",
          "document": "PCAP",
          "locator": "§10.6–10.7, p. 23",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302826009/E8190E4A7D8E7BD2CB13D6FB2B32D99A",
          "state": "verificado"
        },
        {
          "field": "payment",
          "document": "PCAP",
          "locator": "§17, p. 28",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302826009/E8190E4A7D8E7BD2CB13D6FB2B32D99A",
          "state": "verificado"
        },
        {
          "field": "deadline",
          "document": "PSCP JSON y navegador",
          "locator": "28/12/2026 12:00 CET; contraste TED pendiente",
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/11d02b68-ffda-455e-9986-2ff66b62ef0f/300946888",
          "state": "verificado"
        }
      ],
      "discrepancies": [
        "Alcance: oficina técnica vinculada al desarrollo web, sin programación directa. Se presenta expresamente como consultoría relacionada; no confundir con desarrollo a medida."
      ],
      "pending": [
        "Contrastar cierre con anuncio DOUE/TED: el PCAP p. 7 establece su prevalencia si discrepa con el perfil. JSON enlaza eNotices2, sin publicación TED pública contrastada.",
        "Aclarar fórmula con denominador cero y agregación de precios unitarios para anormalidad.",
        "Plazo efectivo de pago pendiente de extraer."
      ],
      "version": "Anuncio de licitación y pliegos iniciales descargados 02/12/2026; no se observó rectificación en la consulta. Véanse hashes y registro PDF.",
      "status": "incluido"
    },
    {
      "id": "recheck-ag-65",
      "expediente": "2026/01498",
      "authority": "OSAKIDETZA - Servicio Vasco de Salud -Director General",
      "authorityId": null,
      "title": "Mantenimiento del software ICCA para las Unidades de Críticos de los hospitales de la red",
      "reason": "El presupuesto total sin IVA publicado alcanza o supera 70.000 €; no cumple el umbral.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/exposakisap2026001498/es_doc/index.html",
      "initialDate": null,
      "budgetNet": 2312400,
      "budgetGross": null,
      "estimatedValue": 4459770,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "2312400",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "4459770"
      },
      "scope": "pendiente",
      "summary": "Mantenimiento del software ICCA para las Unidades de Críticos de los hospitales de la red",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "adjudicacion",
          "date": "2026-11-18",
          "original": "DOC_CAN_ADJ 2026-11-18 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/exposakisap2026001498/es_doc/index.html"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/exposakisap2026001498/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20963423; actualizado 2026-11-24T11:12:28.714+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20963423",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-66",
      "expediente": "BIS2024/017",
      "authority": "Fundación BiscayTIK -Director/a Gerente",
      "authorityId": null,
      "title": "Trabajos necesarios para la transformación digital del sistema de gestión del padrón municipal de las entidades locales del territorio histórico de Bizkaia",
      "reason": "La fecha DOC_CN inicial conservada es 2024-12-12; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia2844891/es_doc/index.html",
      "initialDate": "2024-12-12",
      "budgetNet": 1850000,
      "budgetGross": null,
      "estimatedValue": 1850000,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "1850000",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "1850000"
      },
      "scope": "pendiente",
      "summary": "Trabajos necesarios para la transformación digital del sistema de gestión del padrón municipal de las entidades locales del territorio histórico de Bizkaia",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2024-12-12",
          "original": "DOC_CN 2024-12-12 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia2844891/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2024-12-17",
          "original": "DOC_CN 2024-12-17 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia2844891/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2024-12-20",
          "original": "DOC_CN 2024-12-20 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia2844891/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2024-12-27",
          "original": "DOC_CN 2024-12-27 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia2844891/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2025-01-10",
          "original": "DOC_CN 2025-01-10 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia2844891/es_doc/index.html"
        },
        {
          "kind": "adjudicacion",
          "date": "2025-03-11",
          "original": "DOC_CAN_ADJ 2025-03-11 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia2844891/es_doc/index.html"
        },
        {
          "kind": "desconocido",
          "date": "2025-08-10",
          "original": "DOC_FORM 2025-08-10 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia2844891/es_doc/index.html"
        },
        {
          "kind": "desconocido",
          "date": "2026-03-12",
          "original": "DOC_FORM 2026-03-12 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia2844891/es_doc/index.html"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-23",
          "original": "DOC_FORM 2026-11-23 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia2844891/es_doc/index.html"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-24",
          "original": "DOC_FORM 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia2844891/es_doc/index.html"
        },
        {
          "kind": "desconocido",
          "date": "2024-12-12",
          "original": "DOC_FORM 2024-12-12 — DOUE",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia2844891/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/16268193; actualizado 2026-11-24T11:12:24.118+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/16268193",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-67",
      "expediente": "BIS2025/009",
      "authority": "Fundación BiscayTIK -Director/a Gerente",
      "authorityId": null,
      "title": "Servicios de mantenimiento correctivo, evolutivo y adaptativo en los módulos de Registro, Padrón, Expedientes y Servicios Sociales del proyecto BiscayTIK.",
      "reason": "La fecha DOC_CN inicial conservada es 2025-05-15; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3015549/es_doc/index.html",
      "initialDate": "2025-05-15",
      "budgetNet": 420000,
      "budgetGross": null,
      "estimatedValue": 1512000,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "420000",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "1512000"
      },
      "scope": "pendiente",
      "summary": "Servicios de mantenimiento correctivo, evolutivo y adaptativo en los módulos de Registro, Padrón, Expedientes y Servicios Sociales del proyecto BiscayTIK.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2025-05-15",
          "original": "DOC_CN 2025-05-15 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3015549/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2025-06-13",
          "original": "DOC_CN 2025-06-13 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3015549/es_doc/index.html"
        },
        {
          "kind": "adjudicacion",
          "date": "2025-07-02",
          "original": "DOC_CAN_ADJ 2025-07-02 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3015549/es_doc/index.html"
        },
        {
          "kind": "desconocido",
          "date": "2025-09-04",
          "original": "DOC_FORM 2025-09-04 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3015549/es_doc/index.html"
        },
        {
          "kind": "desconocido",
          "date": "2026-03-12",
          "original": "DOC_FORM 2026-03-12 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3015549/es_doc/index.html"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-23",
          "original": "DOC_FORM 2026-11-23 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3015549/es_doc/index.html"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-23",
          "original": "DOC_FORM 2026-11-23 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3015549/es_doc/index.html"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-24",
          "original": "DOC_FORM 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3015549/es_doc/index.html"
        },
        {
          "kind": "desconocido",
          "date": "2025-05-15",
          "original": "DOC_FORM 2025-05-15 — DOUE",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3015549/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/17286118; actualizado 2026-11-24T11:12:22.791+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/17286118",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-68",
      "expediente": "EJIE-2026-128",
      "authority": "EJIE, S.A. - Sociedad Informática del Gobierno Vasco-Director General, Presidente, Vicepresidente del Consejo de Administración o Consejo de Administraci",
      "authorityId": null,
      "title": "Servicios para la construcción y evolución del sistema de series temporales de métricas para el periodo 2026-2028",
      "reason": "La fecha DOC_CN inicial conservada es 2026-10-17; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso750433/es_doc/index.html",
      "initialDate": "2026-10-17",
      "budgetNet": 318805.49,
      "budgetGross": null,
      "estimatedValue": 318805.49,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "318805.49",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "318805.49"
      },
      "scope": "pendiente",
      "summary": "Servicios para la construcción y evolución del sistema de series temporales de métricas para el periodo 2026-2028",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-10-17",
          "original": "DOC_CN 2026-10-17 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso750433/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-06",
          "original": "DOC_CN 2026-11-06 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso750433/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-12",
          "original": "DOC_CN 2026-11-12 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso750433/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-16",
          "original": "DOC_CN 2026-11-16 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso750433/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso750433/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-10-19",
          "original": "DOC_CN 2026-10-19 — DOUE",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso750433/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20711923; actualizado 2026-11-24T11:12:08.742+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20711923",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-69",
      "expediente": "PcPG/2026/828509",
      "authority": "Axencia para a Modernización Tecnolóxica de Galicia (AMTEGA)",
      "authorityId": null,
      "title": "AMT-2026-0104: Suministro de licencias de uso y actualización de la plataforma HelpDesk corporativa de la Xunta de Galicia basada en OTRS",
      "reason": "La fecha DOC_CN inicial conservada es 2026-06-30; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratosdegalicia.gal/licitacion?N=828509",
      "initialDate": "2026-06-30",
      "budgetNet": 181500,
      "budgetGross": null,
      "estimatedValue": 300000,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "181500",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "300000"
      },
      "scope": "pendiente",
      "summary": "AMT-2026-0104: Suministro de licencias de uso y actualización de la plataforma HelpDesk corporativa de la Xunta de Galicia basada en OTRS",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "rectificacion",
          "date": "2026-07-01",
          "original": "DOC_CN 2026-07-01 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratosdegalicia.gal/licitacion?N=828509"
        },
        {
          "kind": "licitacion",
          "date": "2026-06-30",
          "original": "DOC_CN 2026-06-30 — DOUE",
          "timezone": null,
          "url": "https://www.contratosdegalicia.gal/licitacion?N=828509"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-10-14",
          "original": "DOC_CAN_ADJ 2026-10-14 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratosdegalicia.gal/licitacion?N=828509"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-23",
          "original": "DOC_FORM 2026-11-23 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratosdegalicia.gal/licitacion?N=828509"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-24",
          "original": "DOC_FORM 2026-11-24 — DOUE",
          "timezone": null,
          "url": "https://www.contratosdegalicia.gal/licitacion?N=828509"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/19968847; actualizado 2026-11-24T11:11:48.736+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/19968847",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-70",
      "expediente": "PcPG/2026/828099",
      "authority": "Axencia para a Modernización Tecnolóxica de Galicia (AMTEGA)",
      "authorityId": null,
      "title": "AMT-2026-0078: Servicio de implantación y puesta en funcionamiento de los proyectos tecnológicos en el ámbito de Trabajo y Empleo",
      "reason": "La fecha DOC_CN inicial conservada es 2026-05-20; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratosdegalicia.gal/licitacion?N=828099",
      "initialDate": "2026-05-20",
      "budgetNet": 389399.2,
      "budgetGross": null,
      "estimatedValue": 772362.05,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "389399.2",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "772362.05"
      },
      "scope": "pendiente",
      "summary": "AMT-2026-0078: Servicio de implantación y puesta en funcionamiento de los proyectos tecnológicos en el ámbito de Trabajo y Empleo",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "rectificacion",
          "date": "2026-05-21",
          "original": "DOC_CN 2026-05-21 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratosdegalicia.gal/licitacion?N=828099"
        },
        {
          "kind": "licitacion",
          "date": "2026-05-20",
          "original": "DOC_CN 2026-05-20 — DOUE",
          "timezone": null,
          "url": "https://www.contratosdegalicia.gal/licitacion?N=828099"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-10-23",
          "original": "DOC_CAN_ADJ 2026-10-23 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratosdegalicia.gal/licitacion?N=828099"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-23",
          "original": "DOC_FORM 2026-11-23 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratosdegalicia.gal/licitacion?N=828099"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-24",
          "original": "DOC_FORM 2026-11-24 — DOUE",
          "timezone": null,
          "url": "https://www.contratosdegalicia.gal/licitacion?N=828099"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/19727930; actualizado 2026-11-24T11:11:47.524+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/19727930",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-71",
      "expediente": "8379_0005-CP04-2026-000079",
      "authority": "el Director General de Telecomunicaciones y Digitalización",
      "authorityId": null,
      "title": "Mantenimiento y soporte de Archibaldo, avatar de inteligencia artificial del Archivo Real y General de Navarra durante el periodo 2026-2030",
      "reason": "El presupuesto total sin IVA publicado alcanza o supera 70.000 €; no cumple el umbral.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://hacienda.navarra.es/sicpportal/ctaDatosAdjudicacion.aspx?cod=8379&Ticket=261123095223460C9412",
      "initialDate": null,
      "budgetNet": 74250,
      "budgetGross": null,
      "estimatedValue": 74250,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "74250",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "74250"
      },
      "scope": "pendiente",
      "summary": "Mantenimiento y soporte de Archibaldo, avatar de inteligencia artificial del Archivo Real y General de Navarra durante el periodo 2026-2030",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "adjudicacion",
          "date": "2026-11-23",
          "original": "DOC_CAN_ADJ 2026-11-23 — Perfil del contratante",
          "timezone": null,
          "url": "https://hacienda.navarra.es/sicpportal/ctaDatosAdjudicacion.aspx?cod=8379&Ticket=261123095223460C9412"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-24",
          "original": "DOC_FORM 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://hacienda.navarra.es/sicpportal/ctaDatosAdjudicacion.aspx?cod=8379&Ticket=261123095223460C9412"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20987216; actualizado 2026-11-24T11:00:09.825+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20987216",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-72",
      "expediente": "CONTR 2026 0000343914",
      "authority": "Agencia Andaluza de Instituciones Culturales",
      "authorityId": null,
      "title": "Actualización del sistema de control de varas de las maniobras sala A TC",
      "reason": "La fecha DOC_CN inicial conservada es 2026-10-29; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc_sirec/perfiles-licitaciones/detalle-licitacion.jsf?idExpediente=1035270",
      "initialDate": "2026-10-29",
      "budgetNet": 31404.96,
      "budgetGross": null,
      "estimatedValue": 31404.96,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "31404.96",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "31404.96"
      },
      "scope": "pendiente",
      "summary": "Actualización del sistema de control de varas de las maniobras sala A TC",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-10-29",
          "original": "DOC_CN 2026-10-29 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc_sirec/perfiles-licitaciones/detalle-licitacion.jsf?idExpediente=1035270"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc_sirec/perfiles-licitaciones/detalle-licitacion.jsf?idExpediente=1035270"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20810457; actualizado 2026-11-24T10:42:32.440+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20810457",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-73",
      "expediente": "CONTR 2026 0000238644",
      "authority": "Agencia Digital de Andalucía",
      "authorityId": null,
      "title": "servicio medios de pago electr. a favor junta de andalucía",
      "reason": "La fecha DOC_CN inicial conservada es 2026-10-02; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc_sirec/perfiles-licitaciones/detalle-licitacion.jsf?idExpediente=1013582",
      "initialDate": "2026-10-02",
      "budgetNet": 596952,
      "budgetGross": null,
      "estimatedValue": 1432684.8,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "596952",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "1432684.8"
      },
      "scope": "pendiente",
      "summary": "servicio medios de pago electr. a favor junta de andalucía",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-10-02",
          "original": "DOC_CN 2026-10-02 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc_sirec/perfiles-licitaciones/detalle-licitacion.jsf?idExpediente=1013582"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-24",
          "original": "RENUNCIA 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc_sirec/perfiles-licitaciones/detalle-licitacion.jsf?idExpediente=1013582"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20615534; actualizado 2026-11-24T10:42:31.031+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20615534",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-74",
      "expediente": "PAS 36-2026",
      "authority": "Fundación para la Investigación Biomédica del Hospital Universitario La Paz",
      "authorityId": null,
      "title": "Contrato de servicio de análisis avanzado de resonancia magnética en casos de conmoción cerebral, para la fundación para la investigación biomédica del hospital universitario la paz a adjudicar por procedimiento abierto simplificado mediante pluralidad de criterios.",
      "reason": "La fecha DOC_CN inicial conservada es 2026-07-17; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contratos-publicos.comunidad.madrid/contrato-publico/contrato-servicio-analisis-avanzado-resonancia-magnetica-casos-conmocion-cerebral",
      "initialDate": "2026-07-17",
      "budgetNet": 30600,
      "budgetGross": null,
      "estimatedValue": 30600,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "30600",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "30600"
      },
      "scope": "pendiente",
      "summary": "Contrato de servicio de análisis avanzado de resonancia magnética en casos de conmoción cerebral, para la fundación para la investigación biomédica del hospital universitario la paz a adjudicar por procedimiento abierto simplificado mediante pluralidad de criterios.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-07-17",
          "original": "DOC_CN 2026-07-17 — PCPCM – Perfil contratante",
          "timezone": null,
          "url": "https://contratos-publicos.comunidad.madrid/contrato-publico/contrato-servicio-analisis-avanzado-resonancia-magnetica-casos-conmocion-cerebral"
        },
        {
          "kind": "licitacion",
          "date": "2026-07-17",
          "original": "DOC_CN 2026-07-17 — Perfil del contratante",
          "timezone": null,
          "url": "https://contratos-publicos.comunidad.madrid/contrato-publico/contrato-servicio-analisis-avanzado-resonancia-magnetica-casos-conmocion-cerebral"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — PCPCM – Perfil contratante",
          "timezone": null,
          "url": "https://contratos-publicos.comunidad.madrid/contrato-publico/contrato-servicio-analisis-avanzado-resonancia-magnetica-casos-conmocion-cerebral"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contratos-publicos.comunidad.madrid/contrato-publico/contrato-servicio-analisis-avanzado-resonancia-magnetica-casos-conmocion-cerebral"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20081772; actualizado 2026-11-24T10:26:28.650+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20081772",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-75",
      "expediente": "17-CSA-2026",
      "authority": "Consorci Sanitari de l'Anoia",
      "authorityId": null,
      "title": "L’objecte de l’Acord Marc és la selecció de l’empresa que podrà efectuar el corresponent subministrament d’eines d’explotació de dades, d’una d’agrupació de dades i una de benchmarking, d’acord amb les característiques tècniques i condicions definides en el Plec de Prescripcions Tècniques",
      "reason": "La fecha DOC_CN inicial conservada es 2026-09-30; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/9e99a8ae-81e5-4873-8f05-512dab4b814a/300948205",
      "initialDate": "2026-09-30",
      "budgetNet": 52800,
      "budgetGross": null,
      "estimatedValue": 116160,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "52800",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "116160"
      },
      "scope": "pendiente",
      "summary": "L’objecte de l’Acord Marc és la selecció de l’empresa que podrà efectuar el corresponent subministrament d’eines d’explotació de dades, d’una d’agrupació de dades i una de benchmarking, d’acord amb les característiques tècniques i condicions definides en el Plec de Prescripcions Tècniques",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-09-30",
          "original": "DOC_CN 2026-09-30 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/9e99a8ae-81e5-4873-8f05-512dab4b814a/300948205"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/9e99a8ae-81e5-4873-8f05-512dab4b814a/300948205"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20597801; actualizado 2026-11-24T10:07:14.786+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20597801",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-76",
      "expediente": "900271/26",
      "authority": "Àrea Metropolitana de Barcelona",
      "authorityId": null,
      "title": "Contrato administrativo de servicios consistente en la implantación y soporte a las oficinas de atención a la empresa metropolitana e impulso de la red metropolitana de oficinas de atención a la empresa (XMOAE).",
      "reason": "La fecha DOC_CN inicial conservada es 2026-07-28; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/72a53ecd-b9db-47d5-b254-1464ecdf059d/300948060",
      "initialDate": "2026-07-28",
      "budgetNet": 250000,
      "budgetGross": null,
      "estimatedValue": 500000,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "250000",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "500000"
      },
      "scope": "pendiente",
      "summary": "Contrato administrativo de servicios consistente en la implantación y soporte a las oficinas de atención a la empresa metropolitana e impulso de la red metropolitana de oficinas de atención a la empresa (XMOAE).",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-07-28",
          "original": "DOC_CN 2026-07-28 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/72a53ecd-b9db-47d5-b254-1464ecdf059d/300948060"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/72a53ecd-b9db-47d5-b254-1464ecdf059d/300948060"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20147562; actualizado 2026-11-24T10:04:01.745+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20147562",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-77",
      "expediente": "245/2026/eAISSA",
      "authority": "Organisme Municipal d'Assistència Integral, Social I Sanitària (AISSA - MITJÀ PROPI)",
      "authorityId": null,
      "title": "L'objecte d'aquest plec és la prestació dels serveis de manteniment funcional i tècnic de l'aplicació JANO, en modalitat de Programari com a Servei (SaaS - Software as a Service). L'abast dels treballs comprèn el manteniment correctiu, preventiu, evolutiu i el suport a usuaris, garantint l'adequació a la normativa vigent i la integració amb altres sistemes d'informació corporatius.",
      "reason": "La fecha DOC_CN inicial conservada es 2026-09-28; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/1c6b190b-fb10-4794-ba8b-512676af24ae/300948043",
      "initialDate": "2026-09-28",
      "budgetNet": 43114.26,
      "budgetGross": null,
      "estimatedValue": 57485.68,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "43114.26",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "57485.68"
      },
      "scope": "pendiente",
      "summary": "L'objecte d'aquest plec és la prestació dels serveis de manteniment funcional i tècnic de l'aplicació JANO, en modalitat de Programari com a Servei (SaaS - Software as a Service). L'abast dels treballs comprèn el manteniment correctiu, preventiu, evolutiu i el suport a usuaris, garantint l'adequació a la normativa vigent i la integració amb altres sistemes d'informació corporatius.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-09-28",
          "original": "DOC_CN 2026-09-28 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/1c6b190b-fb10-4794-ba8b-512676af24ae/300948043"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-19",
          "original": "DOC_CAN_ADJ 2026-11-19 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/1c6b190b-fb10-4794-ba8b-512676af24ae/300948043"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-24",
          "original": "DOC_FORM 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/1c6b190b-fb10-4794-ba8b-512676af24ae/300948043"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20963181; actualizado 2026-11-24T10:03:38.053+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20963181",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-78",
      "expediente": "MNAC-2026-210",
      "authority": "Consorci Museu Nacional d'Art de Catalunya",
      "authorityId": null,
      "title": "Subscripció del programari i serveis de Fotoware per al Museu Nacional d’Art de Catalunya, amb mesures de contractació pública responsable social i ambiental",
      "reason": "Falta contrastar el alcance y/o la publicación inicial y los importes con los documentos del perfil.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/1372c1bb-18bd-4179-8e54-17b43444c3c5/300947980",
      "initialDate": null,
      "budgetNet": 38800,
      "budgetGross": null,
      "estimatedValue": 46560,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "38800",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "46560"
      },
      "scope": "pendiente",
      "summary": "Subscripció del programari i serveis de Fotoware per al Museu Nacional d’Art de Catalunya, amb mesures de contractació pública responsable social i ambiental",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "adjudicacion",
          "date": "2026-11-10",
          "original": "DOC_CAN_ADJ 2026-11-10 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/1372c1bb-18bd-4179-8e54-17b43444c3c5/300947980"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-24",
          "original": "DOC_FORM 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/1372c1bb-18bd-4179-8e54-17b43444c3c5/300947980"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20881280; actualizado 2026-11-24T10:03:34.027+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20881280",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "pendiente"
    },
    {
      "id": "recheck-ag-79",
      "expediente": "2025/0040515",
      "authority": "Diputació de Barcelona",
      "authorityId": null,
      "title": "Suport per al desenvolupament dels projectes d'educació ambiental en l'àmbit de les comunitats energètiques escolars, dividit en 2 lots",
      "reason": "La fecha DOC_CN inicial conservada es 2026-06-30; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/f2d1f7b9-7839-41af-98db-27b2a0bd0b60/300947573",
      "initialDate": "2026-06-30",
      "budgetNet": 95454.8,
      "budgetGross": null,
      "estimatedValue": 190909.6,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "95454.8",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "190909.6"
      },
      "scope": "pendiente",
      "summary": "Suport per al desenvolupament dels projectes d'educació ambiental en l'àmbit de les comunitats energètiques escolars, dividit en 2 lots",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "desconocido",
          "date": "2026-03-18",
          "original": "DOC_PIN 2026-03-18 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/f2d1f7b9-7839-41af-98db-27b2a0bd0b60/300947573"
        },
        {
          "kind": "licitacion",
          "date": "2026-06-30",
          "original": "DOC_CN 2026-06-30 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/f2d1f7b9-7839-41af-98db-27b2a0bd0b60/300947573"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-10-27",
          "original": "DOC_CAN_ADJ 2026-10-27 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/f2d1f7b9-7839-41af-98db-27b2a0bd0b60/300947573"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-10-27",
          "original": "DOC_CAN_ADJ 2026-10-27 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/f2d1f7b9-7839-41af-98db-27b2a0bd0b60/300947573"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-24",
          "original": "DOC_FORM 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/f2d1f7b9-7839-41af-98db-27b2a0bd0b60/300947573"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-24",
          "original": "DOC_FORM 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/f2d1f7b9-7839-41af-98db-27b2a0bd0b60/300947573"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/19269978; actualizado 2026-11-24T10:03:05.188+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/19269978",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-80",
      "expediente": "252/2026",
      "authority": "Centre de Recerca Agrigenòmica (CRAG)",
      "authorityId": null,
      "title": "El departament d’Information Technology Services (ITS) del CRAG, responsable de proporcionar serveis \nessencials de suport i desenvolupament informàtic i tecnològic a l’entitat, té la necessitat de contractar el \nsubministrament d’equipament informàtic destinat a substituir equips obsolets o que presenten greus \nproblemes de compatibilitat i seguretat derivats de la seva antiguitat.",
      "reason": "La fecha DOC_CN inicial conservada es 2026-11-12; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/1ae256dc-c1ed-4462-8d3d-193f928cc1b9/300947400",
      "initialDate": "2026-11-12",
      "budgetNet": 3330,
      "budgetGross": null,
      "estimatedValue": 3330,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "3330",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "3330"
      },
      "scope": "pendiente",
      "summary": "El departament d’Information Technology Services (ITS) del CRAG, responsable de proporcionar serveis \nessencials de suport i desenvolupament informàtic i tecnològic a l’entitat, té la necessitat de contractar el \nsubministrament d’equipament informàtic destinat a substituir equips obsolets o que presenten greus \nproblemes de compatibilitat i seguretat derivats de la seva antiguitat.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-12",
          "original": "DOC_CN 2026-11-12 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/1ae256dc-c1ed-4462-8d3d-193f928cc1b9/300947400"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/1ae256dc-c1ed-4462-8d3d-193f928cc1b9/300947400"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997781; actualizado 2026-11-24T10:02:57.833+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997781",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-81",
      "expediente": "26_11_L1_34",
      "authority": "Fundación Pública Andaluza Progreso y Salud",
      "authorityId": null,
      "title": "2023/140 - ugc análisis clínicos y microbiología. hospital infanta elena",
      "reason": "Título clínico poco descriptivo, pero CPV 72225000. Solo consta adjudicación del 24/11; no se descarta por el título sin comprobar el alcance y la publicación inicial.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc_sirec/perfiles-licitaciones/detalle-licitacion.jsf?idExpediente=1014571",
      "initialDate": null,
      "budgetNet": 554,
      "budgetGross": null,
      "estimatedValue": 554,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "554",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "554"
      },
      "scope": "pendiente",
      "summary": "2023/140 - ugc análisis clínicos y microbiología. hospital infanta elena",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.juntadeandalucia.es/haciendayadministracionpublica/apl/pdc_sirec/perfiles-licitaciones/detalle-licitacion.jsf?idExpediente=1014571"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997788; actualizado 2026-11-24T09:42:04.451+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_3.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997788",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "pendiente"
    },
    {
      "id": "recheck-ag-82",
      "expediente": "E0065/2026",
      "authority": "Gobierno Vasco-Dirección de Gestión Económica y Recursos Generales",
      "authorityId": null,
      "title": "Servicio soporte-consultoría EIZU-GEPEIZU",
      "reason": "El presupuesto total sin IVA publicado alcanza o supera 70.000 €; no cumple el umbral.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso752069/es_doc/index.html",
      "initialDate": null,
      "budgetNet": 108721.8,
      "budgetGross": null,
      "estimatedValue": 199872.4,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "108721.8",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "199872.4"
      },
      "scope": "pendiente",
      "summary": "Servicio soporte-consultoría EIZU-GEPEIZU",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "adjudicacion",
          "date": "2026-10-23",
          "original": "DOC_CAN_ADJ 2026-10-23 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso752069/es_doc/index.html"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso752069/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_4.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20772634; actualizado 2026-11-24T09:12:04.588+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_4.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20772634",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-83",
      "expediente": "6201",
      "authority": "LANTIK-Director-Gerente",
      "authorityId": null,
      "title": "Servicios de apoyo para la prescripción tecnológica",
      "reason": "La fecha DOC_CN inicial conservada es 2026-05-13; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3457498/es_doc/index.html",
      "initialDate": "2026-05-13",
      "budgetNet": 570000,
      "budgetGross": null,
      "estimatedValue": 2850000,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "570000",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "2850000"
      },
      "scope": "pendiente",
      "summary": "Servicios de apoyo para la prescripción tecnológica",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-05-13",
          "original": "DOC_CN 2026-05-13 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3457498/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-05-27",
          "original": "DOC_CN 2026-05-27 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3457498/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-06-25",
          "original": "DOC_CN 2026-06-25 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3457498/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-07-29",
          "original": "DOC_CN 2026-07-29 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3457498/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-10-15",
          "original": "DOC_CN 2026-10-15 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3457498/es_doc/index.html"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3457498/es_doc/index.html"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-05-13",
          "original": "DOC_CAN_ADJ 2026-05-13 — DOUE",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3457498/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_4.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/19676522; actualizado 2026-11-24T09:12:02.112+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_4.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/19676522",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-84",
      "expediente": "E0052/2026",
      "authority": "Gobierno Vasco-Viceconsejería de Seguridad",
      "authorityId": null,
      "title": "Asistencia técnica para la administración, soporte y evo Microfocus.",
      "reason": "El presupuesto total sin IVA publicado alcanza o supera 70.000 €; no cumple el umbral.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso766086/es_doc/index.html",
      "initialDate": null,
      "budgetNet": 371900.82,
      "budgetGross": null,
      "estimatedValue": 619834.71,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "371900.82",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "619834.71"
      },
      "scope": "pendiente",
      "summary": "Asistencia técnica para la administración, soporte y evo Microfocus.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso766086/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_4.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997794; actualizado 2026-11-24T09:11:56.616+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_4.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997794",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-85",
      "expediente": "21/2026-2786Q",
      "authority": "Ayuntamiento de Leioa-Alcaldia",
      "authorityId": null,
      "title": "Suministro, instalación y apoyo en la puesta en marcha de la solución de software económico para el Ayuntamiento de Leioa y sus Organismos Autónomos (Soinu-Atadia y Euskararen Erakundea)",
      "reason": "La fecha DOC_CN inicial conservada es 2026-06-28; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html",
      "initialDate": "2026-06-28",
      "budgetNet": 524363.01,
      "budgetGross": null,
      "estimatedValue": 680068.68,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "524363.01",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "680068.68"
      },
      "scope": "pendiente",
      "summary": "Suministro, instalación y apoyo en la puesta en marcha de la solución de software económico para el Ayuntamiento de Leioa y sus Organismos Autónomos (Soinu-Atadia y Euskararen Erakundea)",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-06-28",
          "original": "DOC_CN 2026-06-28 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-07-21",
          "original": "DOC_CN 2026-07-21 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-07-24",
          "original": "DOC_CN 2026-07-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-07-27",
          "original": "DOC_CN 2026-07-27 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-07-29",
          "original": "DOC_CN 2026-07-29 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-08-17",
          "original": "DOC_CN 2026-08-17 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-08-20",
          "original": "DOC_CN 2026-08-20 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-09-08",
          "original": "DOC_CN 2026-09-08 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-09-15",
          "original": "DOC_CN 2026-09-15 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-09-15",
          "original": "DOC_CN 2026-09-15 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-09-21",
          "original": "DOC_CN 2026-09-21 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-09-25",
          "original": "DOC_CN 2026-09-25 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-09-29",
          "original": "DOC_CN 2026-09-29 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-10-21",
          "original": "DOC_CN 2026-10-21 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-10-30",
          "original": "DOC_CN 2026-10-30 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-23",
          "original": "DOC_CN 2026-11-23 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-24",
          "original": "DOC_FORM 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html"
        },
        {
          "kind": "desconocido",
          "date": "2026-06-29",
          "original": "DOC_FORM 2026-06-29 — DOUE",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso721869/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_4.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/19948507; actualizado 2026-11-24T09:11:55.466+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_4.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/19948507",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-86",
      "expediente": "11/2026/PA",
      "authority": "ARARTEKO Defensoría del Pueblo del País Vasco-Ararteko",
      "authorityId": null,
      "title": "Implantación y mantenimiento de herramientas informáticas de gestión de nóminas y personal de la institución del Ararteko",
      "reason": "La fecha DOC_CN inicial conservada es 2026-11-23; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso766079/es_doc/index.html",
      "initialDate": "2026-11-23",
      "budgetNet": 102500,
      "budgetGross": null,
      "estimatedValue": 123000,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "102500",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "123000"
      },
      "scope": "pendiente",
      "summary": "Implantación y mantenimiento de herramientas informáticas de gestión de nóminas y personal de la institución del Ararteko",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-23",
          "original": "DOC_CN 2026-11-23 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso766079/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso766079/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_4.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20987032; actualizado 2026-11-24T09:11:54.182+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_4.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20987032",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-87",
      "expediente": "51/26 PN",
      "authority": "UPV/EHU - Universidad del País Vasco-La Gerente de la UPV/EHU",
      "authorityId": null,
      "title": "Suministro de la licencia tipo TECS de “ANSYS Academic Multiphysics Campus Solution (10/100)”",
      "reason": "Falta contrastar el alcance y/o la publicación inicial y los importes con los documentos del perfil.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751393/es_doc/index.html",
      "initialDate": null,
      "budgetNet": 5670,
      "budgetGross": null,
      "estimatedValue": 5670,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "5670",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "5670"
      },
      "scope": "pendiente",
      "summary": "Suministro de la licencia tipo TECS de “ANSYS Academic Multiphysics Campus Solution (10/100)”",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "adjudicacion",
          "date": "2026-11-18",
          "original": "DOC_CAN_ADJ 2026-11-18 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751393/es_doc/index.html"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-18",
          "original": "DOC_CAN_ADJ 2026-11-18 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751393/es_doc/index.html"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-24",
          "original": "DOC_FORM 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751393/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_4.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20963344; actualizado 2026-11-24T09:11:53.940+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_4.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20963344",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "pendiente"
    },
    {
      "id": "recheck-ag-88",
      "expediente": "80/26",
      "authority": "Ayuntamiento de Basauri-Alcalde",
      "authorityId": null,
      "title": "Servicio de desarrollo, implantación y dinamización del proyecto “Lotu Basauri” para el Ayuntamiento de Basauri.",
      "reason": "La fecha DOC_CN inicial conservada es 2026-10-16; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso750877/es_doc/index.html",
      "initialDate": "2026-10-16",
      "budgetNet": 62510.74,
      "budgetGross": null,
      "estimatedValue": 75012.89,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "62510.74",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "75012.89"
      },
      "scope": "pendiente",
      "summary": "Servicio de desarrollo, implantación y dinamización del proyecto “Lotu Basauri” para el Ayuntamiento de Basauri.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-10-16",
          "original": "DOC_CN 2026-10-16 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso750877/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-10-30",
          "original": "DOC_CN 2026-10-30 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso750877/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-02",
          "original": "DOC_CN 2026-11-02 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso750877/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-16",
          "original": "DOC_CN 2026-11-16 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso750877/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-16",
          "original": "DOC_CN 2026-11-16 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso750877/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso750877/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_4.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20707870; actualizado 2026-11-24T09:11:53.203+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_4.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20707870",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-89",
      "expediente": "49/26 PA",
      "authority": "UPV/EHU - Universidad del País Vasco-La Gerente de la UPV/EHU",
      "authorityId": null,
      "title": "Contratación de suscripciones de Liferay utilizadas en la EHU tanto en el entorno productivo como en el no productivo",
      "reason": "La fecha DOC_CN inicial conservada es 2026-10-23; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751418/es_doc/index.html",
      "initialDate": "2026-10-23",
      "budgetNet": 265200,
      "budgetGross": null,
      "estimatedValue": 318240,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "265200",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "318240"
      },
      "scope": "pendiente",
      "summary": "Contratación de suscripciones de Liferay utilizadas en la EHU tanto en el entorno productivo como en el no productivo",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-10-23",
          "original": "DOC_CN 2026-10-23 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751418/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751418/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-27",
          "original": "DOC_CN 2026-11-27 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751418/es_doc/index.html"
        },
        {
          "kind": "licitacion",
          "date": "2026-10-23",
          "original": "DOC_CN 2026-10-23 — DOUE",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso751418/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261128_030105.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20773447; actualizado 2026-11-27T15:12:32.453+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261128_030105.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20773447",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-90",
      "expediente": "SG 15/27",
      "authority": "Diputación Foral de Álava-Consejo de Gobierno Foral",
      "authorityId": null,
      "title": "Servicio de soporte y mantenimiento de las licencias de ORACLE propiedad de la Diputación Foral de Álava",
      "reason": "La fecha DOC_CN inicial conservada es 2026-09-04; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso739369/es_doc/index.html",
      "initialDate": "2026-09-04",
      "budgetNet": 424000,
      "budgetGross": null,
      "estimatedValue": 848000,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "424000",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "848000"
      },
      "scope": "pendiente",
      "summary": "Servicio de soporte y mantenimiento de las licencias de ORACLE propiedad de la Diputación Foral de Álava",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-09-04",
          "original": "DOC_CN 2026-09-04 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso739369/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-09-19",
          "original": "DOC_CN 2026-09-19 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso739369/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-09-24",
          "original": "DOC_CN 2026-09-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso739369/es_doc/index.html"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-10-21",
          "original": "DOC_CAN_ADJ 2026-10-21 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso739369/es_doc/index.html"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-24",
          "original": "DOC_FORM 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso739369/es_doc/index.html"
        },
        {
          "kind": "desconocido",
          "date": "2026-09-04",
          "original": "DOC_FORM 2026-09-04 — DOUE",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso739369/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_4.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20463472; actualizado 2026-11-24T09:11:39.288+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_4.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20463472",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-91",
      "expediente": "EJIE-2026-094",
      "authority": "EJIE, S.A. - Sociedad Informática del Gobierno Vasco-Director General, Presidente, Vicepresidente del Consejo de Administración o Consejo de Administraci",
      "authorityId": null,
      "title": "Suministro de Licenciamiento de Productos Microsoft para Educación 2027-2029",
      "reason": "La fecha DOC_CN inicial conservada es 2026-07-10; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso726908/es_doc/index.html",
      "initialDate": "2026-07-10",
      "budgetNet": 2525836.2,
      "budgetGross": null,
      "estimatedValue": 3031003.44,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "2525836.2",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "3031003.44"
      },
      "scope": "pendiente",
      "summary": "Suministro de Licenciamiento de Productos Microsoft para Educación 2027-2029",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-07-10",
          "original": "DOC_CN 2026-07-10 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso726908/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-08-28",
          "original": "DOC_CN 2026-08-28 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso726908/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-09-07",
          "original": "DOC_CN 2026-09-07 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso726908/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-09-18",
          "original": "DOC_CN 2026-09-18 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso726908/es_doc/index.html"
        },
        {
          "kind": "rectificacion",
          "date": "2026-09-21",
          "original": "DOC_CN 2026-09-21 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso726908/es_doc/index.html"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-10-22",
          "original": "DOC_CAN_ADJ 2026-10-22 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso726908/es_doc/index.html"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-24",
          "original": "DOC_FORM 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso726908/es_doc/index.html"
        },
        {
          "kind": "desconocido",
          "date": "2026-07-10",
          "original": "DOC_FORM 2026-07-10 — DOUE",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expjaso726908/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_4.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20018802; actualizado 2026-11-24T09:11:38.116+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_4.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20018802",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-92",
      "expediente": "2026/0052/071/09",
      "authority": "Diputación Foral de Bizkaia-Diputada Foral de Empleo, Inclusión Social e Igualdad",
      "authorityId": null,
      "title": "Contrato de servicios para gestión, creación de contenidos y dinamización digital de las webs y redes sociales de la Dirección de Cohesión Social.",
      "reason": "El presupuesto total sin IVA publicado alcanza o supera 70.000 €; no cumple el umbral.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3663227/es_doc/index.html",
      "initialDate": "2026-11-24",
      "budgetNet": 190000,
      "budgetGross": null,
      "estimatedValue": 285000,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "190000",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "285000"
      },
      "scope": "pendiente",
      "summary": "Contrato de servicios para gestión, creación de contenidos y dinamización digital de las webs y redes sociales de la Dirección de Cohesión Social.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3663227/es_doc/index.html"
        },
        {
          "kind": "licitacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — DOUE",
          "timezone": null,
          "url": "https://www.contratacion.euskadi.eus/webkpe00-kpeperfi/es/contenidos/anuncio_contratacion/expgebizkaia3663227/es_doc/index.html"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_4.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997797; actualizado 2026-11-24T09:11:35.920+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_4.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997797",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-93",
      "expediente": "PcPG/2026/829643",
      "authority": "Axencia para a Modernización Tecnolóxica de Galicia (AMTEGA)",
      "authorityId": null,
      "title": "AMT-2027-0017: Servicio de evolución, mantenimiento y soporte técnico especializado del sistema de gestión de toponímia.",
      "reason": "La fecha DOC_CN inicial conservada es 2026-11-23; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratosdegalicia.gal/licitacion?N=829643",
      "initialDate": "2026-11-23",
      "budgetNet": 319730.4,
      "budgetGross": null,
      "estimatedValue": 634176,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "319730.4",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "634176"
      },
      "scope": "pendiente",
      "summary": "AMT-2027-0017: Servicio de evolución, mantenimiento y soporte técnico especializado del sistema de gestión de toponímia.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "rectificacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratosdegalicia.gal/licitacion?N=829643"
        },
        {
          "kind": "licitacion",
          "date": "2026-11-23",
          "original": "DOC_CN 2026-11-23 — DOUE",
          "timezone": null,
          "url": "https://www.contratosdegalicia.gal/licitacion?N=829643"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_4.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997798; actualizado 2026-11-24T09:11:23.611+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_4.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997798",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-94",
      "expediente": "PcPG/2026/829642",
      "authority": "Consellería de Sanidade- SERGAS",
      "authorityId": null,
      "title": "AB-ASS1-26-071. Servicio de soporte de segundo nivel de las aplicaciones informáticas gestionadas en él Área Sanitario de Santiago de Compostela y Barbanza",
      "reason": "La fecha DOC_CN inicial conservada es 2026-11-23; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://www.contratosdegalicia.gal/licitacion?N=829642",
      "initialDate": "2026-11-23",
      "budgetNet": 644151.11,
      "budgetGross": null,
      "estimatedValue": 1277655.12,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "644151.11",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "1277655.12"
      },
      "scope": "pendiente",
      "summary": "AB-ASS1-26-071. Servicio de soporte de segundo nivel de las aplicaciones informáticas gestionadas en él Área Sanitario de Santiago de Compostela y Barbanza",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "rectificacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://www.contratosdegalicia.gal/licitacion?N=829642"
        },
        {
          "kind": "licitacion",
          "date": "2026-11-23",
          "original": "DOC_CN 2026-11-23 — DOUE",
          "timezone": null,
          "url": "https://www.contratosdegalicia.gal/licitacion?N=829642"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_4.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997799; actualizado 2026-11-24T09:11:22.633+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_4.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997799",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-95",
      "expediente": "A/SER-035830/2026",
      "authority": "Hospital General Universitario Gregorio Marañón",
      "authorityId": null,
      "title": "Servicios de integración del PACS del Hospital General Universitario Gregorio Marañón con el VNA corporativo",
      "reason": "Falta contrastar el alcance y/o la publicación inicial y los importes con los documentos del perfil.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contratos-publicos.comunidad.madrid/contrato-publico/servicios-integracion-pacs-hospital-general-universitario-gregorio-maranon-vna",
      "initialDate": null,
      "budgetNet": 25145,
      "budgetGross": null,
      "estimatedValue": 25145,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "25145",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "25145"
      },
      "scope": "pendiente",
      "summary": "Servicios de integración del PACS del Hospital General Universitario Gregorio Marañón con el VNA corporativo",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — PCPCM – Perfil contratante",
          "timezone": null,
          "url": "https://contratos-publicos.comunidad.madrid/contrato-publico/servicios-integracion-pacs-hospital-general-universitario-gregorio-maranon-vna"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contratos-publicos.comunidad.madrid/contrato-publico/servicios-integracion-pacs-hospital-general-universitario-gregorio-maranon-vna"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_4.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997803; actualizado 2026-11-24T08:25:57.314+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_4.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997803",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "pendiente"
    },
    {
      "id": "recheck-ag-96",
      "expediente": "2026/69",
      "authority": "Universitat de Barcelona",
      "authorityId": null,
      "title": "El objeto de este acuerdo marco es establecer las características técnicas que deben regir la contratación del suministro de gases (puros, industriales, mezcla de gases) a presión, líquidos y sólidos criogénicos de alta pureza, incluidos los recipientes e instalaciones necesarios para el desarrollo de las actividades de investigación, análisis y docencia propias de la Universidad de Barcelona. En el suministro se incluye también la asistencia técnica correspondiente a la prestación del servicio y el mantenimiento periódico, preventivo y correctivo de las instalaciones, depósitos criogénicos y centrales de gases, así como la aportación de un sistema de telemedida y televigilancia (telemetría), sin ningún coste adicional en concepto de licencias o equivalentes. Los sistemas de control y seguridad por una empresa cualificada que garantice la calidad de los gases y líquidos y sólidos criogénicos, la seguridad y el correcto funcionamiento y control de las instalaciones, las centralitas y los elementos de seguridad asociados a estas instalaciones, de los diferentes centros y unidades de la Universidad de Barcelona, en las condiciones y con los criterios que se establecen en este pliego y en el pliego de prescripciones técnicas (PPT). El contrato de mantenimiento preventivo es obligatorio para cada una de las unidades e instalaciones que conforman el ámbito subjetivo del acuerdo marco y cada unidad lo firmará con uno de los proveedores homologados.",
      "reason": "La fecha DOC_CN inicial conservada es 2026-11-10; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/edcbd229-7bdf-4aa1-9ad3-79cf99a68bdc/300947514",
      "initialDate": "2026-11-10",
      "budgetNet": 833153.26,
      "budgetGross": null,
      "estimatedValue": 1832937.16,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "833153.26",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "1832937.16"
      },
      "scope": "pendiente",
      "summary": "El objeto de este acuerdo marco es establecer las características técnicas que deben regir la contratación del suministro de gases (puros, industriales, mezcla de gases) a presión, líquidos y sólidos criogénicos de alta pureza, incluidos los recipientes e instalaciones necesarios para el desarrollo de las actividades de investigación, análisis y docencia propias de la Universidad de Barcelona. En el suministro se incluye también la asistencia técnica correspondiente a la prestación del servicio y el mantenimiento periódico, preventivo y correctivo de las instalaciones, depósitos criogénicos y centrales de gases, así como la aportación de un sistema de telemedida y televigilancia (telemetría), sin ningún coste adicional en concepto de licencias o equivalentes. Los sistemas de control y seguridad por una empresa cualificada que garantice la calidad de los gases y líquidos y sólidos criogénicos, la seguridad y el correcto funcionamiento y control de las instalaciones, las centralitas y los elementos de seguridad asociados a estas instalaciones, de los diferentes centros y unidades de la Universidad de Barcelona, en las condiciones y con los criterios que se establecen en este pliego y en el pliego de prescripciones técnicas (PPT). El contrato de mantenimiento preventivo es obligatorio para cada una de las unidades e instalaciones que conforman el ámbito subjetivo del acuerdo marco y cada unidad lo firmará con uno de los proveedores homologados.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-10",
          "original": "DOC_CN 2026-11-10 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/edcbd229-7bdf-4aa1-9ad3-79cf99a68bdc/300947514"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — DOUE",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/edcbd229-7bdf-4aa1-9ad3-79cf99a68bdc/300947514"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_4.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20881531; actualizado 2026-11-24T06:02:24.153+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_4.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20881531",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        },
        {
          "field": "discovery",
          "document": "Datos abiertos PSCP",
          "locator": "2026/69; filtro data_publicacio_anunci 24/11/2026",
          "url": "https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json",
          "state": "verificado",
          "note": "Este campo puede reflejar una rectificación; se contrasta para las inclusiones."
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-97",
      "expediente": "ARC-2027-48",
      "authority": "Agència de Residus de Catalunya",
      "authorityId": null,
      "title": "Contratación de los servicios de dinamización, mantenimiento informático y servicio de helpdesk de la Plataforma de Simbiosis Industrial de Cataluña.",
      "reason": "El presupuesto total sin IVA publicado alcanza o supera 70.000 €; no cumple el umbral.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/ee9458f7-78e0-491f-ac53-42ec37f08a92/300946741",
      "initialDate": "2026-11-24",
      "budgetNet": 125000,
      "budgetGross": null,
      "estimatedValue": 500000,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "125000",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "500000"
      },
      "scope": "pendiente",
      "summary": "Contratación de los servicios de dinamización, mantenimiento informático y servicio de helpdesk de la Plataforma de Simbiosis Industrial de Cataluña.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/ee9458f7-78e0-491f-ac53-42ec37f08a92/300946741"
        },
        {
          "kind": "licitacion",
          "date": "2026-11-24",
          "original": "DOC_CN 2026-11-24 — DOUE",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/ee9458f7-78e0-491f-ac53-42ec37f08a92/300946741"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_4.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997806; actualizado 2026-11-24T06:01:45.850+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261126_030048_4.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20997806",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        },
        {
          "field": "discovery",
          "document": "Datos abiertos PSCP",
          "locator": "ARC-2027-48; filtro data_publicacio_anunci 24/11/2026",
          "url": "https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json",
          "state": "verificado",
          "note": "Este campo puede reflejar una rectificación; se contrasta para las inclusiones."
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-ag-98",
      "expediente": "SCC-24-2026",
      "authority": "Salut Catalunya Central",
      "authorityId": null,
      "title": "Servei de manteniment integral, suport tècnic i funcional, actualització, continuïtat operativa i gestió de les llicències de la plataforma BC Link® implantada a l’Hospital de Berga, inclosos els canals HL7, les configuracions, els components i les integracions existents amb els dispositius mèdics i amb el sistema d’informació clínica, així com una bossa hores per a les actuacions addicionals expressament autoritzades per SCC.",
      "reason": "La fecha DOC_CN inicial conservada es 2026-10-28; el anuncio del 24/11 corresponde a una publicación posterior.",
      "source": "placsp-agregadas-mensual",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/2cd5e800-c565-4836-96f8-de0c8daac6f2/300950965",
      "initialDate": "2026-10-28",
      "budgetNet": 19645.5,
      "budgetGross": null,
      "estimatedValue": 29841.6,
      "originalAmounts": {
        "feedTaxExclusiveAmount": "19645.5",
        "feedTotalAmount": "null",
        "feedEstimatedOverallContractAmount": "29841.6"
      },
      "scope": "pendiente",
      "summary": "Servei de manteniment integral, suport tècnic i funcional, actualització, continuïtat operativa i gestió de les llicències de la plataforma BC Link® implantada a l’Hospital de Berga, inclosos els canals HL7, les configuracions, els components i les integracions existents amb els dispositius mèdics i amb el sistema d’informació clínica, així com una bossa hores per a les actuacions addicionals expressament autoritzades per SCC.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-10-28",
          "original": "DOC_CN 2026-10-28 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/2cd5e800-c565-4836-96f8-de0c8daac6f2/300950965"
        },
        {
          "kind": "adjudicacion",
          "date": "2026-11-24",
          "original": "DOC_CAN_ADJ 2026-11-24 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/2cd5e800-c565-4836-96f8-de0c8daac6f2/300950965"
        },
        {
          "kind": "desconocido",
          "date": "2026-11-25",
          "original": "DOC_FORM 2026-11-25 — Perfil del contratante",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/2cd5e800-c565-4836-96f8-de0c8daac6f2/300950965"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "feed",
          "document": "Archivo mensual oficial PLACSP (agregadas)",
          "locator": "PlataformasAgregadasSinMenores_20261127_030046_1.atom; entrada https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20985079; actualizado 2026-11-25T16:05:31.991+01:00",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado",
          "note": "Fecha DOC_CN más antigua conservada en esta entrada; no demuestra que el histórico de origen sea íntegro."
        },
        {
          "field": "budgetNet",
          "document": "CODICE BudgetAmount/TaxExclusiveAmount",
          "locator": "PlataformasAgregadasSinMenores_20261127_030046_1.atom / https://contrataciondelestado.es/sindicacion/PlataformasAgregadasSinMenores/20985079",
          "url": "https://contrataciondelsectorpublico.gob.es/sindicacion/sindicacion_1044/PlataformasAgregadasSinMenores_202611.zip",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [
        "PCAP y PPT no revisados individualmente; no se presume alcance por el CPV."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-cat-99",
      "expediente": "CONTR/2026/0000000550",
      "authority": "Ferrocarrils de la Generalitat de Catalunya",
      "authorityId": null,
      "title": "Servei d’analítica de rendiment de llocs web, aplicacions i botigues en línia dels negocis turístics d'FGC (ref. POS159/26)",
      "reason": "La publicación del 24/11 es una rectificación. Publicación inicial oficial: 05/11/2026 14:26 (navegador Europe/Madrid).",
      "source": "catalunya-open-data",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/8a694412-474c-415a-8f12-49c302358fb4/300948025",
      "initialDate": "2026-11-05",
      "budgetNet": 30000,
      "budgetGross": 36300,
      "estimatedValue": 36000,
      "originalAmounts": {},
      "scope": "si",
      "summary": "Servei d’analítica de rendiment de llocs web, aplicacions i botigues en línia dels negocis turístics d'FGC (ref. POS159/26)",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [
        {
          "kind": "licitacion",
          "date": "2026-11-05",
          "original": "05/11/2026 14:26",
          "timezone": "Europe/Madrid (visualización del navegador)",
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/8a694412-474c-415a-8f12-49c302358fb4/300930361"
        },
        {
          "kind": "rectificacion",
          "date": "2026-11-24",
          "original": "Rectificación del 24/11/2026",
          "timezone": null,
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/8a694412-474c-415a-8f12-49c302358fb4/300948025"
        }
      ],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [
        {
          "name": "POS159-26 Plec Administratiu.pdf",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302830019/2C4CDD8510C6450A483A3889AF66CDBC",
          "state": "Descargado; texto extraído. Revisión de páginas indicadas en evidencias."
        },
        {
          "name": "POS159-26 Plec Tècnic.pdf",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302830020/A304CF25D586978706A1AA87E3E92514",
          "state": "Descargado; texto extraído. Revisión de páginas indicadas en evidencias."
        },
        {
          "name": "POS159-26 Annex 2 Plec tècnic.pdf",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302830015/9E232BB0B1A03B4E1A948E49993862AD",
          "state": "Descargado; texto extraído. Revisión de páginas indicadas en evidencias."
        },
        {
          "name": "POS159-26 Esmena PCAP - signed.pdf",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302830021/7CD23C167B33486D474B60E4367117A9",
          "state": "Descargado; texto extraído. Revisión de páginas indicadas en evidencias."
        }
      ],
      "evidence": [
        {
          "field": "discovery",
          "document": "Datos abiertos PSCP",
          "locator": "CONTR/2026/0000000550; filtro data_publicacio_anunci 24/11/2026",
          "url": "https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json",
          "state": "verificado",
          "note": "Este campo puede reflejar una rectificación; se contrasta para las inclusiones."
        },
        {
          "field": "initialDate",
          "document": "PSCP publicación inicial",
          "locator": "Información complementaria; navegador fresco, evidence/recheck/fgc-initial-real-browser.json",
          "url": "https://contractaciopublica.cat/ca/detall-publicacio/8a694412-474c-415a-8f12-49c302358fb4/300930361",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-cat-100",
      "expediente": "CTON2026000038",
      "authority": "Ajuntament de Sant Vicenç dels Horts",
      "authorityId": null,
      "title": "Contractació del servei per a la gestió del Pla de desenvolupament comunitari Implica’t per Sant Josep de Sant Vicenç dels Horts.",
      "reason": "PBL total sin IVA de 99574.52 €: supera el umbral de 70.000 €.",
      "source": "catalunya-open-data",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/a2b1cde9-7a35-47cd-bdfa-31987923cd4c/300948103",
      "initialDate": null,
      "budgetNet": 99574.52,
      "budgetGross": 120485.17,
      "estimatedValue": 199594.03,
      "originalAmounts": {},
      "scope": "pendiente",
      "summary": "Gestió del Pla de Desenvolupament Comunitari Implica’t per Sant Josep.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "discovery",
          "document": "Datos abiertos PSCP",
          "locator": "CTON2026000038; filtro data_publicacio_anunci 24/11/2026",
          "url": "https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json",
          "state": "verificado",
          "note": "Este campo puede reflejar una rectificación; se contrasta para las inclusiones."
        }
      ],
      "discrepancies": [],
      "pending": [
        "Comprobar versión inicial y pliegos."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-cat-101",
      "expediente": "CO2026042SI",
      "authority": "Ajuntament de Sant Joan Despí",
      "authorityId": null,
      "title": "CO2026042SI: Subministraments i serveis per al funcionament i manteniment d’un sistema integral de comptabilitat pública, de gestió de processos electorals i de gestió del patrimoni de l’Ajuntament de Sant Joan Despí",
      "reason": "PBL total sin IVA de 349526.71 €: supera el umbral de 70.000 €.",
      "source": "catalunya-open-data",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/b11dfcd5-c383-45a1-9799-070c109a9364/300948981",
      "initialDate": null,
      "budgetNet": 349526.71,
      "budgetGross": 422927.32,
      "estimatedValue": 419432.05,
      "originalAmounts": {},
      "scope": "pendiente",
      "summary": "Subministraments i serveis per al funcionament i manteniment d’un sistema integral de comptabilitat pública, de gestió de processos electorals i de gestió del patrimoni de l’Ajuntament de Sant Joan Despí",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "discovery",
          "document": "Datos abiertos PSCP",
          "locator": "CO2026042SI; filtro data_publicacio_anunci 24/11/2026",
          "url": "https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json",
          "state": "verificado",
          "note": "Este campo puede reflejar una rectificación; se contrasta para las inclusiones."
        }
      ],
      "discrepancies": [],
      "pending": [
        "Comprobar versión inicial y pliegos."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-cat-102",
      "expediente": "SAB_2026000046",
      "authority": "Ajuntament de Sant Adrià de Besòs",
      "authorityId": null,
      "title": "Servei de redacció d'un projecte bàsic i executiu, així com l'estudi de seguretat i salut de la remodelació de la piscina del Poliesportiu Ricart",
      "reason": "PBL total sin IVA de 147136.59 €: supera el umbral de 70.000 €.",
      "source": "catalunya-open-data",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/51675cde-eaf5-4f76-b2ae-c1858ad57709/300948316",
      "initialDate": null,
      "budgetNet": 147136.59,
      "budgetGross": 178035.27,
      "estimatedValue": 147136.59,
      "originalAmounts": {},
      "scope": "pendiente",
      "summary": "L’objecte d’aquest contracte consisteix en la redacció d’un Projecte Bàsic i d’Execució i l’estudi de Seguretat i Salut de la remodelació de la piscina del Poliesportiu Ricart, que desenvolupi l’avantprojecte elaborat per la firma Soldevila Soldevila Soldevila Arquitectes (febrer de 2023), on queden definides les mancances que actualment presenta la instal·lació i la proposta arquitectònica per la seva esmena.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "discovery",
          "document": "Datos abiertos PSCP",
          "locator": "SAB_2026000046; filtro data_publicacio_anunci 24/11/2026",
          "url": "https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json",
          "state": "verificado",
          "note": "Este campo puede reflejar una rectificación; se contrasta para las inclusiones."
        }
      ],
      "discrepancies": [],
      "pending": [
        "Comprobar versión inicial y pliegos."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-cat-103",
      "expediente": "067-26",
      "authority": "Reactivació Badalona, SA.",
      "authorityId": null,
      "title": "Servei d’allotjament al núvol del servidor SALTO",
      "reason": "Alojamiento y administración del servidor SALTO, copias y monitorización; sin desarrollo exigido.",
      "source": "catalunya-open-data",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/79a43024-f3e6-4629-8257-c5cf7a019766/300948335",
      "initialDate": null,
      "budgetNet": 10500,
      "budgetGross": 12705,
      "estimatedValue": 12600,
      "originalAmounts": {},
      "scope": "no",
      "summary": "Expedient 067-26 · Servei d’allotjament al núvol del servidor SALTO Relatiu a la contractació del servei d’allotjament al núvol del servidor SALTO de Reactivació Badalona, SA (REBASA), amb domicili al carrer Marcus Porcius, 1, polígon Les Guixeres, 08915 Badalona.",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [
        {
          "name": "067-26_PCAP_Servei_allotjament_nuvol_servidor_SALTO.pdf",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302831259/D2AC354C8F68399DBDED87E7EE44A799",
          "state": "Descargado; texto extraído. Revisión de páginas indicadas en evidencias."
        },
        {
          "name": "067-26_PPT_Servei_allotjament_nuvol_servidor.pdf",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302831260/6FBE8050C17C5B1ADFC2595EF01A9E9E",
          "state": "Descargado; texto extraído. Revisión de páginas indicadas en evidencias."
        },
        {
          "name": "067-26_Annex_A_Quadre_caracteristiques_servidor.pdf",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302831254/32CFAD3651E9040D17C5CD45A2A18187",
          "state": "Descargado; texto extraído. Revisión de páginas indicadas en evidencias."
        }
      ],
      "evidence": [
        {
          "field": "discovery",
          "document": "Datos abiertos PSCP",
          "locator": "067-26; filtro data_publicacio_anunci 24/11/2026",
          "url": "https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json",
          "state": "verificado",
          "note": "Este campo puede reflejar una rectificación; se contrasta para las inclusiones."
        },
        {
          "field": "scope",
          "document": "067-26_PPT_Servei_allotjament_nuvol_servidor.pdf",
          "locator": "PPT pp. 3–6",
          "url": "https://contractaciopublica.cat/portal-api/descarrega-document/302831260/6FBE8050C17C5B1ADFC2595EF01A9E9E",
          "state": "verificado"
        }
      ],
      "discrepancies": [],
      "pending": [],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-cat-104",
      "expediente": "PARLC 2027-3",
      "authority": "Parlament de Catalunya",
      "authorityId": null,
      "title": "Equips informàtics i desplegament de noves eines",
      "reason": "PBL total sin IVA de 2123563.5 €: supera el umbral de 70.000 €.",
      "source": "catalunya-open-data",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/97c8a0e8-85ab-4b7a-88fe-902df2b3a0b9/300923447",
      "initialDate": null,
      "budgetNet": 2123563.5,
      "budgetGross": 2569511.84,
      "estimatedValue": 2548276.2,
      "originalAmounts": {},
      "scope": "pendiente",
      "summary": "Subministrament d’equips informàtics per a la transformació digital dels llocs de treball i serveis de suport tècnic especialitzat per al desplegament de noves eines i la capacitació dels usuaris",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "discovery",
          "document": "Datos abiertos PSCP",
          "locator": "PARLC 2027-3; filtro data_publicacio_anunci 24/11/2026",
          "url": "https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json",
          "state": "verificado",
          "note": "Este campo puede reflejar una rectificación; se contrasta para las inclusiones."
        },
        {
          "field": "discovery",
          "document": "Datos abiertos PSCP",
          "locator": "PARLC 2027-3; filtro data_publicacio_anunci 24/11/2026",
          "url": "https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json",
          "state": "verificado",
          "note": "Este campo puede reflejar una rectificación; se contrasta para las inclusiones."
        }
      ],
      "discrepancies": [],
      "pending": [
        "Comprobar versión inicial y pliegos."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    },
    {
      "id": "recheck-cat-105",
      "expediente": "EC25/000063-003",
      "authority": "Ens d'Abastament d'Aigua Ter-Llobregat (ATL)",
      "authorityId": null,
      "title": "Sol·licitud d’oferta per la compra de 4 unitats de servidor DELL VSAN Ready Node R670.",
      "reason": "PBL total sin IVA de 436000 €: supera el umbral de 70.000 €.",
      "source": "catalunya-open-data",
      "officialUrl": "https://contractaciopublica.cat/ca/detall-publicacio/8599960c-17e4-4fc1-a620-c143a0af85c3/300948380",
      "initialDate": null,
      "budgetNet": 436000,
      "budgetGross": 527560,
      "estimatedValue": 436000,
      "originalAmounts": {},
      "scope": "pendiente",
      "summary": "Es requereix adquirir per a l’ampliació de l’actual infraestructura de virtualització d‘ATL 4 unitats del servidor model DELL VSAN Ready Node R670",
      "duration": "No extraída",
      "extensions": "No extraídas",
      "payment": "No extraído",
      "deadline": {
        "original": "No verificado",
        "local": null,
        "timezone": null,
        "platform": "No verificada",
        "url": null
      },
      "publications": [],
      "lots": [],
      "criteria": [],
      "priceFormula": "No extraída",
      "variables": "No extraídas",
      "formulaCaveat": "No se reconstruye una fórmula sin respaldo documental.",
      "abnormality": [],
      "documents": [],
      "evidence": [
        {
          "field": "discovery",
          "document": "Datos abiertos PSCP",
          "locator": "EC25/000063-003; filtro data_publicacio_anunci 24/11/2026",
          "url": "https://analisi.transparenciacatalunya.cat/resource/ybgg-dgi6.json",
          "state": "verificado",
          "note": "Este campo puede reflejar una rectificación; se contrasta para las inclusiones."
        }
      ],
      "discrepancies": [],
      "pending": [
        "Comprobar versión inicial y pliegos."
      ],
      "version": "Información estructurada; pliegos pendientes salvo referencia expresa.",
      "status": "excluido"
    }
  ],
  "limitations": [
    "Cobertura nacional incompleta: haber agotado un ZIP y una consulta concreta no demuestra exhaustividad de España ni recepción íntegra de todas las plataformas en PLACSP.",
    "Archivo mensual de licitaciones alojadas en PLACSP: nuevos intentos agotaron 60 s. El canal de contratos menores no está procesado íntegramente. Otras comunidades y ciudades autónomas siguen sin consulta independiente completa.",
    "Agregadas: archivo mensual completo, pero el anuncio inicial más antiguo conservado puede no ser el histórico íntegro del origen. Feeds incrementales y ZIP no se interpretan como censo de licitaciones iniciales del día.",
    "La consulta completa de datos abiertos catalana filtra el campo de anuncio vigente: puede reflejar rectificaciones y modificaciones posteriores. No prueba ausencia de otros anuncios iniciales del día que hayan cambiado de fecha en el conjunto.",
    "Persisten candidatos sin PCAP/PPT o sin fecha inicial confirmada; Burgos, Calvià y Gesplan no se elevan a incluidos. RTVA se resuelve: el perfil oficial confirma publicación inicial del 25/11, por lo que queda excluido.",
    "ICUB: contraste TED del cierre pendiente; Mobility: VEC discrepante, zona y fórmulas abiertas; Reus: fórmula por componentes frente a oferta total y denominador cero. La inclusión acredita los filtros del objetivo, no que todos los campos carezcan de dudas."
  ]
};
