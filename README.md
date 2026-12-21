# syon-web

Página de SYON con cuenta atrás hasta Navidad (Astro + Netlify).

    npm ci
    npm run dev      # http://localhost:4321
    npm run build    # genera dist/

La fecha y el enlace de descarga se cambian en `src/config.js`.
En Netlify: "Add new project" → "Import an existing project" → elegir este repositorio.

## Estreno
`netlify/edge-functions/estreno.js` muestra `/estreno/`, `/docs`, `/faq`, `/changelog` y `/descargar` a partir de la fecha de `src/config.js`.
Para verlo antes, crea en Netlify la variable `PREVIEW_KEY` (ámbito Functions), vuelve a
desplegar y abre `/?preview=TU_CLAVE` (guarda una cookie para recorrer todas las páginas).
`/changelog` se arma solo (`netlify/functions/changelog.mjs`): las notas salen de `docs/releases/vX.Y.Z.md` de Andro2k/SYON
(secciones `## Añadido`, `## Cambiado` y `## Corregido`) y la fecha y los enlaces, de la release publicada. Un cambio tarda
unos 10 minutos en verse. Con `npm run dev` la función no está disponible: usa `npx netlify dev`.

`/descargar` redirige al instalador `*-setup.exe` de la última release publicada de Andro2k/SYON (las que están en borrador no cuentan).
Si GitHub limitara las consultas, crea la variable `GITHUB_TOKEN` (un token sin permisos) para subir el límite.
