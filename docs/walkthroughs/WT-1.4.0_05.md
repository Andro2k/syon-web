# WT-1.4.0_05: descarga directa de la última versión

**Contexto:** los botones de descarga deben llevar al instalador de la última versión, no a la página de GitHub.

**Cambios**
- `netlify/edge-functions/estreno.js`: nueva ruta `/descargar`, oculta hasta la fecha, que consulta la última release publicada de Andro2k/SYON y redirige al archivo `*-setup.exe`; sin release o sin red redirige a la página de releases.
- `src/config.js` (`DOWNLOAD_URL = '/descargar'`), `src/layouts/Base.astro` y las páginas de estreno, Docs, FAQ y Changelog: el botón «Descargar» apunta a `/descargar`.
- `src/pages/docs.astro`, `README.md` y versión 1.4.0.

**Verificación:** `npm ci`, `npm run build` tras aplicar los cinco parches en un repositorio vacío, función probada con respuestas simuladas y una consulta real a la API.
**No verificado:** `/descargar` en Netlify ni con una release real publicada.

Agente: Claude-D, concluido.
