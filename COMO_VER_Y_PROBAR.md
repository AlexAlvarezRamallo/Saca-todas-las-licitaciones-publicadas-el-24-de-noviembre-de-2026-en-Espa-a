# Cómo ver y probar el observatorio

El proyecto contiene una web ya generada en `dist/`. Para verla no necesitas instalar dependencias ni repetir las consultas a las fuentes oficiales.

## 1. Descargar el proyecto

En GitHub, pulsa **Code → Download ZIP** y extrae el ZIP. También puedes clonarlo:

```powershell
git clone https://github.com/AlexAlvarezRamallo/Saca-todas-las-licitaciones-publicadas-el-24-de-noviembre-de-2026-en-Espa-a.git observatorio-licitaciones
cd observatorio-licitaciones
```

Si usas el ZIP, abre una terminal dentro de la carpeta que contiene `package.json`, `dist` y `scripts`.

## 2. Arrancar la web

Necesitas **Node.js 24 o superior** instalado. Compruébalo con:

```powershell
node --version
```

Desde la carpeta del proyecto ejecuta:

```powershell
node scripts/server.mjs
```

Abre **http://127.0.0.1:4173/** en tu navegador. Mantén la terminal abierta. Para detenerlo, pulsa **Ctrl+C**.

La dirección es local: cada persona debe descargar y arrancar su copia. Subir el código al repositorio no publica una web alojada. No abras `dist/index.html` haciendo doble clic: la aplicación necesita cargar el JSON mediante el servidor.

## 3. Qué comprobar en la pantalla

1. Verás **7 incluidos, 458 excluidos y 1 pendiente**, con el aviso **Cobertura incompleta**.
2. El filtro inicial muestra los incluidos. Selecciona **Todos los candidatos** para ver los **466 registros**, como en las capturas compartidas.
3. Busca `Mobility`, `CONMIX-0310/2026` o `006_26001719` y pulsa **Abrir ficha**.
4. Comprueba objeto, importes, duración, pago, baremo, fórmula, cierre, documentos y evidencia por dato. Los enlaces oficiales se abren en otra pestaña y necesitan conexión a Internet.
5. Cambia a **Pendientes** o **Excluidos** para consultar los motivos. Un registro excluido puede tener un presupuesto inferior a 70.000 € y quedar fuera por su fecha o por su objeto.
6. Busca `NO EXISTE 98765` para comprobar el estado sin resultados. Borra la búsqueda para recuperar la lista.
7. Abre y cierra una ficha con **Escape**, recorre controles con **Tab** y prueba un ancho móvil. Las tablas anchas se desplazan horizontalmente dentro de su contenedor.
8. Usa **Informe Markdown**, **Exportar JSON** y **Exportar CSV** para consultar los formatos alternativos. El navegador puede mostrarlos o descargarlos según su configuración.

**Incluido no significa adjudicado.** Significa que cumple los filtros comprobados: anuncio inicial del 24/11/2026, presupuesto total sin IVA menor de 70.000 € y relación con web/software/IA. Las dudas contractuales se señalan en cada ficha. ICUB es consultoría técnica relacionada con proyectos web, sin programación directa. La investigación nacional sigue siendo parcial.

## 4. Leer los resultados sin arrancar la web

- [Resumen para exponer](output/resumen-exposicion.md).
- [Informe completo](output/informe.md).
- [Datos completos en JSON](output/licitaciones.json).
- [Resumen en CSV](output/licitaciones.csv).
- [Fuentes y cobertura](output/fuentes.json).
- [Resultados de las comprobaciones](output/qa.md).

## 5. Reconstruir y ejecutar las pruebas

Esto sí requiere conexión para instalar las dependencias del archivo de bloqueo:

```powershell
npm.cmd ci
npm.cmd run build
npm.cmd test
```

En macOS/Linux usa `npm` en lugar de `npm.cmd`. La compilación utiliza el conjunto documental guardado; no actualiza la investigación ni consulta nuevas licitaciones.

Para probar la interfaz automáticamente, instala Microsoft Edge. Arranca el servidor en una terminal y, en otra terminal dentro de la misma carpeta, ejecuta:

```powershell
npm.cmd run test:browser
```

Las pruebas generan `evidence/browser-results.json` y capturas en `evidence/screenshots/`. El proyecto permite consultar los resultados ya guardados aunque no ejecutes Playwright.

Los documentos originales se enlazan a sus fuentes oficiales. Los PDF y volcados completos de investigación se conservan en el entorno de trabajo y se excluyen del repositorio para evitar publicar firmas y contactos innecesarios. La compilación conserva sus hashes documentados cuando el original no está en la copia descargada; eso no equivale a volver a verificarlo. Los scripts de investigación que requieren esos originales son herramientas de trabajo, no pasos necesarios para ver la aplicación.

## 6. Problemas habituales

| Mensaje o problema | Solución |
| --- | --- |
| `node` no se reconoce | Instala Node.js 24+ y vuelve a abrir la terminal. |
| No encuentra `scripts/server.mjs` | Sitúate en la carpeta que contiene `package.json`. |
| Pantalla de error al abrir con doble clic | Arranca el servidor y usa http://127.0.0.1:4173/. |
| `EADDRINUSE` | El puerto 4173 está ocupado. Si ya arrancaste este proyecto, usa la web existente o detenlo con Ctrl+C. |
| `npm.ps1` bloqueado en PowerShell | Usa `npm.cmd`, como en los ejemplos. |
| Un enlace oficial falla | Puede ser una restricción o caída de la plataforma oficial. No convierte el expediente en verificado; revisa sus evidencias y limitaciones. |
| Veo más de siete tarjetas | Revisa el selector de estado: **Todos los candidatos** muestra 466; **Incluidos** muestra siete. |

Para usar otro puerto en PowerShell:

```powershell
$env:PORT = '4174'
node scripts/server.mjs
```

Abre entonces http://127.0.0.1:4174/. Las pruebas de navegador automatizadas usan el puerto 4173.

Consulta también la [matriz de cobertura territorial](output/cobertura-territorial.md) y el resumen actualizado antes de grabar una demostración.
