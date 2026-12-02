# QA de la ampliación nacional

Revisión: 02/12/2026. **7 incluidos, 458 excluidos y 1 pendiente; 466 candidatos.**

| Área | Estado | Evidencia |
| --- | --- | --- |
| Compilación y generación | superada | npm.cmd run build, código 0; artefactos generados desde el conjunto único. |
| Reglas y seguridad | superada | 23 pruebas superadas y 0 fallidas. Incluye publicación no inicial confirmada sin inventar fecha y regresión de mezcla de publicaciones. |
| Navegador | superada | 7 grupos; Edge/Playwright. 390/768/1440 px; seis fichas ampliadas a 390/1440, más Mobility en los tres tamaños. |
| Filtros, errores y teclado | superada | Búsqueda, estados, cero resultados, JSON inválido, HTTP 503, URL prohibida, reintento, Escape, Tab y foco visible. |
| Texto no confiable | superada | HTML mostrado literalmente en tarjetas y ficha. |
| Coherencia | superada | 466 IDs en web/JSON/CSV/Markdown; CSV cuenta registros respetando comillas y saltos internos. |
| Distribución limpia | superada | Servidor arranca desde copia de archivos versionables sin node_modules; assets y datos coinciden. Instalación, compilación y pruebas repetidas en la copia sin los originales documentales. |
| Ventana estatal | superada | 29 páginas ATOM encadenadas hasta cruzar al 23/11. Miembros completos del ZIP parcial reutilizados con CRC. |
| Menores | superada | 98 ATOM y 48603 entradas/versiones; archivo mensual procesado íntegramente. |
| PDF nuevos | superada | PCAP/PPT de Burgos, Calvià y Santander; cuadro específico de Santander; especificaciones combinadas de Puerta de Hierro. Páginas críticas renderizadas e inspeccionadas. |
| Fórmulas | superada | Calvià: 64 puntos con 40.000/50.000. Santander: 37,5 en escenario intermedio. Burgos literal: 200 donde el máximo es 100; contradicción conservada y señalada. |
| Exhaustividad nacional | pendiente | La recepción íntegra de todas las plataformas y sus históricos no está certificada. Véase la matriz de 19 territorios; no se equipara consulta central a auditoría independiente territorial. |
| Invox Galicia | pendiente | HTTP 500 del perfil, cuerpo vacío y error JavaScript; PPT no obtenido e importes del feed discrepantes. Se conserva como pendiente. |
| Condiciones contractuales abiertas | pendiente | Zonas no declaradas, remisiones y discrepancias de fórmulas, importe con IVA y plazos, detalladas por ficha. |
| OCR | pendiente | Los PDF revisados tenían texto extraíble. No se ejecutó OCR real. |

Se corrigió una contaminación de publicaciones al construir candidatos desde una plantilla y se añadió una prueba de regresión. Ninguna publicación de Mobility se conserva en candidatos de otros expedientes.

El ZIP estatal completo agotó el límite de 15 minutos. No se declara descargado: el tramo necesario se recuperó posteriormente siguiendo la cadena ATOM oficial. El cribado provisional de archivos disponibles se sustituyó por los resultados de la cadena completada.

Los originales y volcados con firmas/contactos permanecen fuera del repositorio. Se comparten resúmenes de pruebas, capturas, metadatos de descarga y hashes. Las imágenes de PDF usadas para revisión local no se publican. No se enviaron ofertas, no se usaron credenciales de las plataformas y no se alojó la web públicamente.
