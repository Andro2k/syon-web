# WT-1.3.0_04: Docs, FAQ y Changelog

**Contexto:** la web de estreno necesita guía de uso, preguntas frecuentes y novedades. Los datos salen de `README.md`, `docs/aviso-legal.md` y `docs/releases/` del repositorio SYON.

**Cambios**
- Páginas: `src/pages/docs.astro`, `faq.astro` y `changelog.astro`; datos en `src/data/changelog.js`.
- `src/layouts/Base.astro`: la navegación se recibe por parámetro; la cuenta atrás conserva la suya.
- `netlify/edge-functions/estreno.js`: las tres páginas nuevas quedan ocultas hasta la fecha; la vista previa guarda una cookie.
- `src/styles.css`, `README.md` y versión 1.3.0.

**Verificación:** `npm ci` y `npm run build` tras aplicar los cuatro parches en un repositorio vacío, la función con fechas simuladas y capturas.
**No verificado:** la función en Netlify.

Agente: Claude-D, concluido.
