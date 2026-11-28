# 03 - Architecture, SEO and Authority Standards

**Status:** Specification. **Depends on:** `README.md`, `01-current-state-audit.md`, `02-requirements.md`. **Informs:** `04`, `05`.

---

## 1. Architecture decision record

The brief recommends a short root-level architecture. The live site already has indexed `/services/` URLs. This specification preserves existing canonical URLs and creates only genuinely missing pages.

| Recommended route | Adopted canonical route | Action | Reason |
| --- | --- | --- | --- |
| `/` | `/` | Update content | Existing homepage |
| `/company` | `/company/` | Update | Existing canonical |
| `/about` | `/company/about/` | No new page | Avoid duplicate about page |
| `/technology` | `/company/technology/` | Update | Existing canonical |
| `/engineering` | `/engineering/` | Update | Existing canonical |
| `/contact` | `/contact/` | Update | Existing canonical |
| `/products/tenders-sa` | `/products/tenders-sa/` | Update | Existing canonical |
| `/products/psira-security` | `/products/psira-security/` | Update | Existing canonical |
| `/products/uniledger` | `/products/uniledger/` | Update | Existing canonical |
| `/products/ai-tenders-sa` | `/products/ai-tenders-sa/` | Update | Existing canonical |
| `/software-development` | `/services/software-development/` | No duplicate | Live and indexed |
| `/ai-development` | `/services/artificial-intelligence/` | No duplicate; title already targets AI development | Live and indexed |
| `/data-platforms` | `/services/data-platforms/` | New page | Missing capability |
| `/business-automation` | `/services/business-automation/` | New page | Missing capability |
| `/enterprise-software` | `/services/enterprise-software/` | New page | Missing capability |
| `/cloud-engineering` | `/services/cloud-engineering/` | New page | Missing capability |
| `/insights` | `/insights/` | Update hub | Existing canonical |
| `/insights/ai-and-automation` | `/insights/artificial-intelligence/` + `/insights/business-automation/` | No new hub | Existing coverage |
| `/insights/product-engineering` | `/insights/software-engineering/` + `/engineering/` | No new hub | Existing coverage |
| `/insights/industry-software` | `/insights/procurement-technology/` + `/insights/digital-innovation/` + `/insights/tenders-sa-engineering/` | No new hub | Existing coverage |

### Optional redirect aliases

Short aliases MAY be added only as 301 redirects to the existing canonical pages:

| Alias | Canonical target |
| --- | --- |
| `/software-development` | `/services/software-development/` |
| `/ai-development` | `/services/artificial-intelligence/` |
| `/about` | `/company/about/` |

Aliases MUST NOT serve duplicate content. They are convenience redirects only and are not added to the sitemap.

### Routes explicitly rejected

- `/services/automation/` - superseded by `/services/business-automation/`.
- `/services/data-intelligence/` - superseded by `/services/data-platforms/` for the commercial service. The insight category remains `/insights/data-intelligence/`.
- `/services/digital-transformation/` - deferred; would be generic and overlapping.
- `/insights/ai-and-automation/` - duplicate of two existing categories.
- `/insights/product-engineering/` - duplicate of software engineering plus Engineering.
- `/insights/industry-software/` - duplicate of three existing categories.

---

## 2. Final public route map

Status legend: **Update** (exists, change), **New** (create), **Keep** (exists, no structural change), **No new page** (mapped to existing).

### 2.1 Root, company and engineering

| Route | Status | Purpose |
| --- | --- | --- |
| `/` | Update | Product-engineering positioning and equal product proof |
| `/company/` | Update | Company hub with product-engineering identity |
| `/company/about/` | Update | Background and operating context |
| `/company/approach/` | Update | Product engineering method |
| `/company/technology/` | Keep | Stack and architecture |
| `/company/security/` | Keep | Security principles and non-claims |
| `/company/partners/` | Keep | Partnership approach |
| `/engineering/` | Update | Engineering practice and first-party evidence |
| `/contact/` | Keep | Qualified enquiry |
| `/privacy/` | Keep | Privacy notice |
| `/terms/` | Keep | Terms |

### 2.2 Products

| Route | Status | Purpose |
| --- | --- | --- |
| `/products/` | Update | Four-product portfolio hub |
| `/products/tenders-sa/` | Update | Procurement intelligence product |
| `/products/ai-tenders-sa/` | Update | AI tender tools product |
| `/products/psira-security/` | Update | Security compliance product |
| `/products/uniledger/` | Update | Bookkeeping and VAT product |

### 2.3 Capabilities

| Route | Status | Purpose |
| --- | --- | --- |
| `/services/` | Update | Six-capability hub and product-engineering spine |
| `/services/software-development/` | Update | Custom software and product engineering |
| `/services/artificial-intelligence/` | Update | AI development and applied AI |
| `/services/data-platforms/` | New | Data engineering and intelligence platforms |
| `/services/business-automation/` | New | Workflow automation and integration |
| `/services/enterprise-software/` | New | Enterprise systems and integration |
| `/services/cloud-engineering/` | New | Production operations and reliability |

### 2.4 Work and case studies

| Route | Status | Purpose |
| --- | --- | --- |
| `/work/` | Update | Case-study hub, product-engineering framing |
| `/work/tenders-sa/` | Keep | Tenders-SA engineering case study |
| `/work/ai-tenders-sa/` | Keep | AI Tenders SA engineering case study |
| `/work/psira-security/` | Keep | PSiRA Security engineering case study |
| `/work/procurement-data-pipeline/` | Keep | Data-engineering deep dive |

### 2.5 Insights

| Route | Status | Purpose |
| --- | --- | --- |
| `/insights/` | Update | Knowledge hub with product-engineering series framing |
| `/insights/artificial-intelligence/` | Update | AI and automation theme, part 1 |
| `/insights/business-automation/` | Update | AI and automation theme, part 2 |
| `/insights/software-engineering/` | Update | Product-engineering theme |
| `/insights/procurement-technology/` | Update | Industry-software theme |
| `/insights/digital-innovation/` | Update | Industry-software theme |
| `/insights/data-intelligence/` | Keep | Data platforms theme |
| `/insights/tenders-sa-engineering/` | Keep | Tenders-SA engineering series |
| Existing article URLs | Keep | No URL changes |
| No new category hubs | - | See mapping in section 1 |

### 2.6 Resources and legal

| Route | Status | Purpose |
| --- | --- | --- |
| `/resources/` | Keep | Resources hub |
| `/resources/guides/` | Keep | Guides |
| `/resources/research/` | Keep | Research hub |
| `/resources/research/<slug>/` | Keep | Research reports |
| `/resources/research/citation/` | Keep | Citation guide |
| `/privacy/` | Keep | Privacy |
| `/terms/` | Keep | Terms |

Expected public page count after implementation: **54** (50 existing + 4 new capability pages).

---

## 3. Keyword and intent map

No two pages may share the same primary query target.

| Page | Primary query | Secondary queries | Buyer intent |
| --- | --- | --- | --- |
| `/` | software product engineering South Africa | software development company South Africa; software product engineering company; AI development South Africa | Category discovery and credibility |
| `/company/` | software product engineering company South Africa | Custom Logic South Africa; South African software company | Company validation |
| `/company/about/` | about Custom Logic South Africa | South African software company; product engineering company | Trust and background |
| `/company/approach/` | product engineering approach | software product development process; software delivery method | Evaluation of method |
| `/company/technology/` | software architecture South Africa | software technology stack; cloud architecture | Technical validation |
| `/engineering/` | software engineering South Africa | production software engineering; data engineering practice | Technical depth |
| `/contact/` | contact Custom Logic | software development enquiry South Africa | Conversion |
| `/products/` | software products South Africa | South African software platforms; owned software products | Portfolio discovery |
| `/products/tenders-sa/` | procurement intelligence platform South Africa | tender discovery software; procurement data platform | Product evaluation |
| `/products/ai-tenders-sa/` | AI tender tools South Africa | AI tender analysis; tender document AI | Product evaluation |
| `/products/psira-security/` | PSiRA compliance software | security workforce compliance software; security tender readiness | Product evaluation |
| `/products/uniledger/` | bookkeeping software South Africa | VAT bookkeeping software; accountant bookkeeping platform | Product evaluation |
| `/services/` | software product engineering capabilities South Africa | custom software development South Africa; AI development South Africa; data platform development | Capability discovery |
| `/services/software-development/` | custom software development South Africa | software product engineering; custom software development company | Commercial service |
| `/services/artificial-intelligence/` | AI development South Africa | AI development company South Africa; applied AI development | Commercial service |
| `/services/data-platforms/` | data platform development South Africa | data engineering South Africa; business intelligence platform South Africa | Commercial service |
| `/services/business-automation/` | business automation South Africa | workflow automation South Africa; process automation company South Africa | Commercial service |
| `/services/enterprise-software/` | enterprise software development South Africa | enterprise application development South Africa; custom enterprise software | Commercial service |
| `/services/cloud-engineering/` | cloud engineering South Africa | cloud infrastructure South Africa; DevOps South Africa; production operations | Commercial service |
| `/work/` | software engineering case studies South Africa | software case studies South Africa; product engineering case study | Proof |
| `/insights/` | South African technology insights | software product engineering insights; AI and software insights | Research discovery |
| `/insights/artificial-intelligence/` | AI South Africa | applied AI insights South Africa; AI automation insights | Informational |
| `/insights/business-automation/` | business automation insights | workflow automation insights; compliance automation | Informational |
| `/insights/software-engineering/` | software engineering insights | product engineering insights South Africa; SaaS engineering | Informational |
| `/insights/procurement-technology/` | procurement technology insights | procurement intelligence; digital procurement | Informational |
| `/insights/digital-innovation/` | digital innovation South Africa | industry software insights; compliance technology | Informational |
| `/insights/data-intelligence/` | data intelligence insights | data platform insights; procurement data quality | Informational |

### Keyword boundary rules

| Page | Must target | Must not target |
| --- | --- | --- |
| Corporate pages | Software product engineering, company, capability | Transactional tender discovery, tender alerts, PSiRA registration |
| Product pages | Product-specific evaluation terms | Broad corporate consulting terms |
| Service pages | Commercial capability terms | Product-owned transactional terms |
| Insight pages | Informational research terms | Commercial service terms as primary |

South Africa may appear as market context. Do not create "software development [city]" pages.

---

## 4. Metadata matrix

Titles are approximate character counts. Keep titles near 50-60 characters and descriptions near 140-160. Each description must be unique and factual.

| Page | Recommended title | Recommended meta description | H1 |
| --- | --- | --- | --- |
| `/` | Software product engineering South Africa \| Custom Logic | Custom Logic is a South African software product engineering company. We build, own and operate platforms, data systems and automation for complex industries. | We build, own and operate software products for complex industries. |
| `/company/` | Product engineering company South Africa \| Custom Logic | Custom Logic is a South African software product engineering company behind four live platforms for procurement, AI, compliance and bookkeeping. | The software product engineering company behind four live platforms. |
| `/company/about/` | About Custom Logic \| Product engineering South Africa | Learn how Custom Logic combines product ownership, software engineering and applied AI to build and operate platforms for complex industries. | A South African company built around product engineering. |
| `/company/approach/` | Product engineering approach \| Custom Logic | How Custom Logic understands a problem, shapes the right system, builds in useful increments and improves software in production. | A product engineering method built for real operations. |
| `/company/technology/` | Software architecture and technology \| Custom Logic | The technology, architecture and engineering disciplines Custom Logic uses to build and operate production software platforms. | Technology and architecture for products that run. |
| `/engineering/` | Software engineering South Africa \| Custom Logic | Production engineering for information-heavy systems: data ingestion, document processing, search, automation and live operations. | Production engineering for information-heavy systems. |
| `/contact/` | Contact Custom Logic \| Software product engineering | Start a conversation about a software product, platform, automation, data system or AI project with Custom Logic in South Africa. | Tell us what is difficult today. |
| `/products/` | Owned software products South Africa \| Custom Logic | Four software products built and operated by Custom Logic: Tenders-SA, AI Tenders SA, PSiRA Security and UniLedger. | Products we own, operate and keep improving. |
| `/products/tenders-sa/` | Tenders-SA \| Procurement intelligence platform \| Custom Logic | Tenders-SA is a procurement intelligence platform built and operated by Custom Logic for South African suppliers and procurement teams. | Tenders-SA procurement intelligence. |
| `/products/ai-tenders-sa/` | AI Tenders SA \| AI tender tools South Africa \| Custom Logic | AI Tenders SA provides practical AI tender tools and guidance for South African suppliers, with human review at the centre. | AI tender tools for South African suppliers. |
| `/products/psira-security/` | PSiRA compliance software South Africa \| Custom Logic | PSiRA Security brings security compliance, workforce verification and tender readiness into a clearer digital workflow for South African security companies. | Compliance and workforce technology for security companies. |
| `/products/uniledger/` | UniLedger bookkeeping software South Africa \| Custom Logic | UniLedger helps South African businesses and accountants import bank statements, review books, prepare VAT schedules and approve month-end. | Bookkeeping and VAT workflows for South African businesses. |
| `/services/` | Software product engineering capabilities \| Custom Logic | Explore Custom Logic capabilities: custom software development, AI development, data platforms, business automation, enterprise software and cloud engineering. | Product engineering capabilities for complex work. |
| `/services/software-development/` | Custom software development South Africa \| Custom Logic | Custom software development and product engineering from Custom Logic: web platforms, business systems, APIs and cloud delivery for complex operations. | Custom software development and product engineering. |
| `/services/artificial-intelligence/` | AI development South Africa \| Custom Logic | AI development South Africa: Custom Logic applies document intelligence, grounded assistants, agents and automation with human review. | Applied AI development for real, difficult work. |
| `/services/data-platforms/` | Data platform development South Africa \| Custom Logic | Custom Logic designs and builds data platforms in South Africa: ingestion, normalisation, search, reporting and intelligence products for complex data. | Data platforms for fragmented, high-consequence information. |
| `/services/business-automation/` | Business automation South Africa \| Custom Logic | Business automation and workflow integration from Custom Logic: document workflows, approvals, notifications and system-to-system automation with human review. | Business automation with human review at the centre. |
| `/services/enterprise-software/` | Enterprise software development South Africa \| Custom Logic | Enterprise software development in South Africa for integration-heavy operations: internal systems, APIs, identity, auditability and legacy integration. | Enterprise software for integration-heavy operations. |
| `/services/cloud-engineering/` | Cloud engineering South Africa \| Custom Logic | Cloud engineering and production operations from Custom Logic: deployment, monitoring, recovery, reliability and controlled improvement for live platforms. | Cloud engineering for software that has to stay live. |
| `/work/` | Software engineering case studies South Africa \| Custom Logic | Engineering case studies from software products Custom Logic owns and operates, covering procurement data, AI workflows and compliance technology. | Case studies from products we operate. |
| `/insights/` | Software and AI insights South Africa \| Custom Logic | Original insight and research on software product engineering, AI, automation, data and industry software from the team that operates four platforms. | What operating difficult platforms teaches us. |
| `/insights/artificial-intelligence/` | AI insights South Africa \| Custom Logic | Original articles on applied AI, document intelligence, grounded assistance and automation in South African operations. | AI and automation insights. |
| `/insights/business-automation/` | Business automation insights \| Custom Logic | Practical articles on workflow automation, compliance automation and system integration for complex operations. | Business automation insights. |
| `/insights/software-engineering/` | Software engineering insights \| Custom Logic | Product engineering lessons from building and operating live software platforms: architecture, reliability, delivery and scale. | Software and product engineering insights. |
| `/insights/procurement-technology/` | Procurement technology insights \| Custom Logic | Articles on procurement intelligence, tender technology and public-sector data for South African organisations. | Procurement technology insights. |
| `/insights/digital-innovation/` | Digital innovation insights South Africa \| Custom Logic | Articles on industry software, compliance technology and digital innovation in regulated South African sectors. | Industry software and digital innovation. |
| `/insights/data-intelligence/` | Data intelligence insights \| Custom Logic | Articles on data quality, procurement data, search and intelligence platforms for complex information. | Data intelligence insights. |

### Metadata rules

1. Use the primary query once in the title or H1, not repeatedly in every heading.
2. Do not use pipe separators more than twice in a title.
3. Meta descriptions must read as a sentence, not a keyword list.
4. Product titles must include the product name and one clear category.
5. Capability titles must include "South Africa" only where it is natural and accurate.
6. Do not use the same meta description on two pages.
7. Update the description when the page's core offer changes materially.

---

## 5. Content depth targets

Word counts are a proxy for substantive coverage, not a ranking factor. Do not pad.

| Page type | Target range | Required substance |
| --- | --- | --- |
| Homepage | 900-1,200 words | Positioning, four-product proof, six capabilities, evidence, research, conversion |
| Company hub and about | 700-1,000 words | Identity, product ownership, operating context, legal facts |
| Product page | 900-1,300 words | Six-question standard, capabilities, audience, differentiation, relationship, evidence |
| Capability page | 1,000-1,500 words | Buyer problem, who it is for, outcomes, deliverables, approach, evidence, boundaries |
| Engineering page | 700-1,000 words | Practice, architecture themes, evidence links |
| Insight category hub | 300-500 words | Original scope, audience, curated series, related capability |
| Article | 800-1,500 words | Original argument, examples, sources, recommendations, related reading |
| Case study | 900-1,500 words | Problem, challenge, architecture, implementation, results, lessons |

---

## 6. Structured data matrix

| Page type | Required schema | Notes |
| --- | --- | --- |
| All pages | `Organization` | Reference `https://customlogic.tech/#organization`; do not duplicate full organization details in nested nodes |
| Home | `WebSite` | `publisher` references Organization `@id` |
| All non-home pages | `BreadcrumbList` | Must match visible breadcrumb hierarchy |
| Products hub | `ItemList` | List the four products |
| Product pages | `SoftwareApplication` | Match visible status, audience, category and provider; no fake offers or ratings |
| Services hub | `ItemList` | Optional; list six capabilities |
| Capability pages | `Service` | `provider` = Organization `@id`; `areaServed` = South Africa |
| Case studies | `Article` | Keep author/publisher/dates; add BreadcrumbList |
| Insight articles | `Article` | Use approved byline, datePublished, dateModified, publisher |
| Insight category hubs | `CollectionPage` | Optional; only if it matches visible content |
| Research reports | `Report` or `CreativeWork` | Include author, date, publisher, citation |
| Contact | `ContactPage` | Do not mark up a fake address |
| FAQ block | `FAQPage` | Only when the visible page contains the same Q&A |

### Schema guardrails

- Do not mark up prices, ratings, reviews, awards or offers that do not exist.
- Do not use `Product` with merchant fields for a software platform unless the visible page supports them.
- Do not publish an address, city or phone number that has not been approved.
- Validate every JSON-LD block before deployment.

---

## 7. Internal linking model

### 7.1 Hub-and-spoke links

| From | Must link to |
| --- | --- |
| Homepage | Products hub, all four product pages, Services hub, Engineering, Work, Insights |
| Company hub | About, Approach, Technology, Engineering, Products, Contact |
| Products hub | All four product pages, relevant capability pages, Work |
| Product page | Its case study, two related capability pages, related products, external platform |
| Services hub | All six capability pages, Products, Work, relevant insights |
| Capability page | Two related capabilities, one product, one case study or deep dive, one insight article |
| Engineering page | Capability pages, case studies, technology page |
| Work hub | All case studies, relevant capability and product pages |
| Insight article | One capability or product page, one related article, related research |
| Insight category hub | Related capability, related product, curated articles |

### 7.2 Anchor text rules

- Use descriptive anchors: "custom software development in South Africa", not "click here".
- Use the product name for product links.
- Use the capability name for capability links.
- Do not repeat the exact same anchor text for different destinations.
- Do not use sitewide reciprocal external product link blocks.

### 7.3 External links

- Product platform links use the approved canonical domains.
- Use `rel="noopener"` when opening a new tab.
- Do not add `nofollow` to genuine editorial links.
- Do not add `sponsored` unless a link is genuinely paid.

---

## 8. Authority standards

### 8.1 E-E-A-T model

| Signal | How Custom Logic demonstrates it |
| --- | --- |
| **Experience** | First-hand operation of four live products; case studies with real constraints; production lessons |
| **Expertise** | Technical depth in data ingestion, document processing, search, AI review and platform operations |
| **Authoritativeness** | Original research, citations, consistent legal identity, `sameAs` profiles, product portfolio |
| **Trust** | Date-stamped claims, sources, limitations, security posture, clear contact route, no overclaiming |

### 8.2 Page-level authority gate

Every page must pass all applicable checks before publication:

- [ ] One clear search intent and one primary query.
- [ ] Original value: first-hand evidence, data, example or decision guidance.
- [ ] At least one first-party evidence link for commercial pages.
- [ ] Claims are accurate, specific and approved.
- [ ] Time-bound metrics include a date.
- [ ] Sources are cited where the page makes external factual claims.
- [ ] Author or approved organizational byline is present on articles and research.
- [ ] Publication and updated dates are present on articles and research.
- [ ] Limitations or boundaries are stated where needed.
- [ ] Unique title, meta description, canonical URL and H1.
- [ ] Logical H2/H3 hierarchy.
- [ ] At least three purposeful internal links.
- [ ] At least one relevant product, service or case-study link.
- [ ] Structured data matches visible content.
- [ ] Breadcrumbs are present.
- [ ] No duplicated paragraphs from another page.
- [ ] No invented people, customers, logos, testimonials, ratings or metrics.
- [ ] Mobile, keyboard and reduced-motion behaviour verified.

### 8.3 Prohibited content

- Generic agency copy that could describe any software company.
- Keyword-stuffed headings.
- City-by-city service pages.
- AI-generated articles published without human review.
- Fake reviews, ratings, offers, awards or certifications.
- Unverified traction metrics.
- Duplicated product and case-study content.
- Empty category hubs or navigation links.
- Sitewide external product link blocks.

---

## 9. Sitemap and robots

1. Include only complete canonical pages.
2. Priorities: homepage 1.0; section hubs 0.8-0.9; product and capability pages 0.8; case studies 0.8; articles 0.6-0.7; legal 0.3.
3. Update `lastmod` only when content changes materially.
4. Keep the sitemap at 54 URLs after the four new capability pages are complete.
5. Keep `robots.txt` exclusions for tooling and development paths.
6. Submit updated sitemap and request reindexing after deployment.

---

## 10. Measurement model

| Metric | Source | Use |
| --- | --- | --- |
| Impressions and clicks for target queries | Google Search Console | Validate SEO intent and titles |
| Average position for primary queries | Search Console | Track ranking progress |
| Organic landings on new capability pages | Analytics | Validate demand |
| Product referral clicks | Existing analytics events | Measure product discovery |
| Contact intents by type | Existing analytics events | Measure commercial relevance |
| Case-study engagement | Analytics events | Validate proof content |
| Branded search volume | Search Console | Track authority growth |

Review at 30, 60 and 90 days. Revise pages that earn impressions but no clicks, and consolidate pages that cannibalise each other.
