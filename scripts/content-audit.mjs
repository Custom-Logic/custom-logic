import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const ROOT = path.resolve(process.argv.includes('--root')
  ? process.argv[process.argv.indexOf('--root') + 1]
  : process.cwd());
const STRICT = process.argv.includes('--strict');
const JSON_OUTPUT = process.argv.includes('--json');

const EXEMPT_FLOORS = new Set([
  '/privacy/',
  '/terms/',
  '/hosting/',
]);

function floorFor(url) {
  if (url === '/') return { type: 'home', floor: 1200 };
  if (url === '/privacy/' || url === '/terms/') return { type: 'legal', floor: null };
  if (url === '/hosting/') return { type: 'offer', floor: null };
  if (url === '/contact/') return { type: 'contact', floor: 400 };
  if (url === '/engineering/') return { type: 'engineering', floor: 800 };
  if (url === '/company/') return { type: 'company hub', floor: 800 };
  if (url === '/company/partners/') return { type: 'company', floor: 600 };
  if (/^\/company\/[^/]+\/$/.test(url)) return { type: 'company', floor: 800 };
  if (url === '/insights/') return { type: 'hub', floor: 600 };
  if (/^\/insights\/[^/]+\/$/.test(url)) return { type: 'category hub', floor: 500 };
  if (/^\/insights\//.test(url)) return { type: 'article', floor: 1200 };
  if (/^\/services\/[^/]+\/$/.test(url)) return { type: 'service', floor: 1200 };
  if (url === '/services/') return { type: 'hub', floor: 600 };
  if (/^\/products\/[^/]+\/$/.test(url)) return { type: 'product', floor: 1000 };
  if (url === '/products/') return { type: 'hub', floor: 600 };
  if (/^\/work\/[^/]+\/$/.test(url)) return { type: 'case study', floor: 1200 };
  if (url === '/work/') return { type: 'hub', floor: 600 };
  if (url === '/resources/research/citation/') return { type: 'utility', floor: 400 };
  if (/^\/resources\/research\/[^/]+\/$/.test(url)) return { type: 'research report', floor: 1500 };
  if (/^\/resources\//.test(url)) return { type: 'hub', floor: 600 };
  return { type: 'other', floor: 600 };
}

function fileFor(url) {
  return url === '/'
    ? path.join(ROOT, 'index.html')
    : path.join(ROOT, url.replace(/^\//, ''), 'index.html');
}

function stripMain(html) {
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  const main = mainMatch ? mainMatch[1] : html;
  return main
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z0-9#]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const sitemap = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>https:\/\/customlogic\.tech([^<]*)<\/loc>/g)].map((m) => m[1]);

const rows = [];
const paragraphOwners = new Map();
const phaseHooks = [];
const brokenLinks = [];
const missingFiles = [];

for (const url of urls) {
  const file = fileFor(url);
  if (!fs.existsSync(file)) {
    missingFiles.push(url);
    continue;
  }
  const html = fs.readFileSync(file, 'utf8');
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  const main = mainMatch ? mainMatch[1] : '';
  const text = stripMain(html);
  const words = text ? text.split(' ').filter(Boolean).length : 0;
  const { type, floor } = floorFor(url);
  const exempt = EXEMPT_FLOORS.has(url) || floor === null;
  const status = exempt ? 'review' : words < floor ? 'below' : 'ok';
  rows.push({ url, type, words, floor, status, exempt });

  for (const match of html.matchAll(/data-[a-z-]+\s*=\s*"phase\d+"|<!--[\s\S]*?phase\d+[\s\S]*?-->/gi)) {
    phaseHooks.push({ url, hook: match[0] });
  }

  const mainWithoutCards = main.replace(/<article\b[^>]*class="[^"]*\bcard\b[^"]*"[^>]*>[\s\S]*?<\/article>/gi, ' ');
  const paragraphs = [...mainWithoutCards.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
    .map((m) => m[1].replace(/<[^>]+>/g, ' ').replace(/&[a-z0-9#]+;/gi, ' ').replace(/\s+/g, ' ').trim())
    .filter((t) => t.length > 80);
  for (const p of paragraphs) {
    if (!paragraphOwners.has(p)) paragraphOwners.set(p, new Set());
    paragraphOwners.get(p).add(url);
  }

  for (const match of html.matchAll(/href="(\/[^"#?]*)/g)) {
    const link = match[1];
    if (link.startsWith('/assets/') || link.startsWith('/api/')) continue;
    const candidates = [path.join(ROOT, link.replace(/^\//, '')), path.join(ROOT, link.replace(/^\//, ''), 'index.html')];
    const clean = candidates.some((candidate) => {
      try {
        return fs.statSync(candidate).isFile();
      } catch {
        return false;
      }
    });
    if (!clean) brokenLinks.push({ url, link });
  }
}

const duplicateParagraphs = [...paragraphOwners.entries()]
  .filter(([text, owners]) => owners.size > 1 && !text.includes('Maintained by the Custom Logic SA engineering team'))
  .map(([text, owners]) => ({ text, owners: [...owners] }));

const below = rows.filter((row) => row.status === 'below');
const summary = {
  total: urls.length,
  ok: rows.filter((row) => row.status === 'ok').length,
  below: below.length,
  review: rows.filter((row) => row.status === 'review').length,
  severe: rows.filter((row) => row.words < 300 && !row.exempt).length,
  phaseHooks: phaseHooks.length,
  duplicateParagraphs: duplicateParagraphs.length,
  brokenLinks: brokenLinks.length,
  missingFiles: missingFiles.length,
};

if (JSON_OUTPUT) {
  console.log(JSON.stringify({ summary, rows, phaseHooks, duplicateParagraphs, brokenLinks, missingFiles }, null, 2));
} else {
  console.log(`Content audit: ${summary.total} pages | ok ${summary.ok} | below floor ${summary.below} | review ${summary.review} | severe ${summary.severe}`);
  if (below.length) {
    console.log('\nBelow floor:');
    for (const row of below.sort((a, b) => a.words - b.words)) {
      console.log(`  ${row.url}  ${row.words}/${row.floor}  (${row.type}, ${row.floor - row.words} short)`);
    }
  }
  if (phaseHooks.length) {
    console.log('\nPhase hooks found:');
    for (const item of phaseHooks) console.log(`  ${item.url}  ${item.hook}`);
  }
  if (duplicateParagraphs.length) {
    console.log('\nDuplicate paragraphs:');
    for (const item of duplicateParagraphs) console.log(`  ${item.owners.join(' | ')} :: ${item.text.slice(0, 100)}`);
  }
  if (brokenLinks.length) {
    console.log('\nBroken internal links:');
    for (const item of brokenLinks) console.log(`  ${item.url} -> ${item.link}`);
  }
  if (missingFiles.length) {
    console.log('\nSitemap URLs without files:');
    for (const url of missingFiles) console.log(`  ${url}`);
  }
}

if (STRICT && (below.length || phaseHooks.length || brokenLinks.length || missingFiles.length)) {
  process.exitCode = 1;
}
