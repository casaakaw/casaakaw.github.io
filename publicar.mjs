// Publica ~/casa-akaw/web en here.now (llave HERENOW_API_KEY de ~/mad-center/.env).
//   node web/publicar.mjs          primera vez crea el sitio; despues actualiza el mismo slug
// El slug queda en web/.herenow.json. La llave nunca se imprime.
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, relative, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const RAIZ = dirname(fileURLToPath(import.meta.url));
const KEY = readFileSync('/Users/mattunchi/mad-center/.env', 'utf8').match(/^HERENOW_API_KEY=(.+)$/m)?.[1].trim();
if (!KEY) throw new Error('falta HERENOW_API_KEY');
const ESTADO = join(RAIZ, '.herenow.json');
// here.now cachea js/css hasta un día: cada publicación cambia el ?v= de las páginas
const VER = new Date().toISOString().replace(/\D/g, '').slice(0, 12);
for (const pag of ['index.html', 'gracias.html']) {
  const f = join(RAIZ, pag);
  if (existsSync(f)) writeFileSync(f, readFileSync(f, 'utf8').replace(/\?v=\d+"/g, `?v=${VER}"`));
}
const TIPOS = { '.html': 'text/html; charset=utf-8', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.mp4': 'video/mp4', '.svg': 'image/svg+xml', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json' };
const lista = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? lista(p) : [p]; })
  .filter((p) => TIPOS[extname(p)] && !p.endsWith('publicar.mjs') && !p.endsWith('.herenow.json'));
const archivos = lista(RAIZ).map((p) => ({ p, path: relative(RAIZ, p), size: statSync(p).size, contentType: TIPOS[extname(p)],
  hash: createHash('sha256').update(readFileSync(p)).digest('hex') }));
const H = { Authorization: `Bearer ${KEY}`, 'X-HereNow-Client': 'claude-code/publish', 'Content-Type': 'application/json' };
async function api(metodo, ruta, cuerpo) {
  const r = await fetch(`https://here.now${ruta}`, { method: metodo, headers: H, body: cuerpo ? JSON.stringify(cuerpo) : undefined });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`${metodo} ${ruta} -> ${r.status} ${JSON.stringify(j).slice(0, 300)}`);
  return j;
}
const previo = existsSync(ESTADO) ? JSON.parse(readFileSync(ESTADO, 'utf8')) : null;
const files = archivos.map(({ path, size, contentType, hash }) => ({ path, size, contentType, hash }));
let r;
if (previo?.slug) r = await api('PUT', `/api/v1/publish/${previo.slug}`, { files });
else {
  try { r = await api('POST', '/api/v1/publish', { files, slug: process.argv[2] || 'casa-akaw' }); }
  catch (e) { console.log('slug propio no disponible, se usa el asignado:', e.message.slice(0, 160)); r = await api('POST', '/api/v1/publish', { files }); }
}
const slug = r.slug || r.site?.slug, ups = r.upload?.uploads || [];
for (const u of ups) {
  const a = archivos.find((x) => x.path === u.path);
  const s = await fetch(u.url, { method: 'PUT', headers: { 'Content-Type': a.contentType, ...(u.headers || {}) }, body: readFileSync(a.p) });
  if (!s.ok) throw new Error(`subida ${u.path}: ${s.status}`);
}
const fin = await api('POST', `/api/v1/publish/${slug}/finalize`, { versionId: r.upload.versionId });
writeFileSync(ESTADO, JSON.stringify({ slug, siteUrl: fin.siteUrl }, null, 2));
console.log('subidos', ups.length, 'de', files.length, '·', fin.siteUrl);
