// Una entrada por versión, la más nueva primero. Las notas completas están en docs/releases del repositorio de SYON.
export const versiones = [
  { version: '0.10.1', fecha: '17 dic 2026', secciones: [
    ['Añadido', [
      'SYON busca actualizaciones al abrir y avisa con una notificación. Se puede desactivar en Ajustes → General.',
      'La barra inferior muestra la pista que suena, los mensajes del chat y el estado de las plataformas.',
      'Botones para volver atrás y adelante entre pantallas.',
      'El instalador incluye LICENCIAS-DE-TERCEROS.txt.',
    ]],
    ['Cambiado', [
      'El chat sin mensajes explica por qué está vacío.',
      'El nombre del artista ya no lleva el «- Topic» que añade YouTube.',
    ]],
  ]},
  { version: '0.10.0', fecha: '17 dic 2026', secciones: [
    ['Añadido', [
      'Chat unificado de Kick y Twitch, con comandos, filtros y antispam.',
      'Recompensas de puntos que muestran imágenes, vídeos o sonidos en OBS.',
      'Voz local (Supertonic-3) y, como alternativas, voces de Windows o de Edge (en línea).',
      'Música de YouTube pedida desde el chat, con cola y playlists.',
      'Overlays para OBS: alertas, chat, música y widgets.',
      'Webhooks salientes, también hacia Discord.',
      'Actualización desde Ajustes → Acerca de, con verificación de la firma.',
    ]],
  ]},
];
