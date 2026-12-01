import fs from 'node:fs';
import path from 'node:path';

const ROOT = 'F:/projects/custom-logic';
const EXTRA = {
  '/insights/': 'The categories are not separate businesses. A procurement platform needs data engineering, document AI and reliable operations at the same time. Reading across the categories shows how those pieces connect in practice, and why a narrow tool often fails a broader workflow.',
  '/insights/artificial-intelligence/': 'A useful test for any AI feature is whether a reviewer can trace an answer back to a source. If the output cannot be checked, it belongs in a draft or a suggestion, not in a decision. The articles here return to that test in procurement, compliance and document work.',
  '/insights/software-engineering/': 'The common failure is not a missing framework. It is a pipeline that silently stops updating, a retry that duplicates records or a dashboard that hides freshness. These articles focus on the operating details that determine whether a platform can be trusted.',
  '/insights/procurement-technology/': 'A platform can look complete in a demo and still fail a real bid team. The useful questions are about source coverage, update cadence, search relevance and whether the output can be checked. The articles here work through those questions with South African examples.',
  '/insights/business-automation/': 'The safest automation removes effort, not accountability. It gathers evidence, routes exceptions and records decisions while leaving the consequential call with a person. The articles here show what that looks like in compliance and document workflows.',
  '/insights/data-intelligence/': 'Public data is rarely clean or complete. The work is to make its limits visible, link records carefully and show when the source was last updated. The articles here cover the pipeline, the checks and the decisions that follow.',
  '/products/': 'Every product page states who the product is for, what it does and how it is operated. Where a product is live, the page links to the platform and to the relevant case study so the claims can be checked.',
  '/work/': 'Each case study follows the same structure: the problem, the engineering constraint, the system that was built and the operational result. Where a detail cannot be verified, it is left out rather than turned into a marketing claim.',
  '/resources/': 'The guides are short and task-focused. The research reports are longer and state their method and limitations. Both link to the primary sources used so a reader can check the evidence.',
  '/resources/guides/': 'Each guide can be read on its own, but they are connected. Preparing returnables, evaluating a platform and automating a check all depend on the same foundation: reliable data, clear evidence and human review.',
  '/resources/research/': 'Reports are added when there is enough evidence to make them useful. Each one states whether it is based on documentary analysis, product experience or primary data, and what it does not cover.',
};
let changed = 0;
for (const [rel, text] of Object.entries(EXTRA)) {
  const file = path.join(ROOT, rel.replace(/^\//, '') + 'index.html');
  let html = fs.readFileSync(file, 'utf8');
  if (html.includes('data-hub-intro2')) continue;
  html = html.replace(
    /(<p data-hub-intro="phase6"[^>]*>[\s\S]*?<\/p>)/,
    `$1\n<p data-hub-intro2="phase9" style="max-width:760px;margin-top:16px;color:var(--text)">${text}</p>`
  );
  fs.writeFileSync(file, html);
  changed++;
}
console.log('hub paragraphs added', changed);
