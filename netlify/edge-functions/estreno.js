import { TARGET } from '../../src/config.js';

// Hasta la fecha del estreno solo se ve la cuenta atrás; después, la página de estreno, Docs, FAQ y Changelog.
const PROTEGIDAS = ['/estreno', '/docs', '/faq', '/changelog'];

export default async (request, context) => {
  const url = new URL(request.url);
  const clave = Netlify.env.get('PREVIEW_KEY');

  // Con la clave de vista previa se guarda una cookie para poder recorrer todas las páginas antes de la fecha.
  if (clave && url.searchParams.get('preview') === clave) {
    return new Response(null, { status: 302, headers: {
      Location: '/estreno/',
      'Set-Cookie': `syon_preview=${encodeURIComponent(clave)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=86400`,
    } });
  }
  const conCookie = Boolean(clave) && context.cookies.get('syon_preview') === encodeURIComponent(clave);
  const abierto = Date.now() >= Date.parse(TARGET) || conCookie;
  const protegida = PROTEGIDAS.some((p) => url.pathname === p || url.pathname.startsWith(p + '/'));

  if (abierto) return protegida ? context.next() : new URL('/estreno/', url);
  if (protegida) return Response.redirect(new URL('/', url), 302);
  return context.next();
};

export const config = { path: ['/', '/index.html', ...['/estreno', '/docs', '/faq', '/changelog'].flatMap((p) => [p, p + '/*'])] };
