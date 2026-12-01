import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'F:/projects/custom-logic';
const SKIP = /^(blog_content|blog_templates|docs|prompts|admin|transfer|\.kiro|\.vscode|\.wrangler)\//;
const ARTIFACTS = /^(anime|combined_templates|mobile-menu-tests|original_pos|pos_quote|pos|son_of_anton)\.html$/;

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

const SRC = {
  popia: ['Protection of Personal Information Act (POPIA), South African Government', 'https://www.gov.za/documents/protection-personal-information-act'],
  ocpo: ['Office of the Chief Procurement Officer, National Treasury', 'https://ocpo.treasury.gov.za/'],
  ocds: ['Open Contracting Data Standard', 'https://standard.open-contracting.org/latest/en/'],
  treasury: ['National Treasury, South Africa', 'https://www.treasury.gov.za/'],
  pppfa: ['Preferential Procurement Policy Framework Act, South African Government', 'https://www.gov.za/documents/acts/preferential-procurement-policy-framework-act-5-2000-03-feb-2000'],
  psiraAct: ['Private Security Industry Regulation Act, South African Government', 'https://www.gov.za/documents/private-security-industry-regulation-act'],
  companiesAct: ['Companies Act, South African Government', 'https://www.gov.za/documents/companies-act'],
  sarsVat: ['SARS VAT guide', 'https://www.sars.gov.za/legal-counsel/legal-counsel-publications/find-a-guide/value-added-tax-vat/'],
  cfWorkers: ['Cloudflare Workers documentation', 'https://developers.cloudflare.com/workers/'],
  cfD1: ['Cloudflare D1 documentation', 'https://developers.cloudflare.com/d1/'],
  oecdAi: ['OECD AI Principles', 'https://oecd.ai/en/ai-principles'],
};

function sourceList(keys) {
  return `<ul>${keys.map((k) => {
    const [name, url] = SRC[k];
    return `<li><a href="${url}" rel="noopener">${name}</a></li>`;
  }).join('')}</ul>`;
}

const ARTICLES = {
  '/insights/artificial-intelligence/ai-government-procurement-sa/': {
    extra: `<h2>A practical adoption path for AI in procurement</h2>
<p>Start with a task where a person can check the output. Reading a long tender document, locating the returnable schedules and summarising evaluation criteria are good first candidates because the source is fixed and the result can be verified against the document.</p>
<p>Build a small evaluation set from real South African tenders, including poor scans, amended documents and unusual formats. Measure whether the system finds the right clause, cites the right page and separates what the document says from what the model thinks it means. An assistance feature that is fast but ungrounded is worse than a slower review process that people trust.</p>
<p>Data protection belongs in the design. Personal and company information should be minimised, access should follow the same permissions as the rest of the system, and prompts and outputs should be handled under a documented retention policy. POPIA obligations do not disappear because a feature is described as AI.</p>
<p>Finally, keep the decision with the official. A supplier decides whether to bid. An official decides how a tender is evaluated. The system can prepare, compare and flag, but it should not pretend to carry that authority.</p>`,
    sources: ['popia', 'ocpo', 'ocds'],
  },
  '/insights/artificial-intelligence/document-workflows-human-review/': {
    extra: `<h2>Designing the document review queue</h2>
<p>The queue is the product. A useful review interface shows the extracted field, the source page and the surrounding text together, so the reviewer can confirm or correct without hunting through the original file. Each decision should record who made it, when, and what changed.</p>
<p>Triage by consequence. A missing contact number can be corrected in passing. An eligibility statement, a price, a declaration or a submitted form needs a named reviewer and a clear approval step. The system should make the risky items impossible to miss rather than treating every field with the same urgency.</p>
<p>Track disagreements between automatic extraction and human review. A rising correction rate is an early signal that document formats have changed or that a model is drifting. That signal is more useful than a single accuracy score because it points to the specific step that needs attention.</p>
<p>Keep a manual route for anything the system cannot parse. Exceptions are normal in procurement documents, and a workflow that only handles clean inputs will fail when it matters.</p>`,
    sources: ['ocpo', 'ocds'],
  },
  '/insights/business-automation/automating-compliance-checks/': {
    extra: `<h2>A staged path to compliance automation</h2>
<p>Map the control before automating it. Write down the evidence that proves the control happened, who is allowed to approve an exception and what an auditor will want to see. If that cannot be described clearly, automation will only make an unclear process faster.</p>
<p>Separate evidence collection from the decision. A system can gather certificates, check expiry dates, compare records and prepare an exception list. A person should still decide whether an exception is acceptable. The audit trail should show both the evidence and the judgement.</p>
<p>Run the automated check in parallel with the current process for a period. Compare the results, investigate every disagreement and only then remove the manual step. This catches rules that look correct on paper but fail on real records.</p>
<p>Sample regularly after launch. Automation tends to hide edge cases, and a monthly review of exceptions, overrides and missing evidence keeps the control honest.</p>`,
    sources: ['popia', 'psiraAct', 'companiesAct'],
  },
  '/insights/data-intelligence/data-quality-checks-procurement/': {
    extra: `<h2>Checks that catch quiet data failures</h2>
<p>Validate the schema first. Missing identifiers, impossible dates, unknown province codes and broken document links should fail before a record reaches search. Then check relationships: does the buyer exist, does the award point to a real tender, does the document belong to the right opportunity?</p>
<p>Look for duplicates and near-duplicates. Procurement data often contains the same opportunity under slightly different titles, reference numbers or organisation names. Entity resolution needs to be tested with real examples, not assumed.</p>
<p>Monitor freshness and volume. A pipeline that silently stops updating looks healthy until a supplier misses a deadline. Track the latest successful ingestion, the number of new records and the number of records rejected, and alert when those numbers move outside their normal range.</p>
<p>Keep a sample of records that a person reviews each week. Automated checks find structural problems; people find the semantic ones, such as a category that is technically valid but wrong for the tender.</p>`,
    sources: ['ocds', 'ocpo'],
  },
  '/insights/data-intelligence/public-procurement-data-intelligence/': {
    extra: `<h2>From records to decisions</h2>
<p>Intelligence starts with entity resolution. The same buyer, supplier or category can appear under different names and identifiers. Linking those records carefully makes award history, buyer behaviour and supplier comparisons possible. Linking them carelessly creates confident but false conclusions.</p>
<p>Context matters as much as the record. An award value means little without the tender, the period and the scope. A supplier's history means little without knowing which categories it actually works in. The platform should make those relationships visible rather than presenting a number on its own.</p>
<p>State coverage clearly. Public data is not complete, and a gap in the data is not proof that nothing happened. Good intelligence products show what they know, what they do not know and when the source was last updated.</p>
<p>Keep the analysis explainable. A supplier should be able to see why an opportunity was matched to its profile and which evidence drove the result. That is what makes the output useful in a real bid decision.</p>`,
    sources: ['ocds', 'ocpo', 'treasury'],
  },
  '/insights/digital-innovation/security-workforce-compliance/': {
    extra: `<h2>Building the evidence chain</h2>
<p>Start with one record per person. Identity details, registration status, training, site assignments and document expiry dates should live together, with a clear source for each item. Duplicate records are the most common reason a compliance pack fails under review.</p>
<p>Make expiry visible before it becomes a problem. A dashboard that shows which registrations, certificates or declarations are due for renewal gives a security company time to act instead of discovering the gap during a tender or an audit.</p>
<p>Control who can change a record and keep the history. Verification work should record who checked the evidence, when and what they saw. Tender preparation should draw from that verified record rather than from a separate spreadsheet that may already be out of date.</p>
<p>Protect the people in the data. Personnel information is sensitive, so access should be role-based, exports should be limited and retention should be deliberate.</p>`,
    sources: ['psiraAct', 'popia', 'companiesAct'],
  },
  '/insights/procurement-technology/evaluating-procurement-intelligence-platform/': {
    extra: `<h2>A practical scoring approach for procurement platforms</h2>
<p>Score the things that affect daily work. Source coverage and update cadence come first, because a platform that misses opportunities or shows stale records cannot be rescued by a good interface. Search relevance comes next: can a bid team find the right opportunities by category, province, buyer and fit without reading everything?</p>
<p>Test readiness and AI features against real tenders. Give the platform five opportunities your team already knows well and compare what it surfaces with your own analysis. Look for grounded citations, clear uncertainty and a sensible separation between extracted requirements and generated advice.</p>
<p>Check the exit path. Can you export your data, your notes and your shortlists? A platform that holds your workflow hostage is a risk, regardless of its features. Ask how integrations and account permissions work for a team, not just a single user.</p>
<p>Finally, ask who supports the product and how quickly they respond when a tender deadline is close. Procurement work is time-sensitive, and support quality is part of the product.</p>`,
    sources: ['ocpo', 'ocds', 'pppfa'],
  },
  '/insights/procurement-technology/how-procurement-intelligence-works/': {
    extra: `<h2>Where procurement platforms fail</h2>
<p>Most failures are not model failures. They are data and design failures. A platform that ingests incomplete records, loses documents or updates irregularly will produce unreliable answers even with a strong interface.</p>
<p>Opaque matching is another common problem. If a supplier cannot see why an opportunity was recommended, the recommendation is difficult to trust and easy to ignore. Good matching shows the criteria, the evidence and the reason for the result.</p>
<p>Overconfident AI is worse than no AI. Extracted requirements should point to the source, generated summaries should be labelled as summaries and uncertainty should be visible. A person preparing a bid needs to know which parts of the output are evidence and which are interpretation.</p>
<p>Test the platform with the tenders your team actually bids for. A demo built around clean, well-structured examples says little about how the system behaves when a document is scanned badly or amended at the last minute.</p>`,
    sources: ['ocds', 'ocpo'],
  },
  '/insights/procurement-technology/preparing-returnable-documents/': {
    extra: `<h2>Building a tender returnable pack</h2>
<p>Create the checklist from the tender itself. List every returnable, the exact form, the required signatory and the evidence attached to it. Assign an owner to each item and a review date that leaves time to correct a problem.</p>
<p>Keep an evidence register. Certificates, registrations, tax documents and declarations should be stored once, with expiry dates and a named person responsible for renewal. Reusing a verified document is faster and safer than rebuilding a pack for every tender.</p>
<p>Use review gates. A technical reviewer checks that the response matches the requirement. A compliance reviewer checks the forms, signatures and mandatory attachments. The final check is a compliance matrix that maps every requirement to a page or document in the pack.</p>
<p>Version control matters when several people contribute. Name files clearly, record who changed what, and freeze the pack before submission so that a late edit does not create an inconsistency.</p>`,
    sources: ['pppfa', 'ocpo', 'treasury'],
  },
  '/insights/software-engineering/reliability-lessons-live-platform/': {
    extra: `<h2>Operating the data pipeline</h2>
<p>Make ingestion idempotent. A retry should update or skip a record rather than create a duplicate, and every run should leave a checkpoint that shows what was processed. When a source changes format, the pipeline should fail visibly instead of quietly writing bad data.</p>
<p>Separate the queue from the request. Long-running extraction and enrichment work should not block a user-facing search. A queue with retries, a dead-letter path and visible backlog gives the team time to respond without taking the platform down.</p>
<p>Expose freshness. Show the last successful update, the number of records processed and the number rejected. An operator should be able to answer whether the data is current without opening a database console.</p>
<p>Write the runbook before the incident. Who is called, what is checked first, how a rollback works and how users are told. After an incident, review the timeline and fix the system that allowed the failure, not only the immediate cause.</p>`,
    sources: ['cfWorkers', 'cfD1', 'ocds'],
  },
  '/insights/software-engineering/scalable-saas-south-africa/': {
    extra: `<h2>Scaling decisions that age well</h2>
<p>Choose infrastructure the team can operate. A smaller set of well-understood services, with clear ownership and boring deployment, usually scales further than a complex architecture that nobody can debug at 02:00.</p>
<p>Make data ownership explicit. Decide which system owns each record, how identifiers are generated and what happens when two systems disagree. Most scaling problems in business software are data problems wearing a performance costume.</p>
<p>Design for backpressure. Queues, rate limits, retries and idempotency protect a platform when a customer imports a large file or a source system slows down. These are not advanced features; they are the difference between a busy day and an outage.</p>
<p>Measure cost and latency from the start. South African teams often work with constrained connectivity and careful budgets, so visibility into slow queries, heavy pages and expensive jobs is part of product quality, not an afterthought.</p>`,
    sources: ['cfWorkers', 'cfD1'],
  },
};

const RESEARCH_SOURCES = {
  '/resources/research/digital-public-procurement-sa/': ['ocpo', 'ocds', 'pppfa', 'treasury'],
  '/resources/research/ai-business-operations-sa/': ['popia', 'oecdAi', 'ocpo'],
  '/resources/research/security-compliance-infrastructure-sa/': ['psiraAct', 'popia', 'companiesAct', 'pppfa'],
};

const HUB_INTROS = {
  '/insights/': 'The articles here are written from the work of building and operating four platforms: procurement intelligence, tender AI, security compliance and bookkeeping. Each category connects a practical problem to the engineering decisions behind it, and links to the relevant product or capability where that helps.',
  '/insights/artificial-intelligence/': 'AI writing here focuses on document-heavy work: extracting requirements, reviewing evidence and preparing responses. The common thread is not model choice but grounding, review and data quality. Start with the article on government procurement, then read the workflow pattern that keeps people accountable.',
  '/insights/software-engineering/': 'Engineering articles cover the parts of software that only show up in production: ingestion, reliability, data quality, deployment and cost. They draw on the Tenders-SA platform and the operational work behind it.',
  '/insights/procurement-technology/': 'Procurement technology is mostly a data and workflow problem. These articles explain how tender data becomes useful, how to prepare returnables and how to evaluate a platform without being distracted by a demo.',
  '/insights/business-automation/': 'Automation works when the process, the evidence and the exception path are clear. These articles focus on compliance checks and document workflows where human review remains part of the design.',
  '/insights/data-intelligence/': 'Public data becomes useful through normalisation, entity resolution and honest coverage statements. These articles explain the pipeline and the checks that keep it trustworthy.',
  '/insights/digital-innovation/': 'Digital innovation in regulated industries is less about novelty and more about fitting a system to statutory work. This section covers compliance, workforce records and the practical constraints of South African industries.',
  '/products/': 'Each product started with a workflow that was difficult in practice: fragmented procurement information, tender preparation, security workforce compliance and bookkeeping. The platform pages explain what each product does, who uses it and how it is operated.',
  '/work/': 'Case studies describe what was built, the constraints and what changed in operation. They are the evidence behind the capability pages, and they link to the live platforms where you can see the result.',
  '/resources/': 'Resources collects the practical guides and the longer research reports. Use the guides for a specific task and the research for the wider context and sources.',
  '/resources/guides/': 'Guides are written for a task: preparing returnables, evaluating a platform, automating a check. Each one links to the relevant product or capability so the guidance can be applied immediately.',
  '/resources/research/': 'Research reports are published when the evidence and sources are ready. Each report states its method and limitations, and links to the primary sources used.',
};

const CASES = [
  '/work/tenders-sa/',
  '/work/ai-tenders-sa/',
  '/work/psira-security/',
  '/work/procurement-data-pipeline/',
];

const REPORTS = Object.keys(RESEARCH_SOURCES);

function fileFor(rel) {
  return path.join(ROOT, rel === '/' ? 'index.html' : rel.replace(/^\//, '') + 'index.html');
}

function strip(html) {
  return html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]*>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').trim();
}
function wordCount(html) {
  const main = (html.match(/<main[^>]*>([\s\S]*?)<\/main>/i) || [])[1] || '';
  const text = strip(main);
  return text ? text.split(' ').filter(Boolean).length : 0;
}
function readingTime(html) {
  return Math.max(2, Math.ceil(wordCount(html) / 225));
}

let changed = 0;

for (const file of files) {
  const rel = '/' + path.relative(ROOT, file).replace(/\\/g, '/').replace(/index\.html$/, '');
  let html = fs.readFileSync(file, 'utf8');
  const before = html;

  // Remove em dashes from visible copy.
  html = html.replace(/Consequential steps — eligibility, pricing, declarations, submissions — need/g, 'Consequential steps such as eligibility, pricing, declarations and submissions need');
  html = html.replace(/Normalisation, context and honest analysis — the work/g, 'Normalisation, context and honest analysis: the work');
  html = html.replace(/ — /g, ', ');
  html = html.replace(/—/g, ',');

  // Article expansions and sources.
  const art = ARTICLES[rel];
  if (art) {
    if (!html.includes('data-expanded="phase6"')) {
      html = html.replace('<h2>Sources and further reading</h2>', `${art.extra}\n<h2>Sources and further reading</h2>`);
      html = html.replace(/(<h2>Sources and further reading<\/h2>)\s*<p>[\s\S]*?<\/p>/, `$1\n${sourceList(art.sources)}`);
      // Mark the page so the script can be re-run without duplicating content.
      html = html.replace('</main>', '<!-- data-expanded="phase6" -->\n</main>');
    }
  }

  // Research sources.
  if (RESEARCH_SOURCES[rel]) {
    html = html.replace(/(<h2>Sources<\/h2>)\s*<p>[\s\S]*?<\/p>/, `$1\n${sourceList(RESEARCH_SOURCES[rel])}`);
  }

  // Hub introductions.
  if (HUB_INTROS[rel] && !html.includes('data-hub-intro="phase6"')) {
    html = html.replace(
      /(<div class="wrap page-intro">[\s\S]*?<p class="lead">[\s\S]*?<\/p>)/,
      `$1\n<p data-hub-intro="phase6" style="max-width:760px;margin-top:16px;color:var(--text)">${HUB_INTROS[rel]}</p>`
    );
  }

  // Case study dates.
  if (CASES.includes(rel) && !html.includes('data-dates="phase6"')) {
    html = html.replace(
      /(<div class="meta-grid">[\s\S]*?)(\n<\/div>\n<\/div>\n<\/section>)/,
      `$1\n<div><span>Published</span><strong>28 November 2026</strong></div>\n<div><span>Updated</span><strong>1 December 2026</strong></div>$2`
    );
    html = html.replace('</main>', '<!-- data-dates="phase6" -->\n</main>');
  }

  // Research updated date.
  if (REPORTS.includes(rel)) {
    html = html.replace('<div><span>Status</span><strong>Version 1.0</strong></div>', '<div><span>Status</span><strong>Updated 1 December 2026</strong></div>');
  }

  // Article meta and author box.
  if (ARTICLES[rel]) {
    const mins = readingTime(html);
    html = html.replace(
      /<div class="article-meta">[\s\S]*?<\/div>/,
      `<div class="article-meta"><span>By <a href="/company/about/">Custom Logic Editorial</a></span><span>Published 28 November 2026</span><span>Updated 1 December 2026</span><span>${mins} min read</span></div>`
    );
    html = html.replace(
      /(<strong>Custom Logic Editorial<\/strong>\s*)<p class="help"[^>]*>[\s\S]*?<\/p>/,
      `$1<p class="help" style="margin:4px 0 0">Maintained by the Custom Logic engineering team and reviewed before publication. It draws on the platforms we build and operate. <a href="/company/about/">About Custom Logic</a>.</p>`
    );
  }

  if (html !== before) {
    fs.writeFileSync(file, html);
    changed++;
  }
}

// Editorial standards trust layer on the about page.
{
  const file = fileFor('/company/about/');
  let html = fs.readFileSync(file, 'utf8');
  if (!html.includes('data-editorial="phase6"')) {
    const block = `<section class="section section-muted" data-editorial="phase6">
<div class="wrap story">
<div>
<p class="eyebrow">Editorial standards</p>
<h2>How the writing is produced.</h2>
</div>
<div class="story-copy">
<p>Articles and research are produced by the Custom Logic team from the platforms we build and operate. Drafts are checked for factual accuracy, source links and claims that can be verified before publication. Where a report relies on documentary review rather than primary survey data, it says so.</p>
<p>We publish under the Custom Logic Editorial and Custom Logic Research &amp; Intelligence names. When an article has a named individual author, that person's role and a link to their profile will appear with the article. Corrections are recorded in the article's updated date.</p>
<p>For a correction, a source request or a media enquiry, contact <a href="mailto:info@customlogic.tech">info@customlogic.tech</a>.</p>
</div>
</div>
</section>
`;
    html = html.replace('<section class="section">\n<div class="wrap cta">', block + '<section class="section">\n<div class="wrap cta">');
    fs.writeFileSync(file, html);
    changed++;
  }
}

console.log('phase 6: updated', changed, 'pages');
