# 03 — Issue Specifications

**Status:** Specification. **Depends on:** `README.md`, `01-page-audit.md`, `02-requirements.md`. **Detailed briefs:** `04-content-briefs.md`. **Execution:** `05-implementation-plan.md`.

Each specification defines the required fix for one issue in the register. Priorities: **P0** compliance/trust blocker; **P1** material authority or conversion gap; **P2** quality uplift.

---

## TC-01 — Legal and privacy pages severely thin

**Priority:** P0 · **Affected:** `/privacy/` (77 words), `/terms/` (94 words)

**Observed:** Privacy contains only three short paragraphs (collection, use, contact). Terms contains four short paragraphs (general information, IP, external services, contact). Both were last updated 5 September 2026.

**Gap:** Neither page covers the information a POPIA-conscious visitor, supplier or procurement reviewer expects. This creates legal exposure and erodes trust in a company that sells compliance and data products.

**Specification:**

- Expand `/privacy/` with sections for: controller identity and contact; categories of information collected (enquiry details, technical/usage information only if actually collected); purposes and lawful basis; cookies/analytics (only tools actually deployed); sharing with operators/third parties; cross-border transfers; retention periods; security measures; data-subject rights and how to exercise them; children; Information Regulator complaint route; changes; last-updated date.
- Expand `/terms/` with sections for: acceptance; permitted and prohibited use; intellectual property; links to products and external services (include UniLedger alongside Tenders-SA, AI Tenders SA and PSiRA Security); disclaimers; limitation of liability; user communications; changes; severability; governing law; contact.
- Verify every statement against actual site behaviour (form handler, hosting, analytics, email provider) before drafting.
- Record site-owner approval before publication. External legal review is optional at the owner's discretion and is not a required step.
- Keep existing URLs, design primitives, metadata style and breadcrumb; update dates in `seo-data.mjs`.

**Evidence inputs:** actual data-processing inventory; deployed third-party services; site-owner approval.

**Acceptance criteria:** Required sections present; statements match actual site; owner approval recorded; `npm run build` passes; both pages dated accurately.

---

## TC-02 — Contact page lacks expectation-setting

**Priority:** P1 · **Affected:** `/contact/` (116 words)

**Observed:** Page has a strong headline and accessible form, but no response expectations, no explanation of what happens next, no alternative channels beyond email, no FAQ and no privacy link beside the consent statement.

**Specification:**

- Keep the existing form fields, intent values, validation and accessible behaviour.
- Add concise content around the form: who should use it and for which intents; what information helps (problem, scale, timeline); what happens next and expected response time; direct email/phone/WhatsApp channels that are actually monitored and approved; privacy statement linking to `/privacy/`.
- Add an enquiry-fit section distinguishing build-product, improve-system, partnership, enterprise platform and media/investment conversations, linking to relevant hubs.
- Add a small visible FAQ (for example: NDA, working outside South Africa, existing systems, product support routing) with `FAQPage` schema only if answers are visible and approved.
- Target at least 400 words without turning the page into a sales letter.

**Evidence inputs:** monitored contact channels; approved response-time commitment; routing rules for support vs sales.

**Acceptance criteria:** Form still functional; expectations and privacy link present; approved channels accurate; page meets floor.

---

## TC-03 — Older case studies below evidence standard

**Priority:** P1 · **Affected:** `/work/tenders-sa/` (512), `/work/ai-tenders-sa/` (439), `/work/psira-security/` (380), `/work/procurement-data-pipeline/` (427)

**Observed:** All four use the same seven headings but each section is only a few sentences. Only `/work/uniledger/` (2,297 words) provides concrete architecture, scope boundaries, workflow tables and operational detail.

**Specification:**

- Bring all four to the UniLedger benchmark standard without copying its structure verbatim; target at least 1,200 words each and 1,200–2,000 recommended.
- For each study, retain the seven-part frame but deepen every part with verified detail:
  - problem and affected users;
  - engineering constraints and risks;
  - architecture/approach with a concrete flow, stage table, decision table or diagram description;
  - technology rationale (not just a tool list);
  - implementation sequence, scope boundaries and exclusions;
  - results/outcomes using only approved metrics, explicitly stating when no usage metrics are published;
  - lessons and what would be done differently.
- Add a clear "what is deliberately private" note where relevant.
- Ensure the product page does not repeat this engineering detail.
- Link to the product page, relevant insight articles and live platform.

**Evidence inputs:** approved architecture facts from internal repositories/owner; approved metrics; screenshots/diagrams if available; security redaction review.

**Acceptance criteria:** Each page meets floor; each contains at least one concrete engineering artefact and explicit scope boundaries; no invented claims; links verified.

---

## TC-04 — Research reports below research depth

**Priority:** P1 · **Affected:** `/resources/research/digital-public-procurement-sa/` (590), `/resources/research/ai-business-operations-sa/` (527), `/resources/research/security-compliance-infrastructure-sa/` (487)

**Observed:** Each report has abstract, scope/method, five short findings, limitations, recommendations and a generic source list. Depth is closer to a research brief than the "original research" positioning and `Report` schema imply.

**Specification:**

- Expand each report to at least 1,500 words, with:
  - executive summary and key findings;
  - research question, scope, period and intended audience;
  - detailed methodology (source selection, analytical approach, limitations of method);
  - findings expanded with analysis, examples, implications and at least one table or structured framework where useful;
  - what the findings mean for South African organisations;
  - limitations and evidence status stated plainly;
  - full reference list with publisher/issuer, title, date and link where available;
  - citation block and link to citation guide.
- Replace generic source names with specific, verifiable citations where possible.
- Do not add invented statistics or imply statistical representativeness.
- If the owner cannot supply sufficient evidence for a 1,500-word report, reclassify transparently as a research brief and reduce schema/claims accordingly.

**Evidence inputs:** research lead/owner source pack; approved dates; verified public references; any quantitative data with sourcing.

**Acceptance criteria:** Reports meet floor; every finding has supporting analysis; sources are specific; limitations remain explicit; no unverified claims.

---

## TC-05 — Insight category hubs thin and structurally shallow

**Priority:** P1 · **Affected:** all 7 `/insights/<category>/` hubs (131–311 words)

**Observed:** Hubs are mostly hero copy plus a card grid. They contain two overlapping intro paragraphs and phase-named attributes (`data-hub-intro`, `data-hub-intro2`). Some categories have only one or two articles.

**Specification:**

- Rebuild each hub with one coherent editorial structure, target 500–700 words:
  1. category scope and why it matters in South Africa;
  2. who the section is for;
  3. key questions the category answers;
  4. how to use the articles / "start here" path;
  5. how the topic connects to Custom Logic products, capabilities and research;
  6. curated article cards (all current articles) and related links.
- Remove phase-named attributes and merge overlapping intros into purposeful sections.
- For categories with one or two articles, add stronger original framing and cross-links so the hub is useful on its own; plan additional articles through `seo-keyword-map.md`.
- Keep hub titles/H1 intent distinct from individual articles; update `ItemList` in `seo-data.mjs` if items change.

**Evidence inputs:** editorial category positioning; product/capability links; approved additional article topics.

**Acceptance criteria:** Each hub meets floor; no phase hooks; single coherent intro; all articles and related links present; schema matches visible items.

---

## TC-06 — Older insight articles below the new article standard

**Priority:** P1 · **Affected:** 11 articles published 28 November 2026: AI government procurement (638), document workflows human review (520), scalable SaaS (517), reliability lessons (494), how procurement intelligence works (540), preparing returnable documents (562), evaluating procurement platform (590), automating compliance checks (558), public procurement data intelligence (528), data quality checks procurement (519), security workforce compliance (520).

**Observed:** Eight newer articles are 1,442–2,074 words with structured sections, checklists/tables, concrete product evidence and fuller references. The older eleven average ~541 words with short generic sections and repeated author boilerplate.

**Specification:**

- Expand each article to at least 1,200 words with topic-specific depth (see `04-content-briefs.md` for per-article sections).
- Replace generic two-paragraph sections with worked examples, decision criteria, checklists, tables, failure modes, implementation detail or product-backed lessons.
- Improve references: use specific sources with links/titles rather than bare names.
- Keep canonical URL, H1 intent and section placement; update modified dates in `seo-data.mjs`.
- Link to relevant product/capability and at least one related article/resource; avoid duplicating content with newer articles or each other.
- Replace one-size author bio copy with a consistent shared author component only; do not count it toward body depth.

**Evidence inputs:** existing product/repo evidence; public sources; approved author/editor identity.

**Acceptance criteria:** Each article meets floor; unique value; references improved; links added; no cannibalisation; build passes.

---

## TC-07 — Company pages thin

**Priority:** P1 · **Affected:** `/company/` (452), `/company/about/` (590), `/company/approach/` (345), `/company/technology/` (315), `/company/security/` (285), `/company/partners/` (217)

**Observed:** Pages rely on short card sets and assertions. They describe what the company values, but not how work actually runs, what clients receive, how technology decisions are made or how security is operationalised.

**Specification:**

- `/company/` (floor 800): explain the operating model, how products and client engagements connect, a map of company evidence (products, case studies, engineering, research), and next steps. Remove phase hooks.
- `/company/about/` (floor 800): verified company story, what Custom Logic owns/operates, operating principles, legal and editorial context, public work/founder facts only if approved (existing README facts may be used). No invented bios.
- `/company/approach/` (floor 800): detail four stages with inputs, activities, outputs/artefacts, decision gates, client involvement and typical questions; engagement models; discovery-to-operation lifecycle; what happens after launch; one product-backed example.
- `/company/technology/` (floor 800): technology rationale (TypeScript, Python, PHP, HTML/CSS, Astro, React/Next.js, FastAPI, Cloudflare Workers, D1, REST APIs, WordPress from README, subject to confirmation), architecture patterns, data/search/document/AI practice, operational practices and explicit non-disclosure boundaries.
- `/company/security/` (floor 800): practical controls across access, data lifecycle, secure defaults, monitoring/recovery, privacy/POPIA-supporting practices, incident/disclosure process, and what is not claimed. No invented certifications.
- `/company/partners/` (floor 600): partnership types with fit criteria, what Custom Logic brings/needs, commercial models, process, confidentiality and what is not offered. No invented partner names.

**Evidence inputs:** approved company facts, founder bio (if to be published), internal operating/security practices, engagement model approval.

**Acceptance criteria:** All floors met; no invented claims; each page has concrete operating detail; cross-links verified.

---

## TC-08 — Commercial and editorial hubs are navigation shells

**Priority:** P1 · **Affected:** `/products/` (374), `/services/` (439), `/work/` (320), `/resources/` (319), `/resources/guides/` (373), `/resources/research/` (303)

**Observed:** Hubs explain what the section contains but provide little orientation, comparison or evidence guidance. Several carry overlapping phase6/phase9 intro paragraphs.

**Specification:**

- Bring each hub to at least 600 words with original hub content: purpose, audience, how to choose/what to read first, evidence or editorial standard, relationship between items, and next step.
- `/products/`: comparison of the four products by problem, audience and maturity; how product ownership informs client work; link to cases/platforms.
- `/services/`: how the six capabilities differ and how to choose; what engagement looks like; proof links; remove duplicated intro.
- `/work/`: how to read case studies; evidence standard; map of studies and supporting technical material.
- `/resources/`, `/resources/guides/`, `/resources/research/`: explain content types, intended use, editorial/research standards and curated starting points.
- Remove phase-named attributes; ensure `ItemList` schema matches visible items; link only to complete pages.

**Evidence inputs:** editorial positioning and approved curation.

**Acceptance criteria:** Floors met; no phase hooks; hubs are distinct and useful without card excerpts; schema consistent.

---

## TC-09 — Product pages below commercial depth floor

**Priority:** P1 · **Affected:** `/products/tenders-sa/` (690), `/products/ai-tenders-sa/` (579), `/products/psira-security/` (537), `/products/uniledger/` (685)

**Observed:** Pages answer the six required questions at overview level but lack evaluation detail: use cases, boundaries, onboarding/access path, data handling and visible FAQs.

**Specification:**

- Expand each to at least 1,000 words while preserving the six-question standard and avoiding case-study duplication.
- Add for each product:
  - two or three concrete workflow scenarios/use cases;
  - who fits and who does not (boundaries);
  - implementation/onboarding or first-use path;
  - data handling, permissions and security summary;
  - access/commercial path where approved (pricing only if verified and approved);
  - visible FAQ (with `FAQPage` schema if visible and implemented);
  - links to case study, live platform, related capability and relevant insight/research.
- Keep product-page copy outcome-focused; engineering architecture stays in the case study.

**Evidence inputs:** approved product facts, onboarding flow, access/commercial details, FAQ answers.

**Acceptance criteria:** Floors met; six questions answered; no duplicate architecture; links verified; schema valid.

---

## TC-10 — Capability pages borderline below stretch floor

**Priority:** P2 · **Affected:** 6 `/services/<capability>/` pages (935–968 words)

**Observed:** Structurally the strongest commercial pages: problem, deliverables, method, evidence, boundaries and visible FAQ. They are close to floor but could add concrete buyer scenarios and deeper engagement detail.

**Specification:**

- Expand each to at least 1,200 words by adding: two concrete buyer scenarios, more specific deliverables/artefacts, engagement models, what is out of scope, how success is measured, and evidence links.
- Ensure each FAQ answer is specific to the capability and visible; add `FAQPage` structured data where supported.
- Avoid duplicating another capability's body copy; enforce boundaries listed in `product-engineering-authority` spec.

**Evidence inputs:** capability-specific delivery experience from existing approved material.

**Acceptance criteria:** Floors met; distinct intent and copy; FAQ schema valid; no cannibalisation.

---

## TC-11 — Homepage below stretch floor

**Priority:** P2 · **Affected:** `/` (952 words)

**Observed:** Homepage has clear positioning, platform index, product proof, capabilities and case studies. It is 248 words short of the stretch floor and light on how a client engagement starts and where to verify proof.

**Specification:**

- Add useful content without duplicating hub pages: a concise evidence/proof section linking products, case studies, engineering and research; "how we work" summary linking approach; fit statement (who we work with and what we do not do); clear next-step paths for build, platform/enterprise and partnership enquiries.
- Keep existing metadata intent and structured data; do not inflate the product list with new claims.

**Evidence inputs:** approved positioning and engagement statements.

**Acceptance criteria:** Page meets floor; no duplicated hub copy; internal links useful; build passes.

---

## TC-12 — Engineering page thin for authority role

**Priority:** P2 · **Affected:** `/engineering/` (455 words)

**Observed:** Page lists six capabilities and public repositories but provides little explanation of engineering practice, architecture patterns, quality/reliability routines or how capabilities connect to products.

**Specification:**

- Expand to at least 800 words: explain production practices for data quality, observability, recovery, permissions, document processing and AI human review; connect each to live products/repos; describe how engineering is documented and reviewed; add links to deep dives, case studies and technology page.
- Do not duplicate service-page or case-study body copy; keep it first-party practice and proof.

**Evidence inputs:** approved engineering practices and repository facts (existing site/README/GitHub facts only).

**Acceptance criteria:** Floor met; concrete examples; links valid; no invented claims.

---

## TC-13 — Citation guide incomplete for three reports

**Priority:** P2 · **Affected:** `/resources/research/citation/` (221 words)

**Observed:** Citation guide provides formats for only the first procurement report. Two later reports are absent; reuse terms and corrections are brief.

**Specification:**

- Expand to at least 400 words: add plain, APA-style and in-text citation formats for all three reports; include a stable URL field scheme; explain attribution/reuse, limitations in quoting, corrections process, figures/data handling and how to request clarification.
- Link to each report and `mailto:info@customlogic.tech`.
- Ensure citation text matches the citation blocks on the report pages.

**Evidence inputs:** final report titles/dates/URLs; reuse policy approval.

**Acceptance criteria:** All three reports covered; formats accurate; links valid; floor met.

---

## TC-14 — Template residue, overlapping hub intros and stale content inventory

**Priority:** P1 · **Affected:** multiple hubs/pages and `seo-keyword-map.md`

**Observed:**

- `data-hub-intro="phase6"` and `data-hub-intro2="phase9"` remain on `/products/`, `/work/`, `/resources/`, `/resources/guides/`, `/resources/research/`, `/insights/` and the seven `/insights/<category>/` hubs.
- Several hubs have two overlapping intro paragraphs that repeat the same point.
- Repeated card excerpts and author-bio paragraphs appear across pages; they are acceptable as shared UI/citations but should not be used to claim depth.
- `seo-keyword-map.md` says scope is 55 indexable pages while the sitemap has 64; newer articles and routes are missing from its intent table.

**Specification:**

- Remove all `data-hub-intro`/`data-hub-intro2` phase attributes from public HTML.
- Rewrite each affected hub's paired intros into distinct, purposeful sections per TC-05/TC-08.
- Keep shared author/citation/legal components where appropriate, but move them outside body-depth assumptions and ensure they do not mask thin body copy.
- Update `seo-keyword-map.md` to all 64 canonical URLs with one primary intent each, including the newer articles, services, work/uniledger and resources; record target query for any future article before drafting.
- Run a duplicate-paragraph check; accept only documented shared components.

**Evidence inputs:** none beyond editorial approval.

**Acceptance criteria:** Zero phase attributes in public pages; no overlapping hub intros; keyword map matches sitemap; duplicate check clean except allow-listed components.

---

## TC-15 — No automated thin-content gate or ongoing review

**Priority:** P1 · **Affected:** repository tooling and content process

**Observed:** Content depth, duplication and structure were not checked automatically. During rollout, new pages could regress to thin templates without notice.

**Specification:**

- Add a dependency-free Node script (for example `scripts/content-audit.mjs`) that:
  - maps `sitemap.xml` URLs to `index.html` files;
  - extracts `<main>` text with the audit method used in `01-page-audit.md`;
  - applies page-type floors and reports words/floor/status;
  - detects duplicate paragraphs and phase-named hooks;
  - verifies no sitemap/file mismatch and reports broken internal links.
- Add an npm script (for example `content:audit`) and support JSON output for CI; start advisory, then enforce after remediation.
- Document accepted exceptions (hosting, legal completeness) in the script/config and `05-implementation-plan.md`.
- Establish quarterly review using the audit output plus Search Console performance and lead outcomes.

**Evidence inputs:** page-type floor map approved; exception list.

**Acceptance criteria:** Script runs with zero dependencies; accurately reports all 64 URLs; detects intentional test regressions; documented in package scripts; no regression slips past the gate after enforcement.
