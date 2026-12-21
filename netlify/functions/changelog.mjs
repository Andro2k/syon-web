// Arma el changelog desde el repositorio de SYON: las notas salen de docs/releases/vX.Y.Z.md
// y la fecha y los enlaces, de la release publicada. La CDN guarda la respuesta 10 minutos.
const REPO = 'Andro2k/SYON';
const GITHUB = `https://github.com/${REPO}`;
// «Qué incluye» y «Novedades» son los títulos de las primeras notas.
const SECCIONES = { 'añadido': 'Añadido', 'qué incluye': 'Añadido', 'novedades': 'Añadido', 'cambiado': 'Cambiado', 'corregido': 'Corregido' };

// Devuelve [{ tipo, items }] solo con las secciones conocidas; «Instalación» y demás se ignoran.
export function leerNotas(markdown) {
  const grupos = new Map();
  let items = null;
  let abierto = false; // la línea siguiente continúa la viñeta anterior
  for (const linea of markdown.split(/\r?\n/)) {
    const titulo = linea.match(/^##\s+(.+?)\s*$/);
    const vineta = linea.match(/^[-*]\s+(.+)$/);
    if (titulo) {
      const tipo = SECCIONES[titulo[1].toLowerCase()];
      if (tipo && !grupos.has(tipo)) grupos.set(tipo, []);
      items = grupos.get(tipo) ?? null;
      abierto = false;
    } else if (items && vineta) {
      items.push(vineta[1].trim());
      abierto = true;
    } else if (abierto && linea.trim()) {
      items[items.length - 1] += ' ' + linea.trim();
    } else {
      abierto = false;
    }
  }
  return ['Añadido', 'Cambiado', 'Corregido']
    .filter((tipo) => grupos.get(tipo)?.length)
    .map((tipo) => ({ tipo, items: grupos.get(tipo) }));
}

const comparar = (a, b) => a.localeCompare(b, 'en', { numeric: true });

// archivos: [{ version, markdown }]; releases: respuesta de la API de GitHub.
export function armar(archivos, releases) {
  const publicadas = new Map(
    releases.filter((r) => !r.draft && !r.prerelease).map((r) => [r.tag_name.replace(/^v/i, ''), r]),
  );
  const ultima = [...publicadas.keys()].sort(comparar).at(-1);
  const orden = [...archivos].sort((a, b) => comparar(b.version, a.version));
  return orden.map(({ version, markdown }, i) => {
    const release = publicadas.get(version);
    const anterior = publicadas.get(orden[i + 1]?.version);
    return {
      version,
      fecha: release?.published_at ?? null,
      pendiente: !release && (!ultima || comparar(version, ultima) > 0),
      release: release?.html_url ?? null,
      diff: release && anterior ? `${GITHUB}/compare/${anterior.tag_name}...${release.tag_name}` : null,
      secciones: leerNotas(markdown),
    };
  });
}

async function pedir(url) {
  // El token solo se envía a la API.
  const token = url.startsWith('https://api.github.com/') && Netlify.env.get('GITHUB_TOKEN');
  const r = await fetch(url, {
    headers: { 'User-Agent': 'syon-web', ...(token && { Authorization: `Bearer ${token}` }) },
  });
  if (!r.ok) throw new Error(`${r.status} en ${url}`);
  return r;
}

export default async () => {
  try {
    const api = `https://api.github.com/repos/${REPO}`;
    const [carpeta, releases] = await Promise.all(
      [`${api}/contents/docs/releases`, `${api}/releases?per_page=100`].map(async (u) => (await pedir(u)).json()),
    );
    const archivos = await Promise.all(
      carpeta
        .map((f) => ({ url: f.download_url, version: f.name.match(/^v(\d+\.\d+\.\d+)\.md$/)?.[1] }))
        .filter((f) => f.version)
        .map(async ({ url, version }) => ({ version, markdown: await (await pedir(url)).text() })),
    );
    return Response.json(armar(archivos, releases), {
      headers: {
        'Cache-Control': 'public, max-age=0, must-revalidate',
        'Netlify-CDN-Cache-Control': 'public, durable, s-maxage=600, stale-while-revalidate=86400',
      },
    });
  } catch (error) {
    console.error('changelog:', error.message);
    return new Response('No se pudo leer GitHub', { status: 502, headers: { 'Cache-Control': 'no-store' } });
  }
};

export const config = { path: '/api/changelog' };
