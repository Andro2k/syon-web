import { TARGET } from '../../src/config.js';

// Decide en el servidor qué página se ve: la cuenta atrás o el estreno.
export default async (request, context) => {
  const url = new URL(request.url);
  const clave = Netlify.env.get('PREVIEW_KEY');
  const abierto = Date.now() >= Date.parse(TARGET)
    || Boolean(clave && url.searchParams.get('preview') === clave);
  const esEstreno = url.pathname.startsWith('/estreno');

  if (abierto) return esEstreno ? context.next() : new URL('/estreno/' + url.search, url);
  if (esEstreno) return Response.redirect(new URL('/', url), 302);
  return context.next();
};

export const config = { path: ['/', '/index.html', '/estreno', '/estreno/*'] };
