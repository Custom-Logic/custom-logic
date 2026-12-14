# 02 — Requirements

**Status:** Specification. **Depends on:** `README.md`, `01-page-audit.md`. **Informs:** `03`, `04`, `05`.

Requirements use user stories with testable acceptance criteria. **MUST** is mandatory. **SHOULD** is expected unless a documented reason exists.

---

## Requirement 1 — Page depth by type

**User story:** As a visitor or evaluator, I want each page to contain enough substance to answer my questions or help me decide, so that I do not have to leave the site to judge Custom Logic.

### Acceptance criteria

1. Every non-exempt public page MUST meet the word floor for its page type in `README.md` section 5, measured with the audit method in `01-page-audit.md`.
2. Word count MUST come from useful, page-specific content: explanation, examples, decision criteria, checklists, tables, process detail, evidence or FAQs.
3. Repeated navigation cards, CTA blocks, boilerplate author bios or keyword repetition MUST NOT be counted toward the floor.
4. `/hosting/` MUST remain exempt unless its offer changes.
5. Privacy and terms MUST be assessed for legal completeness, not an arbitrary word floor.

---

## Requirement 2 — Legal and trust pages

**User story:** As a visitor, supplier or procurement reviewer, I want clear privacy and website terms, so that I understand how my information is handled and what governs the site.

### Acceptance criteria

1. `/privacy/` MUST cover: controller identity and contact, information collected, purposes and lawful basis, cookies/analytics, sharing and operators, international transfers, retention, security, data-subject rights, children, complaints/Information Regulator route, changes and last-updated date.
2. `/terms/` MUST cover: acceptance, permitted use, intellectual property, product and external-service links, disclaimers, limitation of liability, user submissions/communications, changes, severability, governing law and contact.
3. Both pages MUST be reviewed and approved by the site owner before publication. External legal review is optional at the owner's discretion and MUST NOT be treated as a required deliverable of this programme.
4. Both pages MUST avoid claims that are untrue of the actual site (for example tools, analytics or form processors that are not in use).
5. Both pages MUST keep the existing canonical URLs and be dated accurately on update.

---

## Requirement 3 — Evidence and accuracy

**User story:** As a buyer, partner or reader, I want every claim to be verifiable, so that I can trust the site's proof.

### Acceptance criteria

1. No page MAY invent customers, testimonials, logos, team members, certifications, partnerships, incidents, prices, percentages or usage metrics.
2. Existing approved facts (such as Tenders-SA at 2,000+ registered users as of September 2026) MUST remain time-bound and consistent across pages.
3. Metrics, architecture details, screenshots or internal product facts MUST be sourced from an owner-approved evidence record before publication.
4. Research reports MUST state research question, scope, method, findings, limitations, evidence status and full sources.
5. Case studies MUST state the problem, engineering challenge, approach, technologies, implementation, results (or explicit lack of published metrics) and lessons.
6. Where evidence is unavailable, copy MUST narrow or omit the claim rather than fill space.

---

## Requirement 4 — Case studies

**User story:** As a technical evaluator, I want case studies that prove how Custom Logic engineers systems, so that I can assess capability before contacting the company.

### Acceptance criteria

1. Each of `/work/tenders-sa/`, `/work/ai-tenders-sa/`, `/work/psira-security/` and `/work/procurement-data-pipeline/` MUST reach at least 1,200 words.
2. Each case study MUST include at least one concrete engineering artefact appropriate to the product: architecture/flow description, process table, data-flow stages, role/workflow map, technology rationale or decision table.
3. Each case study MUST make scope boundaries explicit: what the product does, does not do and what remains private.
4. `/work/uniledger/` MUST be used as the internal quality benchmark without being shared as a copy template.
5. Case studies MUST NOT duplicate product-page body copy.

---

## Requirement 5 — Research reports

**User story:** As a policy, industry or procurement reader, I want research reports with credible method and evidence, so that I can cite them confidently.

### Acceptance criteria

1. Each of the three research reports MUST reach at least 1,500 words.
2. Each report MUST include: abstract/executive summary, research question, scope and period, detailed methodology, findings with supporting analysis, implications/recommendations, limitations/evidence status, full source list with links or formal citations, and citation block.
3. Sources MUST be specific and verifiable (publication, issuer, date, link where available), not generic names.
4. Reports MUST NOT present unverified statistics or imply representative survey data.
5. If evidence cannot support a report's current positioning, the page MUST be transparently reclassified (for example as a research brief) rather than inflated.

---

## Requirement 6 — Insight category hubs

**User story:** As a reader, I want each insights category to explain its scope and guide me to the right material, so that I can navigate the knowledge base.

### Acceptance criteria

1. Each of the seven `/insights/<category>/` hubs MUST reach at least 500 words.
2. Each hub MUST contain one coherent category introduction covering: scope, who it is for, key questions it answers, and how it connects to Custom Logic capabilities/products.
3. Each hub SHOULD contain a "start here" or curated reading path.
4. Hubs MUST link to their articles, at least one relevant capability/product/case study, and related categories where useful.
5. The duplicate `data-hub-intro="phase6"` / `data-hub-intro2="phase9"` pattern MUST be replaced with intentional, distinct sections.
6. Hubs with only one or two articles MUST carry enough original framing to be useful on their own and SHOULD gain additional approved articles over time.

---

## Requirement 7 — Legacy insight articles

**User story:** As a reader, I want all insight articles to have the depth of the strongest articles on the site, not just the newest ones.

### Acceptance criteria

1. All eleven older articles listed in TC-06 MUST reach at least 1,200 words.
2. Each article MUST add topic-specific substance: worked examples, checklists, tables, failure modes, decision criteria, implementation detail or product evidence.
3. Expanded articles MUST NOT pad with generic intros, repeated summaries or copied sections from other articles.
4. Each article MUST retain its canonical URL and its existing primary topic intent.
5. Each article MUST have a unique title, description, publish date and update date recorded in `scripts/seo-data.mjs`.
6. Each article MUST link to at least one related product/capability and at least one related article/resource.

---

## Requirement 8 — Company pages

**User story:** As a prospective client or partner, I want to understand how Custom Logic operates, decides and protects systems, so that I can judge fit.

### Acceptance criteria

1. `/company/`, `/company/about/`, `/company/approach/`, `/company/technology/` and `/company/security/` MUST reach at least 800 words; `/company/partners/` MUST reach at least 600 words.
2. `/company/approach/` MUST explain each stage through inputs, activities, outputs/artefacts, decision gates and client involvement, plus engagement models and what happens after launch.
3. `/company/technology/` MUST explain technology choice and production practices with product-backed examples and explicit non-disclosure boundaries.
4. `/company/security/` MUST explain practical controls, data lifecycle, access, monitoring/recovery, responsible disclosure and POPIA-supporting practices without claiming unheld certifications.
5. `/company/partners/` MUST explain partnership types, fit criteria, commercial models, process and what Custom Logic does not offer.
6. Company pages MUST NOT invent biographies, team members, clients, partners or certifications.

---

## Requirement 9 — Commercial and editorial hubs

**User story:** As a visitor, I want hub pages to help me understand the offer and choose where to go next, not just display a list of cards.

### Acceptance criteria

1. `/products/`, `/services/`, `/work/`, `/resources/`, `/resources/guides/` and `/resources/research/` MUST reach at least 600 words.
2. Each hub MUST include: purpose, intended audience, how to use the section, selection/comparison guidance, evidence statement and next steps.
3. Each hub MUST NOT duplicate another hub's intro or rely on repeated card excerpts to reach the floor.
4. Every linked destination MUST be complete (no links to thin pages once remediation is complete).
5. Hub `ItemList` schema in `scripts/seo-data.mjs` MUST match the visible curated items.

---

## Requirement 10 — Product pages

**User story:** As a buyer evaluating a product, I want a complete overview of what it does, who it is for, how it differs and how to access it.

### Acceptance criteria

1. Each of the four product pages MUST reach at least 1,000 words.
2. Each MUST answer the six existing questions: what it does, which problem it solves, who uses it, what makes it different, its relationship to Custom Logic and where the actual platform is.
3. Each MUST add: concrete workflow/use cases, fit and non-fit boundary, implementation/onboarding path, data handling/security summary, access or commercial path (where approved) and a visible FAQ.
4. Product pages MUST link to the live platform and the matching case study.
5. Product pages MUST NOT reproduce the full architecture detail of the case study.

---

## Requirement 11 — Capability, home, engineering and citation pages

**User story:** As a buyer or reader, I want the remaining core pages to match the depth of the rest of the site.

### Acceptance criteria

1. Each of the six `/services/<capability>/` pages MUST reach at least 1,200 words by adding concrete scenarios, deliverables detail, engagement models, evidence and boundary criteria.
2. The homepage MUST reach at least 1,200 words by improving proof, capability explanation, evidence links and engagement guidance without duplicating hub pages.
3. `/engineering/` MUST reach at least 800 words and explain engineering capabilities with concrete examples from owned platforms and public repositories.
4. `/resources/research/citation/` MUST reach at least 400 words and include citation formats for all three reports, attribution/reuse rules, corrections and figures/data guidance.
5. Visible FAQs on capability/product pages SHOULD receive `FAQPage` structured data only when the Q&A is visible in the page.

---

## Requirement 12 — Duplication, template residue and metadata

**User story:** As an editor and engineer, I want a clean, non-repetitive content set with accurate metadata, so that pages do not compete with or dilute each other.

### Acceptance criteria

1. Overlapping hub introductions MUST be replaced by distinct, purposeful sections.
2. `data-hub-intro="phase6"` and `data-hub-intro2="phase9"` attributes MUST be removed from public pages.
3. No paragraph longer than 80 characters MAY be duplicated as body copy across two pages, except approved shared components (author block, citation block, legal contact line, navigation/cards).
4. `seo-keyword-map.md` MUST be updated to list all 64 URLs, one primary intent per page and any new article targets before those articles are written.
5. Metadata, breadcrumbs, dates and schema changes MUST be made in `scripts/seo-data.mjs` and `scripts/seo-build.mjs`, followed by `npm run build`.
6. Every public page MUST keep: one H1, unique title, unique meta description, canonical URL, breadcrumb/JSON-LD consistency and zero broken internal links.

---

## Requirement 13 — Regression prevention and governance

**User story:** As the site owner, I want thin content to be caught automatically and reviewed periodically, so that the site does not drift back.

### Acceptance criteria

1. A content-audit script MUST report every page's word count against its page type floor and flag duplicates/phase hooks.
2. The script MUST be runnable from `package.json` and SHOULD run in advisory mode during remediation, then as a gate after acceptance.
3. Every changed page MUST record an owner-approved evidence source and an accurate update date.
4. Post-deployment, content owners SHOULD review page depth, Search Console queries and conversions on a quarterly cadence.
5. Any accepted floor exception MUST be documented in `05-implementation-plan.md` with rationale and expiry for review.
