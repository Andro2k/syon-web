# WT-1.5.0_06: mockup de la app, fondo animado y logo 3D

**Contexto:** la web debe enseñar cómo es SYON, tener movimiento de fondo como la referencia de rustyfiles y un logo 3D que se pueda girar.

**Cambios**
- `src/components/Mockup.astro` (nuevo): ventana con la interfaz real de SYON (barra lateral con sus grupos y páginas, chat con roles, barra de estado), en colores Tokyo Night y con mensajes que aparecen en bucle. Está marcada como ilustración.
- `src/components/Fondo.astro` (nuevo): luces y rejilla en movimiento, animadas solo con `transform`.
- `src/components/Marquee.astro` (nuevo): cinta de funciones que se desplaza.
- `src/components/Logo3D.astro` y `src/scripts/logo3d.js` (nuevos): logo extruido con three.js, que se gira arrastrando, con inercia y giro lento en reposo. Carga diferida; sin WebGL queda el logo plano.
- `src/assets/syon-mark.svg` (nuevo), `src/layouts/Base.astro`, `src/pages/index.astro` y `src/pages/estreno.astro`.
- Dependencia `three` 0.187.0 (fijada) y versión 1.5.0.

**Verificación:** `npm ci` y `npm run build` tras aplicar los seis parches en un repositorio vacío.
**No verificado:** el aspecto del logo 3D, del mockup y del fondo en un navegador, ni el rendimiento. Las pruebas visuales las hace el autor.

Agente: Claude-D, parcial.
