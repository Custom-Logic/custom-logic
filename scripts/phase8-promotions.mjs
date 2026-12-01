import fs from 'node:fs';
import path from 'node:path';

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

let removedBars = 0;
let removedFooter = 0;
let fixedRel = 0;

for (const file of files) {
  let html = fs.readFileSync(file, 'utf8');
  const before = html;

  const bar = /\n<div class="promo-bar">[\s\S]*?<\/div><\/div>/;
  if (bar.test(html)) {
    html = html.replace(bar, '');
    removedBars++;
  }

  const footerLink = /\n<a href="\/hosting\/">[^<]*<\/a>/g;
  const footerMatches = html.match(footerLink);
  if (footerMatches) {
    removedFooter += footerMatches.length;
    html = html.replace(footerLink, '');
  }

  html = html.replace(/<a\b([^>]*hostinger\.com[^>]*)>/gi, (full, attrs) => {
    if (/rel\s*=\s*"[^"]*sponsored[^"]*"/i.test(attrs) && /rel\s*=\s*"[^"]*noopener[^"]*"/i.test(attrs)) return full;
    fixedRel++;
    if (/rel\s*=\s*"[^"]*"/i.test(attrs)) {
      return full.replace(/rel\s*=\s*"([^"]*)"/i, (m, v) => `rel="${[...new Set([...v.split(/\s+/), 'sponsored', 'noopener'].filter(Boolean))].join(' ')}"`);
    }
    return full.replace(/>$/, ' rel="sponsored noopener">');
  });

  if (html !== before) fs.writeFileSync(file, html);
}

console.log('phase 8: removed promo bars', removedBars, '| footer hosting links', removedFooter, '| hostinger rel fixes', fixedRel);

// Verify promotion surfaces on the home page only once.
const home = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const homeHostingerLinks = (home.match(/hostinger\.com/gi) || []).length;
console.log('home hostinger links:', homeHostingerLinks, '| promo bar present:', home.includes('class="promo-bar"'), '| promotion section present:', home.includes('id="hosting-offer"'));
