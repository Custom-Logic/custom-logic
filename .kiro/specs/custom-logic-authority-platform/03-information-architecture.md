# 03 — Information Architecture

**Status:** Specification. **Depends on:** `01`, `02`. **Informs:** `04`, `05`, `06`, `09`, `10`.

This document defines every public route, its purpose, template, search target and relationships. It also records decisions where the source brief was redundant and where the current site's URLs must be preserved or migrated.

## 1. Architecture principles

1. **Static, folder-based routes.** Preserve the dependency-free Cloudflare Pages model: each public route is a folder with an `index.html`, giving a clean canonical URL ending in `/`.
2. **One canonical URL per page.** No `.html` canonical content URLs. No duplicate routes for the same content.
3. **No empty destinations.** A route appears in navigation, sitemap or internal links only when it has complete content.
4. **Hub-and-spoke.** Each section has an index hub (`/products/`, `/work/`, `/insights/`, `/services/`, `/resources/`) and child detail pages.
5. **Stable public URLs.** Keep already-indexed routes where practical; migrate inconsistent ones with 301 redirects.
6. **Separation of concerns.** The corporate domain explains the company; it does not reproduce product-owned transactional content.

## 2. Decisions record (source-brief ambiguities)

| Decision | Choice | Rationale |
| --- | --- | --- |
| `/solutions/` vs existing `/services/` | Keep `/services/` as the canonical hub; label it "Solutions" in navigation | Avoids churn on an indexed route while adopting the strategic label |
| `/case-studies/` vs existing `/work/` | Keep `/work/` as the canonical hub; label it "Case Studies" / "Work" | Preserves existing `/work/` and `/work/tenders-sa/` equity |
| Top-level "Partners & Careers" vs `/company/partners/`, `/company/careers/` | Canonical pages at `/company/partners/` and `/company/careers/`; no top-level duplicates | Source listed both; single canonical location prevents duplication |
| `/company/privacy/` vs `/privacy/` | Canonical at `/privacy/`; `/company/` links to it | One privacy notice, one canonical |
| `/engineering/` vs `/company/technology/` vs `/services/software-development/` | Keep all three with distinct boundaries (see §4.6) | Engineering = depth proof; Technology = stack/architecture; Software development = commercial offering |
| `/insights/[slug].html` | Migrate to `/insights/[slug]/`; 301 from `.html` | Consistent trailing-slash canonical; existing article preserved |
| Root-level dev artefacts (`anime.html`, `pos.html`, etc.) | Exclude from public IA; audit and remove or redirect | Not part of the authority site; avoid indexing noise |

## 3. Page templates

| Template | Used by | Key regions |
| --- | --- | --- |
| **Home** | `/` | Hero, proof strip, capability spine, products preview, case-study feature, research teaser, CTA |
| **Section hub** | `/products/`, `/work/`, `/services/`, `/insights/`, `/resources/`, `/company/` | Intro, filter/category or grouped cards, featured item, CTA |
| **Product** | `/products/*` | Problem, origin story, audience, how it works, features, screenshots, use cases, history, platform CTA |
| **Case study** | `/work/*` | Overview, problem, challenge, architecture, technologies, implementation, results, lessons, gallery, CTA |
| **Service / capability** | `/services/*` | Buyer problem, intended client, outcomes, deliverables, evidence, CTA |
| **Article / insight** | `/insights/<slug>/` | Title, author, dates, body, sources, related content, product/service links |
| **Category** | `/insights/<category>/` | Category intro, article list, subscribe/CTA |
| **Research report** | `/resources/research/<slug>/` | Abstract, methodology, findings, downloads, citation |
| **Static / legal** | `/privacy/`, `/terms/` | Long-form legal content |
| **Form** | `/contact/` | Intent paths, qualified form, validation, direct-email fallback |

## 4. Route specification

Status legend: **Live** (exists, refine), **Extend** (exists, expand), **New** (create), **Redirect** (migrate), **Exclude** (not public).

### 4.1 Root and company

| Route | Template | Purpose | Primary search target | Status |
| --- | --- | --- | --- | --- |
| `/` | Home | Company identity, capability, proof, featured products, research | software development company South Africa | Live |
| `/company/` | Section hub | Company background, mission, vision, legal identity | Custom Logic company South Africa | Extend |
| `/company/about/` | Company | History, why founded, ownership, operating context | South African technology company | New |
| `/company/leadership/` | Company | Real founder/leadership profiles (approval-gated) | Custom Logic leadership | New (conditional) |
| `/company/approach/` | Company | Methodology: understand, shape, build, operate | product engineering approach | New |
| `/company/technology/` | Company | Stack, architecture, engineering disciplines | software technology stack South Africa | New |
| `/company/security/` | Company | Security/privacy posture (non-sensitive) | software company security South Africa | New |
| `/company/partners/` | Company | Partnership model and genuine partners only | technology partnerships South Africa | New (conditional) |
| `/company/careers/` | Company | Working at Custom Logic, open roles | software jobs South Africa | New (conditional) |
| `/contact/` | Form | Qualified enquiries by intent | contact Custom Logic | Live |
| `/privacy/` | Static | Privacy notice incl. enquiry data | privacy policy | Live |
| `/terms/` | Static | Terms of use | terms | Live |

### 4.2 Solutions (commercial capabilities) — hub `/services/`

| Route | Template | Purpose | Primary search target | Status |
| --- | --- | --- | --- | --- |
| `/services/` | Section hub | Overview of four capability pillars and five offerings | custom software development South Africa | Extend |
| `/services/software-development/` | Service | Custom software and product engineering | custom software development | New |
| `/services/artificial-intelligence/` | Service | AI engineering and implementation | AI development company South Africa | New |
| `/services/automation/` | Service | Business process automation and integration | business automation solutions | New |
| `/services/data-intelligence/` | Service | Data processing, BI and intelligence platforms | business intelligence solutions | New |
| `/services/digital-transformation/` | Service | Digital transformation engagements | digital transformation South Africa | New |
| `/engineering/` | Service/technical | Technical depth and engineering practice (proof) | software engineering South Africa | Extend |

**4.6 Boundary between engineering routes**

- `/services/software-development/` — commercial offering, buyer outcomes, deliverables.
- `/company/technology/` — what the company uses and how it architects systems (stack-level).
- `/engineering/` — engineering practice and depth, with evidence links to case studies.
No page duplicates another's core content; each cross-links.

### 4.3 Products

| Route | Template | Purpose | Primary search target | Status |
| --- | --- | --- | --- | --- |
| `/products/` | Section hub | Directory of owned products, status and audience | software products South Africa | Extend |
| `/products/tenders-sa/` | Product | Tenders-SA problem, capability, screenshots, platform link | tender management software South Africa | New |
| `/products/ai-tenders-sa/` | Product | AI Tenders SA tools, audience, platform link | AI tender tools South Africa | New |
| `/products/psira-security/` | Product | PSiRA compliance/workforce product, platform link | PSiRA compliance software | New |

### 4.4 Work / case studies

| Route | Template | Purpose | Primary search target | Status |
| --- | --- | --- | --- | --- |
| `/work/` | Section hub | Case-study index grouped by product and capability | software case studies South Africa | Extend |
| `/work/tenders-sa/` | Case study | Tenders-SA engineering case study | tender platform case study | Extend |
| `/work/ai-tenders-sa/` | Case study | AI Tenders SA engineering case study | AI tender tool development | New |
| `/work/psira-security/` | Case study | PSiRA Security engineering case study | compliance software development | New |
| `/work/procurement-intelligence/` | Case study | Data-engineering deep dive (optional) | procurement data engineering | New (optional) |
| `/work/ai-document-analysis/` | Case study | AI document-analysis capability (optional) | AI document analysis South Africa | New (optional) |

**Rule:** Do not split one product into many shallow case studies to appear larger. Secondary technical case studies publish only with a real problem, implementation and result.

### 4.5 Insights (knowledge centre)

| Route | Template | Purpose | Primary search target | Status |
| --- | --- | --- | --- | --- |
| `/insights/` | Section hub | Knowledge-centre home, six categories, latest | South African technology insights | Extend |
| `/insights/artificial-intelligence/` | Category | AI articles | AI South Africa | New |
| `/insights/software-engineering/` | Category | Engineering articles | software engineering South Africa | New |
| `/insights/procurement-technology/` | Category | Procurement-technology articles | procurement technology | New |
| `/insights/business-automation/` | Category | Automation articles | business automation | New |
| `/insights/data-intelligence/` | Category | Data-intelligence articles | data intelligence | New |
| `/insights/digital-innovation/` | Category | Digital-innovation articles | digital innovation South Africa | New |
| `/insights/<slug>/` | Article | Individual original article | article-specific | New |
| `/insights/tenders-sa-engineering/` | Article | Existing article, migrated to clean URL | — | Redirect from `.html` |

### 4.6 Resources

| Route | Template | Purpose | Primary search target | Status |
| --- | --- | --- | --- | --- |
| `/resources/` | Section hub | Guides, research, glossary, publications | technology resources South Africa | New |
| `/resources/guides/` | Section hub | Practical technical/industry guides | — | New |
| `/resources/research/` | Section hub | Original research reports | South African AI procurement research | New |
| `/resources/research/<slug>/` | Research report | Individual report with citation | report-specific | New |
| `/resources/glossary/` | Glossary | Technology/procurement/compliance terms | technology glossary | New (when justified) |
| `/resources/publications/` | Publications | External mentions, citations, press | — | New (when justified) |

### 4.7 Excluded from public IA

`/admin/`, `/transfer/`, `blog_content/`, `blog_templates/`, `docs/`, `prompts/`, and root-level dev artefacts (`anime.html`, `pos.html`, `pos_quote.html`, `combined_templates.html`, `mobile-menu-tests.html`, `original_pos.html`, `son_of_anton.html`, etc.).

Action: ensure these are not linked, not in the sitemap and not indexable. If deployed, add `noindex`/`robots` protection or relocate outside the publish root. Audit in Phase 1.

## 5. Navigation model

### 5.1 Primary navigation

`Products` · `Solutions` · `Case Studies` · `Insights` · `Company` · **[Build with us]**

- `Resources` lives in the Insights section and footer until enough content justifies a primary slot.
- Each primary item links to its hub; hubs expose children.

### 5.2 Footer

- Concise company description + legal identity (Custom Logic SA Pty Ltd · 2024/853353/07).
- Product links: Tenders-SA, AI Tenders SA, PSiRA Security (external canonical domains).
- Section links: Solutions, Case Studies, Insights, Resources, Company, Contact.
- Legal: Privacy, Terms.
- Current copyright year.
- Social/professional profiles only when officially maintained.

### 5.3 Contextual actions

- Explore our products → `/products/`
- Build with us → `/contact/?intent=build-product`
- Read case study → `/work/<slug>/`
- Visit platform → external canonical product domain (with `rel="noopener"`, `target` as appropriate)

## 6. Internal linking clusters

| Cluster | Hub | Spokes | Cross-links |
| --- | --- | --- | --- |
| Software engineering | `/services/software-development/` | `/services/`, `/engineering/`, `/work/*`, related insights | ↔ `/company/technology/` |
| AI | `/services/artificial-intelligence/` | `/products/ai-tenders-sa/`, AI insights, AI case study | ↔ `/resources/research/` |
| Procurement tech | `/products/tenders-sa/` | `/work/tenders-sa/`, procurement insights | → `tenders-sa.org` |
| Compliance tech | `/products/psira-security/` | `/work/psira-security/`, compliance insights | → `psirasecurity.co.za` |
| Data intelligence | `/services/data-intelligence/` | `/work/procurement-intelligence/`, data insights | ↔ `/resources/` |

Every article links to at least one product or service page, and at least one related article.

## 7. Content model

Define reusable structured content. On a static site this can be a typed local registry (JSON/JS) consumed by templates, or hand-authored pages generated from the same data. Do not introduce a CMS unless publishing cadence justifies it.

### Product
`name`, `slug`, `domain`, `status` (live/pilot/planned), `audience`, `problem`, `outcome`, `summary`, `verifiedMetrics[]` (value, label, asOf), `platformUrl`, `caseStudyUrl`, `screenshots[]`, `capabilities[]`, `history`.

### CaseStudy
`title`, `slug`, `product`, `industry`, `problem`, `challenge`, `architecture`, `technologies[]`, `implementation`, `results[]`, `lessons[]`, `gallery[]`, `relatedServices[]`, `relatedInsights[]`, `cta`.

### Service
`name`, `slug`, `pillar`, `buyerProblem`, `intendedClient`, `outcomes[]`, `deliverables[]`, `evidence[]`, `relatedCaseStudies[]`, `cta`.

### Insight
`title`, `slug`, `category`, `summary`, `authorId`, `publishedAt`, `updatedAt`, `sources[]`, `body`, `relatedProducts[]`, `relatedServices[]`, `relatedInsights[]`, `metadata` (title/description/canonical/OG).

### ResearchReport
`title`, `slug`, `abstract`, `methodology`, `findings[]`, `sources[]`, `publishedAt`, `authors[]`, `downloads[]`, `citation`.

### Author
`id`, `name`, `role`, `bio`, `photo`, `profileUrl[]` (only official).

### CompanyFact
`label`, `value`, `asOf` (for time-bound metrics), `source`.

## 8. Migration and redirect table

| From | To | Type | Reason |
| --- | --- | --- | --- |
| `/insights/tenders-sa-engineering.html` | `/insights/tenders-sa-engineering/` | 301 | Clean trailing-slash canonical |
| Root dev artefacts (audited list) | Remove or → `/` | Remove/301 | Not public content |
| Any legacy `/products/tenders-sa` (if created without slash) | `/products/tenders-sa/` | 301 | Canonical normalisation |
| Any legacy `/work/govradar`, `/work/ai-tenders` etc. | Canonical `/work/<slug>/` | 301 | Naming consistency |

Rule: publish redirects only after confirming the target exists; test in production-equivalent deployment; update `sitemap.xml` to reflect canonical URLs only.

## 9. Sitemap and robots

- One `sitemap.xml` listing only canonical, complete public routes.
- Priorities: `/` = 1.0; section hubs = 0.8–0.9; product pages and case studies = 0.8; articles = 0.6–0.7; legal = 0.3.
- `lastmod` updated only when content materially changes.
- `robots.txt` allows public routes; disallows excluded/tooling paths.

## 10. Acceptance for this document

- [ ] Every public route has a template, purpose and search target.
- [ ] No navigation destination is empty.
- [ ] Decisions record resolves all source-brief ambiguities.
- [ ] Migration table is validated against the live site and Search Console.
- [ ] Content model supports products, case studies, services, insights, research and facts.
