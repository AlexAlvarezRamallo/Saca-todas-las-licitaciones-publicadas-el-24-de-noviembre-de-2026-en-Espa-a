# QA de la segunda pasada nacional

Revisión: 02/12/2026. **8 incluidos, 482 excluidos y 2 pendientes; 492 candidatos.**

| Área | Estado | Evidencia |
| --- | --- | --- |
| Compilación y generación | superada | npm.cmd run build, código 0; web y exportaciones desde el mismo conjunto. |
| Reglas y seguridad | superada | 25 pruebas y 0 fallos; regresión de NIF ausente en una fuente y conservación de fuentes UGR; Barakaldo y mejora opcional. |
| Navegador | superada | 7 grupos Edge/Playwright. 390/768/1440 px; siete fichas ampliadas a 390/1440 más Mobility. |
| Búsqueda, teclado, errores y seguridad | superada | Estados, filtros, sin resultados, Escape/Tab/foco; HTTP 503, JSON inválido, URL prohibida, reintento y HTML literal. |
| Coherencia | superada | 492 IDs en web/JSON/CSV/Markdown; CSV analizado con comillas y saltos internos; assets/CSP. |
| Copia descargable | superada | Arranca sin node_modules; compilación y pruebas de copia versionable, sin originales de PDF ni volcados de investigación. |
| Segunda pasada sin filtro | superada | 179 ATOM y 87004 entradas/versiones; 4673 IDs con publicación del día. CRC de ambos ZIP y SHA de las páginas contrastados. Es cribado sin filtro, no certificación de revisión manual de cada PDF ajeno al ámbito. |
| API Euskadi | superada | 16 páginas, 780/780 registros; validación de fechas recibidas; adjudicación directa diferenciada de licitación. |
| API Euskadi ampliada | superada | 51 páginas; 2.547/2.547 IDs únicos, SHA contrastados; 282 con primera publicación del 24; 31 candidatos de filtro amplio evaluados. Recupera actualizaciones posteriores al 25. |
| La Rioja | superada | Consulta oficial de todas las fases del 24/11; cuatro resultados y una página; sin nuevo incluido. |
| Rutas autonómicas | superada | Doce rutas territoriales documentadas con portales y convenios oficiales; se distingue alojamiento estatal de censo independiente. |
| Andalucía: consulta inicial | pendiente | Tres variantes de rango ignoradas; 5.000 filas/4.999 IDs; 16 candidatos de apoyo revisados por anuncios/adjudicaciones. Una duplicación por offset: sin certificación de instantánea completa. |
| Andalucía: contraste posterior | superada | 15 páginas, 2.300 IDs únicos; 50 IDs de solapamiento comprobados en cada transición. 253 con anuncio del 24 y 14 candidatos tecnológicos descartados por fecha/tipo. Sin nueva inclusión. |
| Documentos de Barakaldo | superada | PPT 6 páginas y PCAP 31. Páginas críticas de alcance IA, importes, fórmula, cierre y discrepancia de garantía renderizadas e inspeccionadas. |
| Fórmula de Barakaldo | superada | V=100×B/D; baja del 10 % frente a mayor baja del 20 % da 50 puntos. D=0 queda sin regla publicada. |
| Otros PPT tecnológicos | superada | Trece PPT revisados; las capacidades de un producto o las configuraciones genéricas no se presentan como desarrollo. Mutua Montañesa queda pendiente por programación opcional. |
| Fórmulas anteriores | superada | Calvià 64; Santander 37,5; contradicción literal de Burgos (200 frente a máximo 100) conservada. |
| Exhaustividad nacional | pendiente | No está certificada la integridad de todas las recepciones/históricos ni los retrasos de publicación. Matriz de los 19 territorios. |
| Invox | pendiente | Error 500 y PPT inaccesible; importes discordantes. Se conserva el cierre disponible en CODICE con zona pendiente. |
| Mutua Montañesa | pendiente | La mejora opcional de tablet entrega interfaz integrada y programación; el mínimo usa software de fabricantes. Caso de alcance visible, sin presumir desarrollo obligatorio. |
| Condiciones contractuales | pendiente | Zonas, remisiones y discrepancias se detallan por ficha; Barakaldo: PCAP garantía no procede frente a dos años en PPT. |
| OCR | pendiente | Los PDF revisados tenían texto extraíble. |

El ZIP estatal completo agotó el límite anterior de 15 minutos. La ventana se recuperó siguiendo la cadena ATOM; no se declara descargado el ZIP íntegro. La comprobación de cabeceras actuales y sus fechas se conserva en evidence/national/second-pass/refresh/heads.json. Una fecha de consulta actual no transforma en actual un feed cuya cabecera sea anterior.

Los originales y volcados con firmas/contactos permanecen fuera del repositorio. Se comparten metadatos de descarga, hashes, resultados de QA y capturas de la aplicación. No se enviaron ofertas ni se publicó alojamiento web.
