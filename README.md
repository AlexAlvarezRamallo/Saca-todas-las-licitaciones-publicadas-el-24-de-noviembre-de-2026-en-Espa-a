# Observatorio de licitaciones · 24/11/2026

**8 incluidos, 482 excluidos y 2 pendientes; 492 candidatos. Cobertura no certificada como exhaustiva.**

Empieza por [cómo ver y probar](COMO_VER_Y_PROBAR.md). Con Node.js 24+ y el proyecto descargado, ejecuta:

```powershell
node scripts/server.mjs
```

Abre http://127.0.0.1:4173/. No hace falta instalar dependencias para ver la web preparada. La URL es local y no es una web alojada. Ctrl+C detiene el servidor.

Para reconstruir y probar:

```powershell
npm.cmd ci
npm.cmd run build
npm.cmd test
```

En macOS/Linux usa npm. Con Edge y servidor activo, npm.cmd run test:browser ejecuta las comprobaciones de interfaz.

- [Informe y fichas completas](output/informe.md)
- [Guion/resumen para exponer](output/resumen-exposicion.md)
- [Cobertura: 17 comunidades y 2 ciudades](output/cobertura-territorial.md)
- [JSON](output/licitaciones.json), [CSV](output/licitaciones.csv), [fuentes](output/fuentes.json), [búsquedas](output/busquedas.json)
- [QA](output/qa.md), [capturas](evidence/screenshots), [hashes documentales](output/document-hashes.json)

Se usa fecha oficial del anuncio inicial y PBL total sin IVA <70.000 €. La implantación, migración personalizada y adaptación técnica de software se incluyen cuando el pliego las exige, identificando su alcance. No se equiparan licencias o hardware sin esos trabajos a desarrollo.

Canales procesados: ventana estatal de 29 páginas, ZIP de menores (98 ATOM/48.603 entradas) y ZIP agregado (52 ATOM/24.245 entradas). Las consultas territoriales concretas y sus límites se describen en la matriz. Invox Galicia sigue pendiente por HTTP 500 y PPT inaccesible. No se promete coincidencia con una lista de referencia no facilitada.

Los originales documentales y volcados completos quedan fuera del repositorio por contener firmas/contactos. La compilación conserva los hashes documentados si no encuentra los PDF; no equivale a una nueva descarga o auditoría. Los scripts de investigación necesitan originales locales; no son necesarios para arrancar la web. El conjunto ensamblado es src/review-data.ts, exportado por src/data.ts.

Descargas generales: HTTPS, lista exacta de dominios, DNS público por salto, cuatro redirecciones, 15 s/8 MiB por defecto y configuración acotada. Investigación nacional: ZIP acotado a 256 MiB/15 min, inactividad 30 s; ATOM grandes hasta 32 MiB/3 min ; cadena ATOM secuencial y precarga con hasta tres solicitudes simultáneas. El ZIP estatal agotó su tiempo; la ventana se completó después mediante su cadena ATOM. Miembros ZIP de hasta 64 MiB, total descomprimido hasta 3 GiB; CRC comprobado al reutilizar miembros del ZIP parcial. DNS no fijado a TLS: limitación documentada. No se ejecutan instrucciones externas.

Segunda pasada: 179 ATOM sin filtro temático y API vasca: consulta inicial de 16 páginas y ampliación de 51 páginas (2.547 IDs únicos, 282 con primera publicación el 24). Nuevo incluido: Barakaldo, por implantación/integración de IA comercial con búsqueda de vídeo por texto libre. Pendientes: Invox (PPT inaccesible) y Mutua Montañesa (programación de una mejora opcional). Se documentan doce rutas territoriales a PLACSP; véase la matriz territorial.

Las cabeceras actuales se contrastaron en ambos dominios oficiales. El canal estatal recibido declara actualización del 30/11 y el agregado del 02/12; esta diferencia queda documentada. El contraste posterior añadió 13 páginas y 125 IDs del día objetivo sin nuevas coincidencias temáticas de presupuesto bajo.

Andalucía: consulta posterior completada con 15 páginas solapadas, 2.300 registros únicos y 14 candidatos tecnológicos descartados por fecha/tipo de publicación; ningún nuevo incluido. La consulta incluye anuncios del 24 actualizados después.
