import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('../', import.meta.url)));

function* pages(dir = '') {
  for (const entry of readdirSync(dir || '.', { withFileTypes: true })) {
    const path = dir + entry.name;
    if (/^[._]/.test(entry.name) || entry.name === 'node_modules') continue;
    if (entry.isDirectory()) yield* pages(path + '/');
    if (entry.isFile() && path.endsWith('.html') && path !== '404.html') yield path;
  }
}

// O HTML do site usa valores de atributos entre aspas.
function metadata(file) {
  const head = readFileSync(file, 'utf8').split(/<\/head>/i, 1)[0].replace(/<!--[\s\S]*?-->/g, '');
  const values = new Map();
  for (const [tag] of head.matchAll(/<(?:link|meta)\b[^>]*>/gi)) {
    const attrs = Object.fromEntries([...tag.matchAll(/([\w-]+)\s*=\s*(["'])(.*?)\2/g)]
      .map(([, key, , value]) => [key.toLowerCase(), value]));
    const key = attrs.rel || attrs.property || attrs.name;
    if (key) values.set(key.toLowerCase(), attrs.href ?? attrs.content);
  }
  return values;
}

const base = new URL(metadata('index.html').get('canonical'));
if (base.protocol !== 'https:' || !base.href.endsWith('/')) {
  throw new Error('Use a URL HTTPS da pasta do site como canonical em index.html.');
}

const urls = [];
for (const file of pages()) {
  const meta = metadata(file);
  if (/\b(noindex|none)\b/i.test(meta.get('robots'))) continue;
  const path = file.split('/').map(encodeURIComponent).join('/').replace(/(^|\/)index\.html$/, '$1');
  const url = new URL(path, base).href;
  if (meta.get('canonical') !== url || meta.get('og:url') !== url) {
    throw new Error(`${file} precisa usar ${url} em canonical e og:url.`);
  }
  for (const [name, target] of [['icon', 'favicon.ico'], ['sitemap', 'sitemap.xml']]) {
    if (new URL(meta.get(name), url).href !== new URL(target, base).href) {
      throw new Error(`${file} precisa apontar para ${target} na raiz do site.`);
    }
  }
  const image = meta.get('og:image');
  if (!image?.startsWith(base.href) || !existsSync(decodeURIComponent(image.slice(base.href.length))) ||
      image !== meta.get('twitter:image') || !meta.get('og:image:alt')) {
    throw new Error(`${file} precisa de uma imagem local válida para compartilhamento e um texto alternativo.`);
  }
  urls.push(url);
}

if (!urls.includes(base.href) || !existsSync('favicon.ico')) throw new Error('Confira a página inicial e o favicon.');
const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.sort().map(url => `  <url><loc>${url.replaceAll('&', '&amp;')}</loc></url>`),
  '</urlset>',
  ''
].join('\n');

if (process.argv.includes('--check')) {
  if (!existsSync('sitemap.xml') || readFileSync('sitemap.xml', 'utf8').replaceAll('\r\n', '\n') !== xml) {
    throw new Error('Mapa desatualizado. Execute node _scripts/sitemap.mjs.');
  }
} else {
  writeFileSync('sitemap.xml', xml);
}
console.log(`sitemap.xml contém ${urls.length} página(s) pública(s).`);
