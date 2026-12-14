import fs from 'node:fs';
import path from 'node:path';
import { PAGES, SITE, BRAND, DEFAULT_OG, OG_DIR, FONT_PRELOAD, breadcrumbsFor, ogSlug } from './seo-data.mjs';

const ROOT = path.resolve('F:/projects/custom-logic');
const WITH_JSONLD = process.env.SEO_JSONLD !== '0';
const SKIP_DIRS = new Set(['.git', 'node_modules', '.wrangler', '.kiro', '.vscode', 'blog_content', 'blog_templates', 'docs', 'prompts', 'admin', 'transfer']);
const ROOT_ARTIFACTS = /^(anime|combined_templates|mobile-menu-tests|original_pos|pos_quote|pos|son_of_anton|404)\.html$/;

const ORG_ID = SITE + '/#organization';
const WEBSITE_ID = SITE + '/#website';
const ORG = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'Custom Logic SA Pty Ltd',
  alternateName: 'Custom Logic SA',
  url: SITE + '/',
  logo: { '@type': 'ImageObject', url: SITE + '/assets/og/custom-logic-logo.png', width: 512, height: 512 },
  image: SITE + DEFAULT_OG,
  description: 'A South African software product engineering company that builds, owns and operates intelligent platforms, data systems and workflow automation products.',
  identifier: '2024/853353/07',
  email: 'info@customlogic.tech',
  address: { '@type': 'PostalAddress', addressCountry: 'ZA' },
  areaServed: { '@type': 'Country', name: 'South Africa' },
  sameAs: [
    'https://www.linkedin.com/company/custom-logic-sa-pty-ltd',
    'https://github.com/Custom-Logic',
  ],
};
const WEBSITE = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: SITE + '/',
  name: BRAND,
  publisher: { '@id': ORG_ID },
  inLanguage: 'en-ZA',
};
const HOSTINGER_URL = 'https://www.hostinger.com?REFERRALCODE=K8MMOBIUSRLS';
const OFFER = (pageUrl) => ({
  '@context': 'https://schema.org',
  '@type': 'Offer',
  '@id': SITE + '/#hostinger-offer',
  name: 'Hostinger web hosting - 60% off',
  description: "Get 60% off eligible Hostinger web hosting plans through Custom Logic SA's referral link. Discount and eligibility are set by Hostinger and subject to change.",
  url: HOSTINGER_URL,
  category: 'Web hosting',
  availability: 'https://schema.org/InStock',
  seller: { '@type': 'Organization', name: 'Hostinger', url: 'https://www.hostinger.com' },
  offeredBy: { '@id': ORG_ID },
  eligibleRegion: { '@type': 'Country', name: 'South Africa' },
  mainEntityOfPage: pageUrl,
});
const FAQ = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    ['What is the Hostinger 60% off offer?', "Through Custom Logic SA's referral link, Hostinger offers 60% off eligible web hosting plans. The discount is applied by Hostinger at checkout and can change."],
    ['How do I claim the discount?', 'Use the Claim 60% off button on this page. It opens Hostinger with our referral code, and the available discount is shown at checkout.'],
    ['Does Custom Logic SA earn from this offer?', 'Yes. If you sign up through our referral link, we may earn a commission at no extra cost to you. The price you pay is set by Hostinger.'],
    ['Is the Hostinger offer available in South Africa?', 'The referral link works worldwide, including South Africa. Plan availability, pricing and currency are set by Hostinger for your region.'],
    ['Who is Hostinger?', 'Hostinger is a web hosting provider offering shared, WordPress, cloud and VPS hosting plans for websites, stores and applications.'],
  ].map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
};

function esc(value) {
  return String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function iso(date) {
  return `${date}T00:00:00+02:00`;
}

function ogImageFor(pathname) {
  const file = path.join(ROOT, OG_DIR.replace(/^\//, ''), ogSlug(pathname) + '.png');
  return fs.existsSync(file) ? OG_DIR + '/' + ogSlug(pathname) + '.png' : DEFAULT_OG;
}

function iconsHead() {
  const has = (f) => fs.existsSync(path.join(ROOT, f));
  const lines = [];
  if (has('favicon.ico')) lines.push('<link rel="icon" href="/favicon.ico" sizes="48x48">');
  if (has('favicon.svg')) lines.push('<link rel="icon" href="/favicon.svg" type="image/svg+xml">');
  if (has('favicon-96x96.png')) lines.push('<link rel="icon" href="/favicon-96x96.png" type="image/png" sizes="96x96">');
  if (has('apple-touch-icon.png')) lines.push('<link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180">');
  if (has('site.webmanifest')) lines.push('<link rel="manifest" href="/site.webmanifest">');
  lines.push('<meta name="theme-color" content="#0B3D2E">');
  return lines.join('\n');
}

function breadcrumbLd(pathname) {
  const crumbs = breadcrumbsFor(pathname);
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': SITE + pathname + '#breadcrumb',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: SITE + c.url })),
  };
}

function decodeEntities(value) {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&rarr;|&nearr;/g, '')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

function plainText(html) {
  return decodeEntities(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
}

function faqItemsFromHtml(html) {
  const main = (html.match(/<main[^>]*>([\s\S]*?)<\/main>/i) || [])[1] || '';
  const items = [];
  for (const section of main.match(/<section[\s\S]*?<\/section>/gi) || []) {
    if (!/<p class="eyebrow">[^<]*FAQ[^<]*<\/p>/i.test(section)) continue;
    for (const card of section.matchAll(/<article[^>]*>([\s\S]*?)<\/article>/gi)) {
      const q = card[1].match(/<h3[^>]*>([\s\S]*?)<\/h3>/i);
      const a = card[1].match(/<p[^>]*>([\s\S]*?)<\/p>/i);
      if (!q || !a) continue;
      const question = plainText(q[1]);
      const answer = plainText(a[1]);
      if (question && answer) items.push({ question, answer });
    }
  }
  return items;
}

function jsonLdFor(pathname, data, ogImage, faqItems = []) {
  const pageUrl = SITE + pathname;
  const blocks = [ORG, WEBSITE, breadcrumbLd(pathname)];
  const image = { '@type': 'ImageObject', url: SITE + ogImage, width: 1200, height: 630 };
  const pageType = data.type === 'about' ? 'AboutPage' : data.type === 'contact' ? 'ContactPage' : 'WebPage';

  if (data.type === 'hub') {
    const items = data.items || [];
    const page = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': pageUrl + '#webpage',
      url: pageUrl,
      name: data.title,
      description: data.description,
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ORG_ID },
      inLanguage: 'en-ZA',
      primaryImageOfPage: image,
    };
    if (items.length) {
      page.mainEntity = {
        '@type': 'ItemList',
        '@id': pageUrl + '#itemlist',
        numberOfItems: items.length,
        itemListElement: items.map((it) => ({ '@type': 'ListItem', position: it.position, name: it.name, url: SITE + it.url })),
      };
    }
    blocks.push(page);
  } else if (['article', 'case', 'report'].includes(data.type)) {
    const author = data.author || { name: 'Custom Logic SA Editorial', url: '/company/about/' };
    const authorNode = author.type === 'Person'
      ? { '@type': 'Person', name: author.name, url: SITE + author.url }
      : { '@type': 'Organization', name: author.name, url: SITE + author.url };
    const node = {
      '@context': 'https://schema.org',
      '@type': data.type === 'report' ? 'Report' : 'Article',
      '@id': pageUrl + '#article',
      headline: data.h1,
      description: data.description,
      image,
      datePublished: iso(data.published),
      dateModified: iso(data.modified),
      author: authorNode,
      publisher: { '@id': ORG_ID },
      mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
      inLanguage: 'en-ZA',
      isPartOf: { '@id': WEBSITE_ID },
    };
    if (data.type !== 'report') node.articleSection = data.section;
    blocks.push(node);
  } else if (data.type === 'service') {
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': pageUrl + '#service',
      name: data.h1.replace(/\.$/, ''),
      serviceType: data.serviceType,
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'South Africa' },
      description: data.description,
      url: pageUrl,
    });
  } else if (data.type === 'product') {
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      '@id': pageUrl + '#software',
      name: data.productName,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: pageUrl,
      description: data.description,
      provider: { '@id': ORG_ID },
      publisher: { '@id': ORG_ID },
      image,
      sameAs: [data.externalUrl],
      mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
      inLanguage: 'en-ZA',
    });
  } else {
    blocks.push({
      '@context': 'https://schema.org',
      '@type': pageType,
      '@id': pageUrl + '#webpage',
      url: pageUrl,
      name: data.title,
      description: data.description,
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ORG_ID },
      inLanguage: 'en-ZA',
      primaryImageOfPage: image,
    });
  }

  if (data.offer) blocks.push(OFFER(pageUrl));
  if (data.type === 'hosting') {
    blocks.push(FAQ);
  } else if (faqItems.length) {
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': pageUrl + '#faq',
      mainEntity: faqItems.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    });
  }
  return blocks;
}

function buildHead(pathname, data, faqItems = []) {
  const pageUrl = SITE + pathname;
  const ogImage = ogImageFor(pathname);
  const isArticle = ['article', 'case', 'report'].includes(data.type);
  const ogAlt = `${data.h1.replace(/\.$/, '')} | Custom Logic SA`;
  const lines = [
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width,initial-scale=1">',
    `<title>${esc(data.title)}</title>`,
    `<meta name="description" content="${esc(data.description)}">`,
    `<link rel="canonical" href="${pageUrl}">`,
    `<link rel="preload" href="${FONT_PRELOAD}" as="font" type="font/woff2" crossorigin>`,
    '<link rel="preload" href="/assets/fonts/dm-mono-400-latin.woff2" as="font" type="font/woff2" crossorigin>',
    '<link rel="preload" href="/assets/fonts/dm-mono-500-latin.woff2" as="font" type="font/woff2" crossorigin>',
    '<link rel="stylesheet" href="/site.css">',
  ];
  const icons = iconsHead();
  if (icons) lines.push(icons);
  lines.push(
    `<meta property="og:title" content="${esc(data.title)}">`,
    `<meta property="og:description" content="${esc(data.description)}">`,
    `<meta property="og:url" content="${pageUrl}">`,
    `<meta property="og:type" content="${isArticle ? 'article' : 'website'}">`,
    `<meta property="og:site_name" content="${BRAND}">`,
    '<meta property="og:locale" content="en_ZA">',
    `<meta property="og:image" content="${SITE + ogImage}">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    `<meta property="og:image:alt" content="${esc(ogAlt)}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${esc(data.title)}">`,
    `<meta name="twitter:description" content="${esc(data.description)}">`,
    `<meta name="twitter:image" content="${SITE + ogImage}">`,
    `<meta name="twitter:image:alt" content="${esc(ogAlt)}">`
  );
  if (isArticle && data.published) {
    lines.push(
      `<meta property="article:published_time" content="${iso(data.published)}">`,
      `<meta property="article:modified_time" content="${iso(data.modified)}">`,
      `<meta property="article:author" content="${esc(data.author.name)}">`,
      `<meta property="article:section" content="${esc(data.section)}">`
    );
  }
  if (WITH_JSONLD) {
    for (const block of jsonLdFor(pathname, data, ogImage, faqItems)) {
      lines.push(`<script type="application/ld+json">${JSON.stringify(block)}</script>`);
    }
  }
  return `<head>\n${lines.join('\n')}\n</head>`;
}

function buildBreadcrumb(pathname) {
  const crumbs = breadcrumbsFor(pathname);
  if (crumbs.length < 2) return null;
  const parts = crumbs.map((c, i) => {
    if (i === crumbs.length - 1) return `<span aria-current="page">${esc(c.name)}</span>`;
    return `<a href="${c.url}">${esc(c.name)}</a>`;
  });
  return `<p class="breadcrumb">${parts.join('<span>/</span>')}</p>`;
}

let changed = 0;
let processed = 0;
for (const [pathname, data] of Object.entries(PAGES)) {
  const file = path.join(ROOT, pathname === '/' ? 'index.html' : pathname.replace(/^\//, '') + 'index.html');
  if (!fs.existsSync(file)) {
    console.warn('missing file for', pathname);
    continue;
  }
  processed++;
  let html = fs.readFileSync(file, 'utf8');
  const before = html;

  const oldHead = (html.match(/<head>([\s\S]*?)<\/head>/i) || [])[1] || '';
  const oldLd = (oldHead.match(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g) || []).join('\n');
  const faqItems = faqItemsFromHtml(html);
  let head = buildHead(pathname, data, faqItems);
  if (!WITH_JSONLD && oldLd) head = head.replace('</head>', `${oldLd}\n</head>`);

  html = html.replace(/<head>[\s\S]*?<\/head>/i, head);
  html = html.replace(/<html lang="[^"]*">/i, '<html lang="en-ZA">');

  if (data.h1) {
    html = html.replace(/(<h1\b[^>]*>)([\s\S]*?)(<\/h1>)/i, (m, open, inner, close) => `${open}${esc(data.h1)}${close}`);
  }

  const crumb = buildBreadcrumb(pathname);
  if (crumb && /<p class="breadcrumb">[\s\S]*?<\/p>/i.test(html)) {
    html = html.replace(/<p class="breadcrumb">[\s\S]*?<\/p>/i, crumb);
  }

  if (html !== before) {
    fs.writeFileSync(file, html);
    changed++;
  }
}

console.log(`seo head: ${changed} of ${processed} pages updated (jsonld=${WITH_JSONLD})`);
