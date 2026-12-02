# Licitaciones verificadas · 24/11/2026

**Empieza por [Cómo ver y probar la aplicación](COMO_VER_Y_PROBAR.md).** La web ya está generada: con Node.js 24+ puedes ejecutar `node scripts/server.mjs` y abrir http://127.0.0.1:4173/ sin instalar dependencias.

El repositorio incluye código, resultados, capturas y registros de cobertura. Los originales completos de investigación se excluyen por contener firmas o contactos; la compilación conserva sus hashes documentados si no encuentra los PDF. Los enlaces oficiales siguen disponibles en las fichas. Consulta [qué evidencias se comparten](evidence/README.md).

**Empieza por [Cómo ver y probar la aplicación](COMO_VER_Y_PROBAR.md).** La web ya está generada: con Node.js 24+ puedes ejecutar `node scripts/server.mjs` y abrir http://127.0.0.1:4173/ sin instalar dependencias.

El repositorio incluye código, resultados, capturas y registros de cobertura. Los originales completos de investigación se excluyen por contener firmas o contactos; la compilación conserva sus hashes documentados si no encuentra los PDF. Los enlaces oficiales siguen disponibles en las fichas. Consulta [qué evidencias se comparten](evidence/README.md).

3 incluidos, 103 excluidos y 13 pendientes sobre 119 candidatos. Cobertura nacional incompleta. Véanse [informe](output/informe.md), [guion para exponer](output/resumen-exposicion.md) y [QA](output/qa.md).

Requiere Node.js 24+ y npm. En PowerShell:

```powershell
npm.cmd ci --cache .npm-cache
npm.cmd run build
npm.cmd test
npm.cmd start
```

Abrir http://127.0.0.1:4173/; Ctrl+C detiene el servidor. Escucha solo en loopback. La entrada soportada usa servidor, no file://. Con Microsoft Edge instalado y servidor activo: `npm.cmd run test:browser`.

El conjunto ensamblado se exporta desde src/data.ts, con la ampliación documental en src/review-data.ts. Genera web, Markdown, JSON y CSV sin datos sintéticos. Los filtros son fecha oficial del anuncio inicial 24/11/2026, PBL total sin IVA estrictamente menor de 70.000 € y alcance web/software/IA. ICUB se identifica como consultoría técnica relacionada con desarrollo web, sin programación directa. Las licencias estándar solo entran con desarrollo confirmado.

La ampliación está en evidence/recheck/: ZIP y trazas de los 52 ATOM, 24.245 entradas/versiones; consulta PSCP de 257 filas; JSON reciente de Euskadi, pliegos y revisiones de navegador. scripts/process-monthly.mjs procesa el ZIP ya descargado. scripts/integrate-review.mjs reconstruye src/review-data.ts desde baseline.json y las evidencias locales; después ejecutar build. No reconsulta Internet ni inventa verificaciones. Los scripts de investigación separados no son un recolector nacional completo.

Completados: lectura del ZIP agregado de noviembre y consulta concreta del conjunto catalán. Limitados: PLACSP alojadas, menores, histórico territorial y otros canales. «Completa» en una fuente se refiere únicamente al archivo o consulta descritos, nunca a todo un territorio.

Documentos con SHA-256 en output/document-hashes.json. Extracción/render con PDF.js; páginas críticas revisadas visualmente. Sin OCR real: la prueba de escaneado solo verifica su derivación a pendiente.

Seguridad: HTTPS y dominios oficiales exactos, DNS público validado por salto, cuatro redirecciones como máximo. Descarga por defecto 15 s y 8 MiB; configuración acotada a 60 s y 64 MiB para archivos oficiales grandes. Scripts de reintento secuenciales, máximo dos intentos por página. No hay fijación de DNS a la conexión TLS: limitación documentada. ZIP acotado a 64 MiB por miembro y 1 GiB descomprimido total; XML sin DTD. Texto externo mediante textContent, CSP y CSV neutralizado.

Las pruebas cubren reglas, fórmulas, seguridad y coherencia de exportaciones. Edge verifica 390/768/1440 px, teclado, fichas, filtros, fallos y reintentos. No equivale a auditoría WCAG integral. No se usaron credenciales, no se enviaron ofertas ni se publicó la web.
