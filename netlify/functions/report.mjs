// Recibe los reportes de SYON y los reenvía a un webhook de Discord (diseño 019).
// El webhook y la clave viven solo en las variables de entorno de Netlify: DISCORD_WEBHOOK_URL y SYON_REPORT_KEY.
//
// Contrato (lo que enviará el adaptador de SYON):
//   POST /api/report   cabecera `x-syon-key`   cuerpo JSON:
//   { kind: "error"|"sugerencia"|"otro", description, contact?, version, system,
//     log?: string, images?: [{ name, data /* JPEG en base64 */ }] }

const MAX_BODY_CHARS = 5.5 * 1024 * 1024; // Netlify corta en 6 MB
const MAX_DESCRIPTION = 2000;
const MAX_CONTACT = 120;
const MAX_LOG_CHARS = 3 * 1024 * 1024;
const MAX_IMAGES = 3;
const KINDS = new Set(["error", "sugerencia", "otro"]);

const reply = (status, text) => new Response(text ?? null, { status });
const short = (value, max) => typeof value === "string" && value.length > 0 && value.length <= max;

export default async (req) => {
  if (req.method !== "POST") return reply(405);

  const key = Netlify.env.get("SYON_REPORT_KEY");
  const hook = Netlify.env.get("DISCORD_WEBHOOK_URL");
  if (!key || !hook) return reply(500, "servidor sin configurar");
  if (req.headers.get("x-syon-key") !== key) return reply(401);

  const text = await req.text();
  if (text.length > MAX_BODY_CHARS) return reply(413);

  let r;
  try {
    r = JSON.parse(text);
  } catch {
    return reply(400, "JSON no válido");
  }

  const images = Array.isArray(r.images) ? r.images : [];
  const valid =
    r &&
    KINDS.has(r.kind) &&
    short(r.description?.trim(), MAX_DESCRIPTION) &&
    (r.contact == null || short(r.contact, MAX_CONTACT)) &&
    short(r.version, 32) &&
    short(r.system, 64) &&
    (r.log == null || (typeof r.log === "string" && r.log.length <= MAX_LOG_CHARS)) &&
    images.length <= MAX_IMAGES;
  if (!valid) return reply(400, "reporte no válido");

  const form = new FormData();
  const contact = r.contact ? `\nContacto: ${r.contact}` : "";
  const head = `**${r.kind}** · SYON ${r.version} · ${r.system}${contact}\n\n`;
  form.append(
    "payload_json",
    JSON.stringify({
      content: (head + r.description).slice(0, 1990),
      // El texto lo escribe cualquiera: que no pueda mencionar a @everyone ni a nadie.
      allowed_mentions: { parse: [] },
    }),
  );

  let file = 0;
  const attach = (name, blob) => form.append(`files[${file++}]`, blob, name);
  attach("reporte.txt", new Blob([`${head}${r.description}\n`], { type: "text/plain" }));
  if (r.log) attach("syon.log", new Blob([r.log], { type: "text/plain" }));

  for (const [index, image] of images.entries()) {
    const bytes = Buffer.from(String(image?.data ?? ""), "base64");
    const isJpeg = bytes.length > 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
    if (!isJpeg) return reply(400, "captura no válida");
    attach(`captura-${index + 1}.jpg`, new Blob([bytes], { type: "image/jpeg" }));
  }

  const res = await fetch(hook, { method: "POST", body: form });
  if (!res.ok) {
    console.error(`discord contestó ${res.status}`);
    return reply(502);
  }
  return reply(204);
};

export const config = {
  path: "/api/report",
  // Un reporte es raro: 5 por minuto y por IP sobra. Los límites en código exigen `path`.
  rateLimit: { windowLimit: 5, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
