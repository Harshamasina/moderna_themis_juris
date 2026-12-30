// Second half of `npm run build`: writes finished HTML for every page into dist/,
// so crawlers and link previews get the text and metadata without running JavaScript.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_URL, pages, render } from '../dist-ssr/entry-server.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const template = readFileSync(join(dist, 'index.html'), 'utf8');

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const headTags = ({ title, description, url, robots, json }) =>
  [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<meta name="robots" content="${robots}" />`,
    url && `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    url && `<meta property="og:url" content="${url}" />`,
    json &&
      `<script type="application/ld+json" id="structured-data">${json.replace(/</g, '\\u003c')}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ');

const SEO_BLOCK = /<!--seo-->[\s\S]*<!--\/seo-->/;
const ROOT = '<div id="root"></div>';
if (!SEO_BLOCK.test(template) || !template.includes(ROOT)) {
  throw new Error('index.html has lost its <!--seo--> block or its empty #root');
}

const writePage = (route, file) => {
  const { html, head } = render(route);
  if (!html.includes('<h1') || !head) throw new Error(`${route} rendered without a heading or metadata`);
  const page = template
    .replace(/\s*<!-- scripts\/prerender\.js[^\n]*/, '')
    .replace(SEO_BLOCK, () => headTags(head))
    .replace(ROOT, () => `<div id="root">${html}</div>`);
  const target = join(dist, file);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, page);
};

pages.forEach((route) => writePage(route, route === '/' ? 'index.html' : `${route.slice(1)}.html`));
writePage('/404', '404.html');

// The date the pages' text or layout last changed, as committed.
const lastModified = execFileSync('git', ['log', '-1', '--format=%cs', '--', 'src'], {
  cwd: root,
  encoding: 'utf8',
}).trim();
const urls = pages.map(
  (route) => `  <url><loc>${SITE_URL}${route}</loc><lastmod>${lastModified}</lastmod></url>`,
);
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
);

console.log(`Prerendered ${pages.length} pages and 404.html`);
