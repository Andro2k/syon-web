import { TARGET } from '../../src/config.js';

// Hasta la fecha del estreno solo se ve la cuenta atrás; después, la página de estreno, Docs, FAQ, Changelog y la descarga.
const PROTEGIDAS = ['/estreno', '/docs', '/faq', '/changelog', '/descargar'];
const REPO = 'Andro2k/SYON';

// Busca el instalador de la última release publicada. Sin release o sin red devuelve null.
async function ultimoInstalador() {
  try {
    const token = Netlify.env.get('GITHUB_TOKEN');
    const r = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
      headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'syon-web', ...(token && { Authorization: `Bearer ${token}` }) },
    });
    if (!r.ok) return null;
    const { assets = [] } = await r.json();
    return assets.find((a) => /-setup\.exe$/i.test(a.name))?.browser_download_url ?? null;
  } catch {
    return null;
  }
}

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

  if (abierto && url.pathname === '/descargar') {
    const destino = (await ultimoInstalador()) ?? `https://github.com/${REPO}/releases/latest`;
    return new Response(null, { status: 302, headers: { Location: destino, 'Cache-Control': 'no-store' } });
  }
  if (abierto) return protegida ? context.next() : new URL('/estreno/', url);
  if (protegida) return Response.redirect(new URL('/', url), 302);
  return context.next();
};

export const config = { path: ['/', '/index.html', '/descargar', ...['/estreno', '/docs', '/faq', '/changelog'].flatMap((p) => [p, p + '/*'])] };
