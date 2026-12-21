# WT-1.7.0_09: changelog leído del repositorio de SYON

**Contexto:** el changelog se copiaba a mano en `src/data/changelog.js`. El autor pidió que salga del repositorio y se vea como el de Sonora.

**Cambios**
- `netlify/functions/changelog.mjs` (nuevo): `/api/changelog` lee `docs/releases/vX.Y.Z.md` y las releases de Andro2k/SYON; la CDN lo guarda 10 minutos.
- `src/scripts/changelog.js` (nuevo) y `src/pages/changelog.astro`: línea de tiempo con versión, fecha, Release y Diff a la izquierda, y Añadido, Cambiado y Corregido a la derecha.
- `src/styles.css`, `README.md`, versión 1.7.0; se elimina `src/data/changelog.js`.

Sin release publicada no hay fecha ni enlaces; si la versión es más nueva que la última publicada, se marca «Sin publicar».

**Verificación:** `npm ci` y `npm run build`; el análisis con las notas reales de 0.10.0 y 0.10.1; capturas a 1200 y 390 px con datos simulados.
**No verificado:** la función desplegada en Netlify contra la API de GitHub (en el entorno de pruebas la API respondió 403).

Agente: Claude-C.
