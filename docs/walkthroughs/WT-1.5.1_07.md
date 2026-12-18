# WT-1.5.1_07: avisos de la consola y mockup más fiel

**Contexto:** el autor probó el parche 0006 y aportó una captura de la app real y dos avisos.

**Cambios**
- `src/scripts/logo3d.js`: `trazo.toShapes()` sustituye a `SVGLoader.createShapes`, que three.js marca como obsoleto.
- `src/layouts/Base.astro`: la imagen del pie carga en diferido.
- `src/components/Mockup.astro`: rehecho según la captura de la app (tema negro, ruta de navegación, burbujas con avatar y plataforma, panel de moderación, barra de estado). La imagen de la barra de título también carga en diferido.
- Versión 1.5.1.

**Verificación:** `npm ci` y `npm run build` tras aplicar los siete parches en un repositorio vacío.
**No verificado:** el aspecto en navegador; el autor lo revisa.

Agente: Claude-D, parcial.
