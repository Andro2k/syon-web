# WT-1.6.0_08: fondo con cursor, tema navideño y más información de la app

**Contexto:** el autor pidió que el fondo reaccione al cursor, un tema navideño y más información sobre la app.

**Cambios**
- `src/components/Fondo.astro`: nieve en un canvas que se aparta del cursor, foco de luz cálida que lo sigue y luces verdes, rojas y doradas. Con «reducir movimiento» queda una imagen fija.
- `src/components/Navidad.astro` (nuevo): guirnalda de luces bajo la cabecera y un copo de nieve en las etiquetas.
- `src/scripts/logo3d.js`: luces roja y verde sobre el logo 3D.
- `src/components/Features.astro`: de 3 a 9 herramientas (chat, comandos, recompensas, música, voz, widgets, panel, webhooks, registro y ajustes), con datos de `assets/i18n/es` del repositorio SYON.
- `src/components/Pasos.astro` (nuevo): tres pasos para empezar y requisitos.
- `src/layouts/Base.astro`, `src/pages/index.astro`, `src/pages/estreno.astro` y versión 1.6.0.

**Verificación:** `npm ci` y `npm run build` tras aplicar los ocho parches en un repositorio vacío, y capturas del estreno con el cursor en movimiento.
**No verificado:** rendimiento del fondo en equipos modestos, ni el aspecto en móvil.

Agente: Claude-D, parcial.
