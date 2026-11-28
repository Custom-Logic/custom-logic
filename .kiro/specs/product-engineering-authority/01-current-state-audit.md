# 01 - Current State Audit

**Status:** Specification input. **Depends on:** `README.md`. **Informs:** `02`, `03`, `04`, `05`.

**Audit date:** 28 November 2026.

---

## 1. Method

The audit used:

- `sitemap.xml` as the canonical public-route list.
- A page inventory of 50 public `index.html` files: URL, title, meta description, H1, word count.
- A manual review of the homepage, product pages, services hub, capability pages, company pages, engineering page and insight hubs.
- Existing specifications in `.kiro/specs/custom-logic-authority-platform/` and `.kiro/specs/website-expansion/`.
- Existing structured data on product, case-study, company and service pages.

The audit deliberately excludes untracked development artefacts (`admin/`, `transfer/`, `docs/`, `blog_*`, `pos*.html`, `son_of_anton.html`, etc.).

---

## 2. Current public footprint

| Area | Current state | Count |
| --- | --- | --- |
| Public pages in sitemap | Live and indexable | 50 |
| Owned product pages | Tenders-SA, AI Tenders SA, PSiRA Security, UniLedger | 4 |
| Products hub | Lists all four products | 1 |
| Service hub | `/services/` with six capability cards | 1 |
| Dedicated capability pages | Software development, artificial intelligence | 2 |
| Case studies | Tenders-SA, AI Tenders SA, PSiRA Security, procurement data pipeline | 4 |
| Insight categories | AI, software engineering, procurement technology, business automation, data intelligence, digital innovation | 6 |
| Published insight articles | Original articles across the six categories | 11 |
| Research reports | Three original reports plus citation guide | 4 |
| Company pages | Hub, about, approach, technology, security, partners | 6 |
| Engineering page | Production engineering practice and evidence | 1 |
| Resources | Hub, guides, research | 3 |
| Legal | Privacy, terms | 2 |

The site is no longer a single landing page. The Priority 4 work is therefore an **authority and positioning refinement**, not a greenfield build.

---

## 3. Positioning audit

### 3.1 What the site currently says

- Homepage title: `Custom Logic | Software development and artificial intelligence`.
- Homepage H1: `We build software and apply AI to complex work.`
- Homepage lead: describes a South African technology company delivering software development projects and applied AI.
- Company hub: `The company behind the products.`
- Services hub: `Software development and AI for difficult workflows.`

### 3.2 Assessment

The current copy is credible and evidence-led, but it does not use the stronger commercial category:

> South African software product engineering company.

The phrase "software development and artificial intelligence" is accurate but broad. It can attract agency-style enquiries and does not fully distinguish Custom Logic from:

- a web-development agency;
- a generic AI consultancy;
- a tender-tools company;
- a single-product company.

The site's strongest differentiator is already visible in the product pages: **Custom Logic builds, owns and operates four live platforms.** That is product-engineering evidence. The homepage and company pages should lead with it.

### 3.3 Positioning gap

| Attribute | Current emphasis | Required emphasis |
| --- | --- | --- |
| Category | Software development and AI | Software product engineering |
| Proof | Tenders-SA featured most strongly | Four owned products with equal structural treatment |
| Commercial offer | Custom projects and AI | Product engineering, platforms, data systems, automation, enterprise delivery, cloud operations |
| Product relationship | Stated on individual product pages | Made explicit on the homepage, products hub and services hub |
| Differentiator | South African, product-led | Ownership plus live operation across four products |
| Anti-positioning | Not a generic implementation partner | Explicitly not a website builder or generic agency |

---

## 4. Owned-products audit

### 4.1 Important correction to the brief

The brief states that the other platforms are "not yet properly represented" in the homepage owned-products section.

**All four products are already present on the homepage** in the section `Products we own and operate.` The structural problem is not total absence. It is unequal representation:

- Tenders-SA also receives the proof strip, the featured case study, the largest traction metric and the most internal links.
- AI Tenders SA, PSiRA Security and UniLedger appear as product cards with a short description and a link to their corporate product page.
- The product cards do not consistently state audience, problem solved, differentiation, or the Custom Logic relationship.
- The services hub mentions only three products: `Tenders-SA, AI Tenders SA and PSiRA Security`. UniLedger is missing from that sentence.
- The homepage product cards do not expose the external platform links consistently; Tenders-SA has a separate featured external link.

### 4.2 Product page audit

| Product | Page exists | Audience stated | Problem stated | What it does | Differentiation explicit | Custom Logic relationship explicit | Platform link | Current depth |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tenders-SA | Yes | Yes | Yes | Yes | Implied through capability detail | Yes | Yes | 544 words |
| AI Tenders SA | Yes | Yes | Yes | Yes | Partly ("practical, not hype") | Yes, via relationship section | Yes | 464 words |
| PSiRA Security | Yes | Yes | Yes | Yes | Yes, via why-we-built-it | Yes, via product-at-a-glance and relationship | Yes | 423 words |
| UniLedger | Yes | Yes, split by business and accountant | Yes | Yes | Yes | Yes | Yes | 548 words |

The pages are good foundations. The gap is standardisation and depth, not replacement.

### 4.3 Required product-page standard

Every product page must explicitly answer six questions:

1. **What does the product do?**
2. **Which problem does it solve?**
3. **Who uses it?**
4. **What makes it different?**
5. **What is its relationship to Custom Logic?**
6. **Where is the actual platform?**

The product page is a commercial overview. The engineering case study remains the place for architecture, implementation and technical lessons. Do not copy case-study sections into the product page.

---

## 5. Capability audit

### 5.1 Existing capability coverage

| Capability | Hub card | Dedicated page | Current state | Assessment |
| --- | --- | --- | --- | --- |
| Software development | Yes | `/services/software-development/` | 463 words | Live, credible, but positioned as project delivery rather than product engineering |
| Artificial intelligence | Yes | `/services/artificial-intelligence/` | 456 words | Live and well-positioned; title already targets "AI development South Africa" |
| Internal operational systems | Yes | No | Card links to evidence | No dedicated page. Overlaps "enterprise software" and "business automation" |
| Data and intelligence platforms | Yes | No | Card links to case study | Missing dedicated commercial page |
| Automation and integration | Yes | No | Card links to case study | Missing dedicated commercial page |
| Cloud delivery and improvement | Yes | No | Card links to technology page | Missing dedicated commercial page |

### 5.2 True content gaps

Four capability pages are genuinely missing:

1. `/services/data-platforms/`
2. `/services/business-automation/`
3. `/services/enterprise-software/`
4. `/services/cloud-engineering/`

These are not duplicates of existing pages. They represent distinct commercial problems, buyer language and search intent.

### 5.3 Overlap risks to control

| Pair | Risk | Required boundary |
| --- | --- | --- |
| Software development vs enterprise software | Both could claim "custom software" | Software development = product engineering, SaaS, end-to-end delivery. Enterprise software = multi-team, integration-heavy, governance, identity, legacy systems. |
| Software development vs cloud engineering | Both could claim deployment | Software development = build the product. Cloud engineering = operate, observe, secure, recover and improve it. |
| Artificial intelligence vs business automation | Both could claim workflow automation | AI = document intelligence, grounded assistance, agents. Automation = deterministic workflows, integrations, approvals and notifications, with AI optional. |
| Data platforms vs data-intelligence insights | Service page vs editorial category | Service page = commercial capability. Insights category = articles and research. They cross-link but do not share body copy. |
| Engineering page vs capability pages | All discuss engineering | Engineering = first-party practice and proof. Capability pages = buyer outcomes and deliverables. |

---

## 6. Insights audit

### 6.1 Existing categories

- `/insights/artificial-intelligence/`
- `/insights/software-engineering/`
- `/insights/procurement-technology/`
- `/insights/business-automation/`
- `/insights/data-intelligence/`
- `/insights/digital-innovation/`
- `/insights/tenders-sa-engineering/`

### 6.2 Recommended themes vs existing routes

| Recommended theme | Existing coverage | Decision |
| --- | --- | --- |
| `/insights/ai-and-automation` | `/insights/artificial-intelligence/` and `/insights/business-automation/` | Do not create a new hub. Add cross-navigation and a shared editorial label if useful. |
| `/insights/product-engineering` | `/insights/software-engineering/` and `/engineering/` | Do not create a new hub. Strengthen the software-engineering hub intro and cross-link to Engineering. |
| `/insights/industry-software` | `/insights/procurement-technology/`, `/insights/digital-innovation/`, `/insights/tenders-sa-engineering/` | Do not create a new hub. Add a curated "industry software" series block inside existing hubs. |

Creating the three recommended URLs as new category pages would produce duplicate subject hubs, split internal links and create thin pages. The correct action is improved taxonomy and cross-linking inside the existing hubs.

### 6.3 Insight category depth

Current category hubs are short (145-207 words). They can support ranking better with:

- a 150-250 word original introduction that states the category's scope;
- a clear explanation of who the category is for;
- links to the related capability or product;
- curated article groupings;
- no duplicated article summaries beyond the card excerpt.

---

## 7. SEO and authority audit

### 7.1 Already in place

- Unique titles, meta descriptions and canonical URLs on all 50 public pages.
- Open Graph and Twitter card metadata added sitewide.
- Organization JSON-LD with `@id`, `sameAs`, country-level address and logo/image.
- WebSite schema on the homepage.
- `SoftwareApplication` schema on each product page.
- `Service` schema on the two live capability pages.
- `Article` schema on case studies.
- `ItemList` schema on the products hub.
- Sitemap with 50 canonical URLs.
- `robots.txt` excludes tooling and development paths.
- Consistent trailing-slash URLs.
- No duplicate product pages.

### 7.2 Gaps

| Gap | Impact | Required action |
| --- | --- | --- |
| Positioning does not use "software product engineering" consistently | Weaker differentiation and lower relevance for the desired category | Update homepage, company hub, about, services hub and product hub messaging |
| Homepage gives unequal product proof | Three products look secondary | Standardise product cards and add equal evidence links |
| Services hub omits UniLedger from the owned-products sentence | Inconsistent entity representation | Add UniLedger |
| Four capability pages missing | Lost commercial search coverage and internal-link destinations | Create the four specified pages |
| Capability pages are under 500 words | Limited depth for competitive commercial queries | Expand existing pages and brief new pages to a substantive standard |
| Most non-home pages lack `BreadcrumbList` | Weaker search result context | Add breadcrumbs sitewide |
| Product pages lack explicit differentiation sections | Buyers cannot quickly see why each product is different | Add the six-part product standard |
| Recommended insight URLs would duplicate existing hubs | Cannibalisation and thin content | Map themes to existing hubs instead |
| No formal authority gate | Inconsistent editorial quality | Apply the page-level authority checklist in `03` |

### 7.3 Structured data notes

- `SoftwareApplication` is the correct primary type for the product pages. Do not add fake ratings, reviews, prices or offers.
- `Service` is appropriate for capability pages. Link `provider` to `https://customlogic.tech/#organization`.
- `BreadcrumbList` should be added to every non-home page that has a visible breadcrumb or a logical hierarchy.
- `FAQPage` is permitted only when the questions and answers are visible on the page.
- Do not duplicate the full Organization object inside every page's nested schema. Reference the `@id`.

---

## 8. Authority audit

### 8.1 Existing strengths

- First-hand operating evidence: four products, live platforms, case studies.
- Original research with method, limitations and citation.
- A clear editorial standard and a no-invention rule.
- Transparent security and partner pages that state what is not claimed.
- Date-stamped Tenders-SA traction.
- Consistent legal identity.

### 8.2 Authority gaps

| Gap | Required action |
| --- | --- |
| Product-engineering category is not the leading message | Lead with it in titles, H1s and homepage copy |
| Product evidence is concentrated in Tenders-SA | Give all four products comparable proof blocks |
| Capability pages do not consistently show first-hand evidence | Add product/case-study evidence to each page |
| Insight hubs are thin | Add original category introductions and curated series blocks |
| Breadcrumbs and hierarchy signals are incomplete | Add visible breadcrumbs and BreadcrumbList schema |
| Differentiation is implicit on some product pages | Add explicit "What makes it different" sections |
| No page-level authority checklist | Apply the gate in `03` |

---

## 9. Audit conclusions

1. The site already has the raw material for authority: four live products, case studies, research and engineering depth.
2. The main problem is **message hierarchy**, not missing product pages.
3. Four capability pages are genuinely missing and should be created under `/services/`.
4. Three recommended insight hubs are duplicates and must not be created.
5. The homepage and services hub need product-engineering positioning and equal product representation.
6. Existing product pages should be standardised, not replaced.
7. Breadcrumbs, explicit differentiation and page-level authority gates are the highest-leverage SEO improvements.
