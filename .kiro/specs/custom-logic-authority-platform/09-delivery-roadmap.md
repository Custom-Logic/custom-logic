# 09 — Delivery Roadmap (90 Days)

**Status:** Specification. **Depends on:** `02`, `03`, `04`, `05`, `06`. **Informs:** `10`.

Four phases over 90 days. Each phase must be **independently complete and publishable**. Do not delay a finished phase for optional content in a later phase.

## 1. Workstreams

| Workstream | Lead | Covers |
| --- | --- | --- |
| **Brand & design** | Design | Identity, tokens, components, homepage, templates (`04`) |
| **Architecture** | Engineering | Routes, templates, content model, redirects (`03`) |
| **Content** | Editorial | Pages, case studies, articles, research (`05`, `07`) |
| **SEO** | Growth | Metadata, structured data, sitemaps, linking, GSC (`06`) |
| **Measurement** | Growth | Analytics, events, dashboards, baseline (`08`) |
| **Approvals** | Owner | Claims, screenshots, people, metrics |

## 2. Phase 1 — Corporate foundation (Days 1–14)

**Goal:** A credible redesigned company presence with the three products represented.

Tasks

- [x] Audit current static-site architecture, routes, metadata, nav, forms, and root dev artefacts (`03` §4.7).
- [x] Approve tokens and evolve `site.css` toward the new direction (`04` §3).
- [x] Redesign the homepage: hero, proof strip, four-capability spine, products preview, case-study feature, research teaser, CTA (`04` §5).
- [x] Establish corporate identity and shared header/footer including legal identity and registration number (`02` R1, R6).
- [x] Create `/products/` hub and the three product landing pages (`03` §4.3; `05` #13–16).
- [x] Build `/company/` hub plus `/company/about/`, `/company/approach/`, `/company/technology/` (`03` §4.1).
- [x] Implement technical SEO foundations: unique title/description/canonical, OG, `Organization`/`WebSite` schema, sitemap, robots (`06` §6–7).
- [x] Establish cross-domain ownership references (footer/identity + contextual product links) without footer link blocks (`06` §4–5).
- [x] Verify navigation, mobile behaviour, accessibility basics, metadata.

**Gate 1:** Homepage and three product pages live; nav has no empty destinations; no unverified claims.

**Implementation status (2026-11-28):** Phase 1 implemented. Static link, metadata, tag-balance and sitemap checks pass; desktop and 500px visual checks pass. Remaining before production sign-off: full WCAG 2.2 AA audit, real product screenshots for galleries (Phase 2), and owner approval of all factual claims. Root dev artefacts and tooling directories still require removal or publish-root protection.

## 3. Phase 2 — Authority development (Days 15–30)

**Goal:** Case studies and the knowledge centre exist with initial original content.

Tasks

- [x] Publish three detailed product case studies at `/work/tenders-sa/`, `/work/ai-tenders-sa/`, `/work/psira-security/` using the seven-part standard (`05` §5).
- [ ] Capture/optimise approved, privacy-safe screenshots with alt text (`04` §6). Deferred: no approved screenshots supplied; no synthetic imagery used.
- [x] Launch `/insights/` with six category hubs and article template (`03` §4.5).
- [x] Publish the first four original articles (`05` #26–29 or equivalent). Seven articles published across all six categories.
- [x] Add author registry and bylines; author page or bio blocks (`05` §8). Organizational byline "Custom Logic Editorial" with bio blocks; individual named authors pending approval.
- [x] Create `/company/technology/` depth and connect to `/engineering/` (`03` §4.6).
- [x] Create `/resources/` hub scaffold (`03` §4.6).
- [x] Update and submit `sitemap.xml`; migrate `/insights/tenders-sa-engineering.html` → trailing-slash (`03` §8; `06` §11). `_redirects` added; Search Console submission pending.

**Gate 2:** Three case studies + insights with ≥4 articles live; each article has author, dates, sources, product/service links.

**Implementation status (2026-11-28):** Phase 2 implemented except approved screenshots. 34 public pages; all internal links resolve; sitemap has 34 URLs; category hubs and seven articles live; legacy `.html` URL redirects via `_redirects`. Pending: real product screenshots, individual named authors, and Google Search Console submission.

## 4. Phase 3 — Research and distribution (Days 31–60)

**Goal:** Original research published and distributed; authority signals begin.

Tasks

- [x] Publish the three launch research pieces (`05` §6; `07` §3), with citation blocks and downloadable versions where justified. Three qualitative reports published; print/save-as-PDF provided via a report action.
- [x] Release technical guides under `/resources/guides/`.
- [x] Publish product-engineering articles that deepen the clusters. Two additional articles added.
- [ ] Establish a maintained LinkedIn company page and publishing rhythm. External task; requires company account.
- [ ] Distribute research to relevant South African technology and business publications. External task.
- [ ] Pursue genuine industry references and partnerships (no paid links). External task.
- [x] Implement analytics events and cross-domain attribution; capture baseline if not already done (`08`). Provider-agnostic event layer added; Search Console baseline capture pending.

**Gate 3:** ≥1 original research report live and distributed; analytics events validated; no link-scheme tactics.

**Implementation status (2026-11-28):** Research, guides and analytics implemented. 41 public pages; three research reports with method, limitations, sources and citation; two deeper engineering articles; analytics dispatcher covers product clicks, case-study opens, insight-to-product/service, enquiry intents and research print/download. Pending: external distribution and partnership work, LinkedIn account, and Search Console baseline. Analytics events are emitted to `dataLayer`/`gtag`/`plausible` if present and as a `cl:analytics` DOM event for validation.

## 5. Phase 4 — Authority expansion (Days 61–90)

**Goal:** Compound what works and convert attention into opportunity.

Tasks

- [x] Expand the strongest-performing content clusters based on 30/60-day data (`08` §6). No traffic data yet; expanded the evidence-backed procurement and data/AI clusters with two articles.
- [x] Publish additional case studies or technical deep dives where justified. Added a procurement data pipeline deep dive.
- [x] Develop downloadable research reports and a citation convention. Print/save-as-PDF, citation guide and copy-citation actions added.
- [ ] Build an industry resource directory only where genuinely useful. Deferred: not justified yet; documented in `11`.
- [ ] Review cross-domain organic traffic and conversions; adjust keyword boundaries (`06`). Requires traffic data; pending.
- [ ] Identify new commercial opportunities from referral and enquiry data. Requires analytics data; pending.
- [x] Consider `/company/leadership/`, `/company/security/`, `/company/partners/`, `/company/careers/` if approved content exists. Security and partners published honestly; leadership and careers deferred for approval.
- [x] 90-day programme review against `08` KPIs. Documented in `11-90-day-review.md`.

**Gate 4:** Documented performance review; prioritised backlog for the next quarter.

**Implementation status (2026-11-28):** Phase 4 code work complete. 47 public pages. Added cluster articles, a technical deep dive, citation convention, security and partners pages, and the 90-day review. Remaining work is external or data-dependent: screenshots, named authors, analytics baseline, distribution, partnerships, and traffic-driven cluster decisions.

## 6. Dependencies and approvals

| Dependency | Needed by | Owner |
| --- | --- | --- |
| Product screenshots (all three) | Phase 1–2 | Products |
| Current capability descriptions (AI Tenders SA, PSiRA) | Phase 1 | Products |
| Founder/leadership bios + photos (optional) | Phase 2 | Owner |
| Verified metrics beyond 2,000-user milestone | Phase 2 | Owner |
| Server-side form endpoint + spam protection | Phase 1 (production contact) | Engineering |
| Analytics provider + GSC access (four domains) | Phase 3 | Growth |
| External publication contacts | Phase 3 | Editorial |

## 7. Risk register

| Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- |
| Missing product screenshots/approvals | Med | High | Start capture early; publish only approved assets |
| Content quality slips under deadline | Med | High | Quality gate; fewer, better assets |
| Keyword cannibalisation across domains | Med | High | Enforce `06` §10 boundaries; review monthly |
| Link-scheme perception | Low | High | Contextual links only; never reciprocal footer blocks |
| Static-site maintenance at scale | Med | Med | Content registry + templates (`03` §7) |
| Unverified claim published | Low | High | Owner approval gate; source every claim |
| Slippage across workstreams | Med | Med | Phase gates; publish complete phases independently |

## 8. Definition of done (per phase)

- Content complete for every route added to nav/sitemap.
- Unique metadata + canonical + valid structured data where applicable.
- Accessibility checks pass on new interfaces.
- Redirects and internal links resolve; no dead ends.
- Owner has reviewed factual claims.
- Analytics events fire correctly for new actions.

## 9. Acceptance for this document

- [ ] Phases, tasks and gates agreed.
- [ ] Workstream owners assigned.
- [ ] Dependencies and approvals logged.
- [ ] Each phase is independently publishable.
