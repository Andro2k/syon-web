// Pinta la línea de tiempo con lo que devuelve /api/changelog. Todo el texto entra como texto, no como HTML.
const ICONOS = {
  'Añadido': '<circle cx="12" cy="12" r="10"/><path d="M8 12h8M12 8v8"/>',
  'Cambiado': '<path d="M3 12a9 9 0 0 1 15.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 0 1-15.500 6.200L3 16M3 21v-5h5"/>',
  'Corregido': '<path d="M14.7 6.3a1 1 0 0 0 0 1.400l1.600 1.600a1 1 0 0 0 1.400 0l3.800-3.800a6 6 0 0 1-7.900 7.900l-6.900 6.900a2.100 2.100 0 0 1-3-3l6.900-6.900a6 6 0 0 1 7.900-7.900z"/>',
};

function el(etiqueta, props = {}, ...hijos) {
  const nodo = Object.assign(document.createElement(etiqueta), props);
  nodo.append(...hijos);
  return nodo;
}

// Solo **negrita**, `código` y el texto de los [enlaces](url).
function enLinea(texto) {
  return texto
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .split(/(\*\*[^*]+\*\*|`[^`]+`)/)
    .map((p) => {
      if (p.startsWith('**')) return el('b', { textContent: p.slice(2, -2) });
      if (p.startsWith('`')) return el('code', { textContent: p.slice(1, -1) });
      return p;
    });
}

function seccion({ tipo, items }) {
  const titulo = el('h3', { className: tipo.toLowerCase().replace('ñ', 'n') });
  titulo.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONOS[tipo]}</svg>`;
  titulo.append(tipo);
  return el('section', {}, titulo, el('ul', {}, ...items.map((t) => el('li', {}, ...enLinea(t)))));
}

function version(v) {
  const meta = el('div', { className: 'meta' }, el('h2', { textContent: v.version }));
  if (v.fecha) {
    const fecha = new Intl.DateTimeFormat('es', { dateStyle: 'long' }).format(new Date(v.fecha));
    meta.append(el('time', { dateTime: v.fecha, textContent: fecha }));
  } else if (v.pendiente) {
    meta.append(el('span', { textContent: 'Sin publicar' }));
  }
  const enlaces = [['Release', v.release], ['Diff', v.diff]].filter(([, href]) => href);
  if (enlaces.length) meta.append(el('p', {}, ...enlaces.map(([textContent, href]) => el('a', { textContent, href }))));
  return el('article', { className: 'version', id: 'v' + v.version }, meta, el('div', { className: 'notas' }, ...v.secciones.map(seccion)));
}

const lista = document.querySelector('#versiones');
const estado = document.querySelector('#estado');
try {
  const r = await fetch('/api/changelog');
  if (!r.ok) throw new Error(r.status);
  const versiones = await r.json();
  lista.append(...versiones.map(version));
  estado.textContent = versiones.length ? '' : 'Todavía no hay versiones publicadas.';
  // El ancla (#v0.10.1) apunta a un elemento que no existía al cargar la página.
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
} catch {
  estado.textContent = 'No se pudieron cargar las novedades. Puedes verlas en ';
  estado.append(el('a', { href: 'https://github.com/Andro2k/SYON/releases', textContent: 'GitHub' }), '.');
}
