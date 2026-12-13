# syon-web

Página de SYON con cuenta atrás hasta Navidad (Astro + Netlify).

    npm ci
    npm run dev      # http://localhost:4321
    npm run build    # genera dist/

La fecha y el enlace de descarga se cambian en `src/config.js`.
En Netlify: "Add new project" → "Import an existing project" → elegir este repositorio.

## Estreno
`netlify/edge-functions/estreno.js` muestra `/estreno/` a partir de la fecha de `src/config.js`.
Para verlo antes, crea en Netlify la variable `PREVIEW_KEY` (ámbito Functions), vuelve a
desplegar y abre `/?preview=TU_CLAVE`.
