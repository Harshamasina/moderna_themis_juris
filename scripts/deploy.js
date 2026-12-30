// Uploads the build to S3 and clears CloudFront. Run with `npm run deploy` after `npm run build`.
//
// Pages are stored under their exact address ("founder", not "founder.html"), so S3
// answers each one directly. Nothing in the bucket is ever deleted: it also holds
// files that belong to other sites.
import { execFile } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { SITE_URL, pages, redirects } from '../dist-ssr/entry-server.js';

const run = promisify(execFile);
const aws = async (...args) => (await run('aws', [...args, '--no-cli-pager'])).stdout.trim();

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const host = new URL(SITE_URL).host;
const bucket = host.replace(/^www\./, '');

const TYPES = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
};
const FOREVER = 'public,max-age=31536000,immutable';
const ONE_DAY = 'public,max-age=86400';
const ALWAYS_CHECK = 'no-cache';

const upload = (file, key, cache) => {
  const type = TYPES[extname(file)];
  if (!type) throw new Error(`No content type for ${file}`);
  return aws('s3api', 'put-object', '--bucket', bucket, '--key', key, '--body', join(dist, file),
    '--content-type', type, '--cache-control', cache);
};
const redirect = (key, target) =>
  aws('s3api', 'put-object', '--bucket', bucket, '--key', key, '--cache-control', ONE_DAY,
    '--website-redirect-location', `${SITE_URL}${target}`);

const inBatches = async (jobs, size = 6) => {
  for (let i = 0; i < jobs.length; i += size) {
    await Promise.all(jobs.slice(i, i + size).map((job) => job()));
  }
};

const files = readdirSync(dist, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => join(entry.parentPath, entry.name).slice(dist.length + 1).replaceAll('\\', '/'));
const assets = files.filter((file) => file.startsWith('assets/'));
const extras = files.filter((file) => !file.startsWith('assets/') && !file.endsWith('.html'));
const innerPages = pages.filter((page) => page !== '/').map((page) => page.slice(1));
const missing = [...innerPages, 'index', '404'].filter((page) => !existsSync(join(dist, `${page}.html`)));
if (missing.length) throw new Error(`Run \`npm run build\` first. Missing: ${missing.join(', ')}`);

const distributionId = await aws('cloudfront', 'list-distributions', '--output', 'text', '--query',
  `DistributionList.Items[?contains(Aliases.Items, '${host}')].Id | [0]`);
if (!/^E[A-Z0-9]+$/.test(distributionId)) throw new Error(`No CloudFront distribution serves ${host}`);

// Assets go first and the home page last, so no page refers to a file that is not there yet.
await inBatches(assets.map((file) => () => upload(file, file, FOREVER)));
await inBatches(extras.map((file) => () => upload(file, file, ONE_DAY)));
await inBatches([
  () => upload('404.html', '404.html', ALWAYS_CHECK),
  ...innerPages.map((page) => () => upload(`${page}.html`, page, ALWAYS_CHECK)),
  // "/founder/" goes to "/founder".
  ...innerPages.map((page) => () => redirect(`${page}/index.html`, `/${page}`)),
  ...Object.entries(redirects).map(([from, to]) => () => redirect(from.slice(1), to)),
]);
await upload('index.html', 'index.html', ALWAYS_CHECK);

// Passed as a file: a bare "/*" is rewritten by Git Bash on Windows.
const folder = mkdtempSync(join(tmpdir(), 'deploy-'));
const batch = join(folder, 'invalidation.json');
writeFileSync(batch, JSON.stringify({ Paths: { Quantity: 1, Items: ['/*'] }, CallerReference: String(Date.now()) }));
const invalidation = await aws('cloudfront', 'create-invalidation', '--distribution-id', distributionId,
  '--invalidation-batch', `file://${batch}`, '--query', 'Invalidation.Id', '--output', 'text');
rmSync(folder, { recursive: true });

console.log(`Uploaded ${assets.length + extras.length} files, ${pages.length} pages and ${innerPages.length + Object.keys(redirects).length} redirects to ${bucket}`);
console.log(`Invalidation ${invalidation} on ${distributionId}`);
