# QA de la revisión ampliada

Revisión: 02/12/2026. Estados basados en las ejecuciones y evidencias conservadas.

| Área | Estado | Evidencia |
| --- | --- | --- |
| Compilación y generación | superada | npm.cmd run build; TypeScript y artefactos generados con 119 candidatos. |
| Reglas, fórmulas y seguridad | superada | 20 pruebas, 20 superadas, 0 fallidas; evidence/test-results.txt. |
| Navegador | superada | 7 grupos superados; Edge/Playwright. evidence/browser-results.json. |
| Responsive y teclado | superada | Listado y ficha a 390/768/1440 px, foco, Escape, filtros, sin desbordamiento de página/diálogo. |
| Nuevas fichas | superada | Reus e ICUB a 390/1440 px: baremo suma 100, fórmula visible y capturas revisadas. |
| Error, datos externos y recuperación | superada | HTTP 503, JSON roto, esquema/URL prohibida, reintento y etiquetas HTML literales. |
| Coherencia | superada | Web/JSON/CSV/Markdown: 119 IDs; 3 incluidos, 103 excluidos, 13 pendientes. CSV comprueba registros respetando comillas y saltos de línea internos. |
| Documentos nuevos | superada | 19 PDFs descargados y con SHA-256; pdf-log.json y output/document-hashes.json. Incluye PCAP/PPT de Reus e ICUB y descartes documentales. |
| Revisión visual PDF | superada | Reus PCAP presupuesto/fórmula/anormalidad y PPT pago; ICUB fórmula PCAP p. 21 contrastada como imagen. Textos y páginas en evidence/recheck/docs/pdf/. |
| ZIP agregado | superada | 52 miembros ATOM, 24245 entradas/versiones; todos procesados. No son otras tantas licitaciones iniciales del día. |
| Consulta PSCP | superada | 257/257 filas de la consulta recuperadas; no equivale a histórico íntegro ni a todas las versiones del territorio. |
| RTVA | superada | Perfil y respuesta oficial de buscador confirman 25/11; pasa de pendiente a excluido. rtva-detail.json y rtva-search.json. |
| Cobertura nacional | pendiente | PLACSP alojadas, menores íntegros, restantes consultas territoriales e históricos. Nuevos timeouts documentados, no tratados como cero coincidencias. |
| Datos contractuales abiertos | pendiente | TED/cierre ICUB; zona/VEC/pago/escala Mobility; aplicación por componentes y denominador cero Reus; véanse fichas. |
| OCR | pendiente | Los PDF revisados tenían texto extraíble. No se ejecutó OCR real; solo prueba simulada de derivación a revisión. |

Las capturas actuales se guardan en evidence/screenshots/. La revisión visual verificó legibilidad, columnas y desplazamiento horizontal móvil de las nuevas fichas. No equivale a auditoría WCAG integral.

Se corrigió la prueba del CSV para contar registros con campos multilínea. La ampliación introdujo una importación TypeScript que requería rewriteRelativeImportExtensions; se corrigió y compilación/pruebas pasan. Las verificaciones de navegador esperan ahora el resultado tras limpiar la búsqueda antes de cambiar filtros.

Las descargas están acotadas por dominio, HTTPS, DNS público, tamaño y tiempo. Límites ampliados hasta 60 s/64 MiB tienen pruebas; no existe fijación DNS a TLS. No se usaron credenciales, no se enviaron ofertas y no se publicó el sitio. El audit de dependencias de la entrega inicial sigue en evidence/npm-audit.json; no se presenta como una auditoría de seguridad actualizada.
