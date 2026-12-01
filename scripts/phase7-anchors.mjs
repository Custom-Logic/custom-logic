import fs from 'node:fs';
import path from 'node:path';
import { PAGES, LABELS } from './seo-data.mjs';

const ROOT = 'F:/projects/custom-logic';
const SKIP = /^(blog_content|blog_templates|docs|prompts|admin|transfer|\.kiro|\.vscode|\.wrangler)\//;
const ARTIFACTS = /^(anime|combined_templates|mobile-menu-tests|original_pos|pos_quote|pos|son_of_anton|404)\.html$/;

function walk(d, out = []) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (['.git', 'node_modules', '.wrangler', '.kiro', '.vscode', 'blog_content', 'blog_templates', 'docs', 'prompts', 'admin', 'transfer'].includes(e.name)) continue;
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}
const files = walk(ROOT).filter((f) => {
  const rel = path.relative(ROOT, f).replace(/\\/g, '/');
  return !SKIP.test(rel) && !ARTIFACTS.test(rel);
});

const GENERIC = /^(explore|explore our products|explore capability|explore capabilities|read|read more|read the article|read the guide|read the report|read the case study|learn more|visit platform|product overview|browse insights|website|click here|here|see the product overview|see the four products|learn about the company|read the tenders-sa case study|start a project|offer details|claim the offer)$/;

function cleanText(html) {
  return html.replace(/<[^>]*>/g, ' ').replace(/&[a-z]+;/g, (m) => ({ '&amp;': '&', '&rarr;': '→', '&nearr;': '↗', '&nbsp;': ' ' }[m] || ' ')).replace(/\s+/g, ' ').trim();
}
function norm(text) {
  return cleanText(text).replace(/[→↗]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
}
function arrowOf(inner) {
  if (/↗|&nearr;/.test(inner)) return ' ↗';
  if (/→|&rarr;/.test(inner)) return ' →';
  return '';
}
function pagePathOf(file) {
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  return '/' + rel.replace(/index\.html$/, '');
}
function hrefPath(href) {
  try {
    const u = new URL(href, 'https://customlogic.tech');
    return u.origin === 'https://customlogic.tech' ? u.pathname : null;
  } catch {
    return null;
  }
}
function pageName(href) {
  const p = hrefPath(href);
  return p && PAGES[p] ? PAGES[p].h1.replace(/\.$/, '') : null;
}
function labelFor(href) {
  if (href.startsWith('mailto:')) return 'Email Custom Logic';
  if (/^https?:/.test(href)) {
    if (/tenders-sa\.org/.test(href)) return 'Visit Tenders-SA';
    if (/aitenderssa\.co\.za/.test(href)) return 'Visit AI Tenders SA';
    if (/psirasecurity\.co\.za/.test(href)) return 'Visit PSiRA Security';
    if (/uniledger\.co\.za/.test(href)) return 'Visit UniLedger';
    return null;
  }
  const p = hrefPath(href);
  if (!p) return null;
  const q = href.split('?')[1] || '';
  if (p === '/') return 'Custom Logic home';
  if (p === '/contact/') {
    if (/intent=partnership/.test(q)) return 'Discuss a partnership';
    if (/intent=enterprise-tenders/.test(q)) return 'Enterprise platform enquiry';
    if (/intent=build-product/.test(q)) return 'Start a software project';
    return 'Contact Custom Logic';
  }
  if (p === '/company/') return 'About Custom Logic';
  if (p === '/company/about/') return 'About Custom Logic';
  if (p === '/company/approach/') return 'Product engineering approach';
  if (p === '/company/technology/') return 'Technology and engineering';
  if (p === '/company/security/') return 'Security and trust';
  if (p === '/company/partners/') return 'Partnerships with Custom Logic';
  if (p === '/services/') return 'Software and AI capabilities';
  if (/^\/services\/[^/]+\/$/.test(p)) return `${LABELS[p]} capability`;
  if (p === '/products/') return 'Custom Logic software products';
  if (/^\/products\/[^/]+\/$/.test(p)) return `${LABELS[p]} product overview`;
  if (p === '/work/') return 'Custom Logic case studies';
  if (/^\/work\/[^/]+\/$/.test(p)) return `${LABELS[p]} case study`;
  if (p === '/insights/') return 'Software and AI insights';
  if (/^\/insights\/[^/]+\/$/.test(p)) return `${LABELS[p]} insights`;
  if (/^\/insights\/[^/]+\/[^/]+\/$/.test(p)) {
    const name = pageName(href);
    return name ? `Read ${name}` : 'Read the insight';
  }
  if (p === '/resources/') return 'Custom Logic resources';
  if (p === '/resources/guides/') return 'Practical software and AI guides';
  if (p === '/resources/research/') return 'Custom Logic research';
  if (/^\/resources\/research\/[^/]+\/$/.test(p)) {
    const name = pageName(href);
    return name ? `Read ${name}` : 'Read the research report';
  }
  if (p === '/engineering/') return 'Production software engineering';
  if (p === '/hosting/') return 'Hostinger hosting offer';
  if (p === '/privacy/') return 'Privacy policy';
  if (p === '/terms/') return 'Terms of use';
  if (PAGES[p]) return PAGES[p].h1.replace(/\.$/, '');
  return null;
}

let total = 0;
const remaining = [];

for (const file of files) {
  const page = pagePathOf(file);
  let html = fs.readFileSync(file, 'utf8');
  const anchors = [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)];
  const byText = new Map();
  for (const m of anchors) {
    const href = (m[1].match(/href\s*=\s*"([^"]*)"/i) || [])[1] || '';
    const n = norm(m[2]);
    if (!n || !href) continue;
    if (!byText.has(n)) byText.set(n, new Set());
    byText.get(n).add(href);
  }

  let changed = 0;
  html = html.replace(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi, (full, attrs, inner) => {
    const href = (attrs.match(/href\s*=\s*"([^"]*)"/i) || [])[1] || '';
    if (!href) return full;
    const n = norm(inner);
    if (!n) return full;
    const generic = GENERIC.test(n);
    const duplicate = (byText.get(n)?.size || 0) > 1;
    if (!generic && !duplicate) return full;
    const label = labelFor(href);
    if (!label) return full;
    const arrow = arrowOf(inner);
    const next = `<a${attrs}>${label}${arrow}</a>`;
    if (next !== full) {
      changed++;
      total++;
    }
    return next;
  });

  if (changed) fs.writeFileSync(file, html);

  // Report any remaining generic or duplicate anchors after rewriting.
  const after = [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)];
  const afterMap = new Map();
  for (const m of after) {
    const href = (m[1].match(/href\s*=\s*"([^"]*)"/i) || [])[1] || '';
    const n = norm(m[2]);
    if (!n || !href) continue;
    if (GENERIC.test(n)) remaining.push(`${page} generic: "${n}" -> ${href}`);
    if (!afterMap.has(n)) afterMap.set(n, new Set());
    afterMap.get(n).add(href);
  }
  for (const [text, hrefs] of afterMap) {
    if (hrefs.size > 1 && !/^(github|linkedin|privacy|terms)$/i.test(text)) {
      remaining.push(`${page} duplicate: "${text}" -> ${[...hrefs].join(' | ')}`);
    }
  }
}

console.log('phase 7: rewrote', total, 'anchors');
console.log('remaining issues', remaining.length);
for (const r of remaining) console.log(' -', r);
