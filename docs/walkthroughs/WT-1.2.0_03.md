# WT-1.2.0_03: estreno automático

**Contexto:** la página de estreno debe aparecer sola al terminar la cuenta atrás.

**Cambios**
- Servidor: `netlify/edge-functions/estreno.js`.
- Presentación: `src/layouts/Base.astro` (nuevo), `src/pages/estreno.astro` (nuevo), `src/pages/index.astro`.
- `src/components/Countdown.astro` recarga la página al llegar a cero.
- `README.md` y versión 1.2.0.

**Verificación:** `npm ci`, `npm run build` sobre un clon limpio y la función probada en Node con fechas simuladas.
**No verificado:** la función en Netlify.

Agente: Claude-D, concluido.
