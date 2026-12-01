import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve('F:/projects/custom-logic');
const SKIP_DIRS = new Set(['.git', 'node_modules', '.wrangler', '.kiro', '.vscode', 'blog_content', 'blog_templates', 'docs', 'prompts', 'admin', 'transfer']);
const ROOT_ARTIFACTS = /^(anime|combined_templates|mobile-menu-tests|original_pos|pos_quote|pos|son_of_anton)\.html$/;
const PAGE_SKIP = /^(blog_content|blog_templates|docs|prompts|admin|transfer|\.kiro|\.vscode|\.wrangler)\//;

function pages(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) pages(p, out);
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

const files = pages(ROOT).filter((f) => {
  const rel = path.relative(ROOT, f).replace(/\\/g, '/');
  return !PAGE_SKIP.test(rel) && !ROOT_ARTIFACTS.test(rel);
});

const ARTICLE_DIRS = /^(insights\/[^/]+\/[^/]+|resources\/research\/(ai-business-operations-sa|digital-public-procurement-sa|security-compliance-infrastructure-sa))\/index\.html$/;

let changed = 0;
for (const file of files) {
  const rel = path.relative(ROOT, file).replace(/\\/g, '/');
  let html = fs.readFileSync(file, 'utf8');
  const before = html;

  html = html.replace(/<html lang="en">/i, '<html lang="en-ZA">');

  if (!html.includes('rel="preload" href="/assets/fonts/inter-latin.woff2"')) {
    html = html.replace(
      /<link rel="stylesheet" href="\/site\.css">/i,
      '<link rel="preload" href="/assets/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>\n<link rel="stylesheet" href="/site.css">'
    );
  }

  html = html.replace(/<script src="\/site\.js"><\/script>/i, '<script src="/site.js" defer></script>');

  html = html.replace(/aria-label="Custom Logic home"/g, 'aria-label="CL Custom Logic home"');

  if (ARTICLE_DIRS.test(rel)) {
    const h1 = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1]
      ?.replace(/<[^>]*>/g, ' ')
      .replace(/\s*\|\s*Custom Logic\s*$/i, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (h1 && !/class="breadcrumb"[\s\S]*?aria-current="page"/.test(html)) {
      html = html.replace(
        /(<p class="breadcrumb">[\s\S]*?)<\/p>/i,
        `$1<span>/</span><span aria-current="page">${h1}</span></p>`
      );
    }
  }

  if (rel === 'hosting/index.html') {
    html = html.replace(
      /<p class="breadcrumb"><a href="\/">Home<\/a> \/ Hosting offer<\/p>/i,
      '<p class="breadcrumb"><a href="/">Home</a><span>/</span><span aria-current="page">Hosting offer</span></p>'
    );
  }

  if (html !== before) {
    fs.writeFileSync(file, html);
    changed++;
  }
}

console.log(`phase 2: updated ${changed} of ${files.length} pages`);
