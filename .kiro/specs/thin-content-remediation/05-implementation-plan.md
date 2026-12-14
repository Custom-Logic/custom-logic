# 05 — Implementation Plan

**Status:** Execution plan. **Depends on:** `01`, `02`, `03`, `04`. **Implementation outcome (14 December 2026):** Phases 1-7 implemented and owner-approved (see `06-owner-approval-record.md`); Phase 8 validation gates passed and the strict content audit is now part of `npm run check`. Post-deploy measurement and quarterly review remain ongoing.

This plan sequences the remediation so evidence and approvals exist before copy is written, high-risk gaps close early, and depth does not regress.

---

## 0. Roles and approvals

| Role | Responsibility |
| --- | --- |
| Owner | Approves facts, claims, metrics, legal-page content, pricing/access paths and exceptions |
| Content editor | Writes/edits briefs, maintains evidence records, updates dates and keyword map |
| Engineer | HTML updates, shared components, `seo-data.mjs`/`seo-build.mjs`, audit script |
| Product/engineering reviewer | Verifies architecture/technical claims and redaction before publication |
| Research reviewer | Verifies report sources, methodology and citations |

No page is published without owner/editor approval and a recorded evidence source for any new factual claim.

---

## Phase 1 — Evidence and truth pack (blocking prerequisite)

- [ ] Create an owner-approved evidence record covering: company facts/bio, product access/commercial paths, approved metrics, architecture facts from internal repos, security practices, engagement/partnership terms, public references.
- [ ] Confirm which facts already on the site remain approved and date-stamp them.
- [ ] Confirm actual data-processing inventory and deployed third-party services for `/privacy/` and `/terms/`.
- [ ] Confirm monitored contact channels and response-time expectation.
- [ ] Update `seo-keyword-map.md` from 55-page scope to all 64 canonical URLs with one primary intent per page; reserve intents for any planned new articles.
- [ ] Approve exemptions: `/hosting/` (functional offer page) and any other documented floor exceptions.

---

## Phase 2 — P0 and trust pages

- [ ] Rewrite `/privacy/` with required legal/trust sections from `04-content-briefs.md`; verify every statement against actual site practices; record owner approval.
- [ ] Rewrite `/terms/` with required sections; include all four products in external-services section; record owner approval.
- [ ] Expand `/contact/` with expectations, routes, privacy link, direct channels and visible FAQ; keep form behaviour intact; add `FAQPage` schema only if visible Q&A is implemented.
- [ ] Verify metadata/updated dates in `scripts/seo-data.mjs`; run `npm run build`.

---

## Phase 3 — Proof assets (case studies and research reports)

- [ ] Expand `/work/tenders-sa/` to ≥1,200 words with approved architecture/process evidence.
- [ ] Expand `/work/ai-tenders-sa/` to ≥1,200 words.
- [ ] Expand `/work/psira-security/` to ≥1,200 words.
- [ ] Expand `/work/procurement-data-pipeline/` to ≥1,200 words with stage table/flow.
- [ ] Expand `/resources/research/digital-public-procurement-sa/` to ≥1,500 words with specific sources/method detail.
- [ ] Expand `/resources/research/ai-business-operations-sa/` to ≥1,500 words.
- [ ] Expand `/resources/research/security-compliance-infrastructure-sa/` to ≥1,500 words.
- [ ] Cross-check research reports for consistent method/limitations/source formatting and citation blocks.
- [ ] Product/engineering reviewer confirms redaction and no invented claims.

---

## Phase 4 — Company pages and hubs

- [ ] Rewrite `/company/` (≥800) and `/company/about/` (≥800).
- [ ] Rewrite `/company/approach/` (≥800), `/company/technology/` (≥800), `/company/security/` (≥800), `/company/partners/` (≥600).
- [ ] Rewrite hubs: `/products/`, `/services/`, `/work/`, `/resources/`, `/resources/guides/`, `/resources/research/` (each ≥600).
- [ ] Rewrite 7 `/insights/<category>/` hubs (each ≥500): merge overlapping intros, remove phase attributes, add start-here/related links, update `ItemList`.
- [ ] Remove `data-hub-intro`/`data-hub-intro2` attributes across all pages, including `/insights/`.
- [ ] Update `seo-data.mjs` items/descriptions/dates for changed hubs; rebuild.

---

## Phase 5 — Product pages and insight articles

- [ ] Expand `/products/tenders-sa/`, `/products/ai-tenders-sa/`, `/products/psira-security/`, `/products/uniledger/` to ≥1,000 words each; keep six-question standard and product/case-study boundary.
- [ ] Expand the 11 legacy insight articles listed in TC-06 to ≥1,200 words each with per-article briefs; update sources, internal links and modified dates.
- [ ] Add visible FAQ blocks where absent on product pages; add `FAQPage` only where supported and visible.
- [ ] Avoid duplication with the 8 newer articles; cross-check primary intents against `seo-keyword-map.md`.

---

## Phase 6 — Borderline and supporting pages

- [ ] Expand the 6 capability pages to ≥1,200 words with scenarios/deliverables/engagement detail; keep boundaries distinct; add visible FAQ schema support.
- [ ] Expand homepage to ≥1,200 words with evidence map/fit/next steps; avoid duplicating hubs.
- [ ] Expand `/engineering/` to ≥800 words with concrete first-party practice examples and public repo facts.
- [ ] Expand `/resources/research/citation/` to ≥400 words to cover all three reports.
- [ ] Clean shared author bio into a consistent component if desired; confirm it is not counted as body depth.
- [ ] Verify no page has duplicated body paragraphs outside allow-listed shared components.

---

## Phase 7 — Automation and regression prevention

- [ ] Implement `scripts/content-audit.mjs` (TC-15): sitemap mapping, `<main>` word counts vs page-type floors, duplicate-paragraph detection, phase-hook detection, sitemap/file mismatch, broken internal-link check.
- [ ] Add `npm run content:audit` script with human-readable and JSON output.
- [ ] Run advisory during remediation; after all accepted pages pass, enforce in CI/check pipeline with documented exemptions.
- [ ] Document how to update floors/exemptions and require evidence/date records for new content.

---

## Phase 8 — Verification and release

### Engineering gates

- [ ] `npm run build` completes; regenerated metadata/schema/OG assets are correct.
- [ ] `npm run check` passes (typecheck + tests).
- [ ] `content:audit` reports all non-exempt pages at/above floor, zero phase hooks, no unapproved duplicate paragraphs, no broken internal links, sitemap/files aligned.
- [ ] Validate JSON-LD: unique H1/title/description/canonical; breadcrumbs; `Service`/`SoftwareApplication`/`Article`/`Report`; `FAQPage` only where Q&A visible.
- [ ] Spot-check keyboard/mobile behaviour on changed templates and contact form.
- [ ] Confirm `sitemap.xml` still has 64 canonical URLs; update `lastmod` for changed URLs only.
- [ ] Confirm no untracked artefacts or generated files are included in deployment.

### Editorial gates

- [ ] Every changed page has an evidence source recorded and an accurate update date.
- [ ] Every brief in `04-content-briefs.md` is addressed; no invented claims.
- [ ] Legal pages reflect actual practices and have owner approval.
- [ ] Read-through for repetition, tone, British/South African spelling consistency and internal-link relevance.

---

## Accepted exemptions and review

| Route | Exemption | Review trigger |
| --- | --- | --- |
| `/hosting/` | Word floor exempt; functional affiliate offer page already meets intent | Re-review if offer content/structure changes |
| `/privacy/`, `/terms/` | Assessed on legal completeness rather than word floor | Re-review on site-process or legal changes |

Any additional exception must state the route, reason, approver and next review date.

---

## Measurement and ongoing cadence

1. **Post-deploy (30 days):** verify indexing, Search Console coverage/queries for expanded pages, no soft-404/duplicate issues.
2. **90 days:** review query/impression trends per page intent, engagement on hubs/case studies, contact conversion quality and any cannibalisation.
3. **Quarterly:** run `content:audit`, review floors/exemptions, refresh evidence dates and plan new articles for thin categories (especially business automation) through `seo-keyword-map.md`.
4. **Whenever a new page/article is proposed:** record primary intent, required floor, evidence inputs and internal links before drafting.
