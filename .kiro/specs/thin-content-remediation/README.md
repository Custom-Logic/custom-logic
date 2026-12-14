# Thin Content Remediation — Specification Suite

**Project:** Review every public page on `customlogic.tech`, locate thin content and specify how each gap is fixed.

**Document type:** Remediation specification. Extends `.kiro/specs/product-engineering-authority/` and `.kiro/specs/custom-logic-authority-platform/`; does not replace them.

**Status:** Implemented and owner-approved on 14 December 2026. All 64 canonical pages meet their depth floor or review criteria; content audit, build and tests pass. See `06-owner-approval-record.md` for approved evidence and claims; post-deploy measurement remains ongoing.

**Owner:** Custom Logic SA Pty Ltd.

**Analysis date:** 14 December 2026.

---

## 1. Purpose

The site already has the right structure, metadata, internal links and evidence base. The remaining weakness is depth and substance on most pages.

This suite records:

- a measured, page-by-page thin-content audit of all 64 canonical URLs in `sitemap.xml`;
- the issue register that follows from the audit;
- testable depth, evidence, duplication and governance requirements;
- one specification per issue class;
- page-level content briefs;
- a phased implementation, validation and prevention plan.

## 2. Method and evidence limits

1. Canonical route list: `sitemap.xml` (64 URLs). Untracked development artefacts (`admin/`, `transfer/`, `docs/`, `blog_*`, `pos*.html`, etc.) are out of scope.
2. Word count: visible text inside `<main>`, after removing scripts, styles, tags and entity codes. Counts include headings, cards, metadata blocks and calls to action, so **actual prose is lower** than the measured figure.
3. Manual review: every page's headings, sections, copy, links, structured data and duplication were reviewed.
4. Word-count targets are floors based on page intent, not padding quotas. Repeated boilerplate or keyword stuffing does not count toward a floor.
5. No Search Console data, sales pipeline data or approved customer metrics were available. No claim, metric, person, partner or certification may be invented to reach a floor.

## 3. Headline findings

- **53 of 64 pages (83%) fall below the proposed depth floor for their page type.**
- **46 of those 64 are clearly below the floor.** Seven more (the homepage and six capability pages at 935–968 words) are borderline: structurally sound but short of the stretch floor.
- **12 pages are severely thin (<300 words):** `privacy`, `terms`, `contact`, six insight category hubs, `company/partners`, `company/security` and `resources/research/citation`.
- **11 pages already meet or exceed the floor** and become the quality benchmark for the rest: the 8 new long-form insight articles, the UniLedger case study, the insights hub and the hosting offer page.
- The **UniLedger case study (2,297 words)** and the **new insight articles (1,442–2,074 words)** establish the depth expected from evidence-led content. The older case studies (380–512 words), older articles (494–638 words) and research reports (487–590 words) are far behind that internal benchmark.
- Thinness is not only word count. Hubs repeat two overlapping introductions; phase-named attributes (`data-hub-intro="phase6"`, `data-hub-intro2="phase9"`) remain in markup; several pages use repeated card/CTA sections to reach their current length; and the keyword map still describes 55 pages while the sitemap has 64.
- Legal and trust pages (`privacy` 77 words, `terms` 94 words) are the highest-risk gaps because they affect compliance and buyer trust.

## 4. Issue register

| ID | Issue | Affected pages | Priority | Specification |
| --- | --- | --- | --- | --- |
| TC-01 | Legal and privacy pages severely thin | `/privacy/`, `/terms/` | P0 | `03-issue-specifications.md#tc-01` |
| TC-02 | Contact page lacks expectation-setting and useful guidance | `/contact/` | P1 | `03-issue-specifications.md#tc-02` |
| TC-03 | Older case studies below evidence standard | `/work/tenders-sa/`, `/work/ai-tenders-sa/`, `/work/psira-security/`, `/work/procurement-data-pipeline/` | P1 | `03-issue-specifications.md#tc-03` |
| TC-04 | Research reports below research depth | 3 reports under `/resources/research/` | P1 | `03-issue-specifications.md#tc-04` |
| TC-05 | Insight category hubs thin and structurally shallow | 7 `/insights/<category>/` hubs | P1 | `03-issue-specifications.md#tc-05` |
| TC-06 | Older insight articles below the new article standard | 11 articles published 28 Nov 2026 | P1 | `03-issue-specifications.md#tc-06` |
| TC-07 | Company pages thin | `/company/` plus about, approach, technology, security, partners | P1 | `03-issue-specifications.md#tc-07` |
| TC-08 | Commercial and editorial hubs are navigation shells | `/products/`, `/services/`, `/work/`, `/resources/`, `/resources/guides/`, `/resources/research/` | P1 | `03-issue-specifications.md#tc-08` |
| TC-09 | Product pages below commercial depth floor | 4 `/products/<product>/` pages | P1 | `03-issue-specifications.md#tc-09` |
| TC-10 | Capability pages borderline below stretch floor | 6 `/services/<capability>/` pages | P2 | `03-issue-specifications.md#tc-10` |
| TC-11 | Homepage below stretch floor | `/` | P2 | `03-issue-specifications.md#tc-11` |
| TC-12 | Engineering page thin for its authority role | `/engineering/` | P2 | `03-issue-specifications.md#tc-12` |
| TC-13 | Citation guide incomplete for three reports | `/resources/research/citation/` | P2 | `03-issue-specifications.md#tc-13` |
| TC-14 | Template residue, overlapping hub intros and stale content inventory | Multiple | P1 | `03-issue-specifications.md#tc-14` |
| TC-15 | No automated thin-content gate or ongoing review | Repository-wide | P1 | `03-issue-specifications.md#tc-15` |

## 5. Depth floors

| Page type | Floor | Reason |
| --- | --- | --- |
| Homepage | 1,200 words | Must explain positioning, proof, capabilities and next steps |
| Capability service page | 1,200 words | Commercial evaluation page with FAQ and evidence |
| Product page | 1,000 words | Must answer the six product questions and support evaluation |
| Case study | 1,200 words | Must prove engineering with real approach, constraints and outcomes |
| Insight article | 1,200 words | Must teach a topic and stand alone as an authority asset |
| Research report | 1,500 words | Must carry question, method, findings, limitations and sources |
| Insight category hub | 500 words | Needs original category introduction and curation, not just cards |
| Commercial/editorial hub | 600 words | Needs orientation, selection guidance and substantive links |
| Company page | 800 words (partners 600) | Must establish trust and operating context |
| Engineering page | 800 words | Must demonstrate first-party engineering practice |
| Contact page | 400 words | Must set expectations, explain next steps and reduce friction |
| Citation guide | 400 words | Must cover all reports and reuse terms |
| Legal pages | Completeness-based | Required legal sections and review matter more than word count |
| Hosting offer page | Exempt | 530-word functional affiliate disclosure already meets its intent |

## 6. Guardrails

1. **No invented authority.** No fabricated customers, testimonials, logos, ratings, certifications, partnerships, team members, incidents or metrics. Existing approved facts stay date-stamped.
2. **Evidence first.** Each page brief lists required evidence inputs. Where evidence is unavailable, narrow the claim or omit it rather than inventing depth.
3. **No route sprawl.** Preserve all 64 canonical URLs. New routes require a separate approved specification.
4. **No padding.** Word floors must be met with useful explanation, examples, decision criteria, checklists, tables or evidence. Repeated card copy and boilerplate do not count.
5. **Source-of-truth metadata.** Metadata, breadcrumbs and JSON-LD are generated from `scripts/seo-data.mjs` and `scripts/seo-build.mjs`. Update the source data and rebuild; do not hand-edit generated heads.
6. **Visible FAQ only.** Add `FAQPage` structured data only for questions and answers that are visible on the page.
7. **Static deployment preserved.** No framework, CMS or runtime dependency is introduced.
8. **Owner approval for legal pages.** Privacy and terms changes must be accurate to actual site practices and approved by the site owner before publication. External legal review is optional at the owner's discretion and is not required by this programme.
9. **Editorial review required.** Named or approved editorial owner signs off before publication; real publish/update dates are recorded.
10. **No cannibalisation.** Each page keeps one primary intent; update `seo-keyword-map.md` before adding new article targets.

## 7. Document map

| # | Document | Purpose |
| --- | --- | --- |
| — | `README.md` | Scope, findings, issue register, floors, guardrails |
| 01 | `01-page-audit.md` | Method, summary counts and 64-page measured inventory |
| 02 | `02-requirements.md` | Testable requirements and acceptance criteria |
| 03 | `03-issue-specifications.md` | One specification per issue (TC-01 to TC-15) |
| 04 | `04-content-briefs.md` | Page-level briefs for every below-floor page |
| 05 | `05-implementation-plan.md` | Phased execution, validation gates and regression prevention |

**Suggested reading order:** `01` → `03` → `04` → `02` → `05`.

## 8. Definition of success

- Every non-exempt page meets or exceeds its depth floor with original, page-specific content.
- All P0 and P1 issues are closed and verified; every P2 page is either closed or explicitly accepted as an exception in `05-implementation-plan.md`.
- Overlapping hub intros, phase-named hooks and stale inventory references are removed.
- Legal pages accurately reflect actual site practices and have documented owner approval; evidence-dependent pages have an approved evidence record.
- `npm run build` and `npm run check` pass after content and metadata updates.
- A content-audit script prevents silent regression and reports zero unexplained below-floor pages.
