# 02 - Requirements

**Status:** Specification. **Depends on:** `README.md`, `01-current-state-audit.md`. **Informs:** `03`, `04`, `05`.

Requirements use user stories with testable acceptance criteria. "MUST" is mandatory. "SHOULD" is expected unless a documented reason exists.

---

## Requirement 1 - Product-engineering positioning

**User story:** As a prospective client, partner or evaluator, I want to understand that Custom Logic is a software product engineering company, not a generic web agency, so that I can judge whether it can build and operate a serious system.

### Acceptance criteria

1. The homepage MUST state that Custom Logic is a South African software product engineering company.
2. The homepage MUST state that Custom Logic builds, owns and operates intelligent platforms, data systems and workflow automation products for complex industries.
3. The homepage MUST show the four owned products as evidence of product engineering, not merely as links.
4. The company hub and about page MUST reinforce the same positioning.
5. The services hub MUST describe product engineering as the organising capability, with software development, AI, data platforms, business automation, enterprise software and cloud engineering as distinct offers.
6. No page MUST present "website development", "web design" or "digital agency" as the primary description of Custom Logic.
7. The positioning MUST be consistent in the homepage title, H1, lead paragraph, proof strip and footer description.

---

## Requirement 2 - Equal and credible product representation

**User story:** As an evaluator, I want to see all four products represented with comparable information, so that I can understand the company's full product portfolio.

### Acceptance criteria

1. The homepage owned-products section MUST include Tenders-SA, AI Tenders SA, PSiRA Security and UniLedger.
2. Each product card MUST include: product name, status, audience or problem, what the product does, the Custom Logic relationship, a link to the corporate product page, and an external platform link where the platform is live.
3. Tenders-SA MAY retain the featured case-study treatment, but the other three products MUST NOT be presented as less credible by structure or omission.
4. The products hub MUST link to all four product pages.
5. The services hub owned-products sentence MUST include all four products.
6. Each product page MUST answer all six required questions: what it does, which problem it solves, who uses it, what makes it different, its relationship to Custom Logic, and where the platform is.
7. Each product page MUST link to the actual platform using the approved canonical domain.
8. Each product page MUST link to its engineering case study where one exists.
9. Product pages MUST NOT reproduce the full architecture or implementation detail of the case study.

---

## Requirement 3 - Capability architecture without duplication

**User story:** As a buyer researching a specific capability, I want a dedicated page for the problem I have, so that I can evaluate Custom Logic without reading a generic services list.

### Acceptance criteria

1. The site MUST retain `/services/software-development/` and `/services/artificial-intelligence/` as the canonical pages for those capabilities.
2. The site MUST NOT create duplicate root-level pages at `/software-development` or `/ai-development`.
3. The site MUST create these four new capability pages:
   - `/services/data-platforms/`
   - `/services/business-automation/`
   - `/services/enterprise-software/`
   - `/services/cloud-engineering/`
4. The site MUST NOT create `/services/automation/`, `/services/data-intelligence/` or `/services/digital-transformation/` as duplicate or thin pages.
5. Each capability page MUST include: buyer problem, intended client, outcomes, deliverables, engineering approach, first-hand evidence, boundaries or exclusions, related case studies, related products, related articles and a contact CTA.
6. Each capability page MUST have a distinct search intent and MUST NOT reuse the core body copy of another page.
7. The services hub MUST link to a capability page only when that page is complete.
8. Every capability page MUST be linked from at least one product page, one case study or one insight article in addition to the services hub.

---

## Requirement 4 - Insight taxonomy without duplicate hubs

**User story:** As a reader, I want the recommended themes to be discoverable without encountering several competing category pages for the same subject.

### Acceptance criteria

1. The site MUST NOT create `/insights/ai-and-automation/`, `/insights/product-engineering/` or `/insights/industry-software/` as new category hubs.
2. The AI-and-automation theme MUST map to `/insights/artificial-intelligence/` and `/insights/business-automation/`.
3. The product-engineering theme MUST map to `/insights/software-engineering/` and `/engineering/`.
4. The industry-software theme MUST map to `/insights/procurement-technology/`, `/insights/digital-innovation/` and `/insights/tenders-sa-engineering/`.
5. Existing category hubs SHOULD receive an original 150-250 word introduction explaining scope, audience and related capabilities.
6. Existing category hubs SHOULD include a curated series or related-reading block that makes the recommended themes discoverable.
7. Every new article MUST link to at least one capability page or product page and at least one related article.
8. No new article MAY duplicate an existing article's angle, examples or recommendations.

---

## Requirement 5 - Distinct page intent and no cannibalisation

**User story:** As the company, I want each page to target a distinct query and buyer intent, so that pages do not compete with one another in search.

### Acceptance criteria

1. Every public page MUST have one primary query target recorded in the metadata matrix.
2. No two pages MAY share the same primary query target.
3. The following boundaries MUST be enforced:
   - Software development = product engineering, SaaS and end-to-end delivery.
   - Enterprise software = multi-team, integration-heavy, governance and legacy systems.
   - Cloud engineering = deployment, observability, recovery and production operations.
   - Artificial intelligence = document intelligence, grounded assistance and agents.
   - Business automation = deterministic workflows, approvals, notifications and integrations.
   - Data platforms = ingestion, normalisation, search, reporting and intelligence products.
   - Engineering = first-party practice and proof, not a commercial service page.
4. Cross-links between adjacent pages MUST use descriptive anchor text that signals the difference.

---

## Requirement 6 - SEO metadata and technical integrity

**User story:** As the company, I want correct metadata and crawlability so that pages can rank without technical ambiguity.

### Acceptance criteria

1. Every public page MUST have a unique `<title>` of approximately 50-60 characters.
2. Every public page MUST have a unique meta description of approximately 140-160 characters.
3. Every public page MUST have exactly one canonical URL.
4. Every public page MUST have exactly one H1.
5. Canonical URLs MUST use HTTPS, the `customlogic.tech` host and trailing slashes.
6. New pages MUST be added to `sitemap.xml` only when complete.
7. Incomplete pages MUST NOT appear in navigation or sitemap.
8. The XML sitemap MUST contain only canonical, indexable public URLs.
9. `robots.txt` MUST continue to exclude tooling and development paths.
10. Redirects MUST be 301 and MUST point to an existing canonical page.
11. No page MUST be accessible at two canonical URLs.

---

## Requirement 7 - Structured data

**User story:** As a search engine, I want accurate structured data that matches visible page content, so that entities and relationships are understood.

### Acceptance criteria

1. The sitewide Organization schema MUST retain `@id`, legal name, URL, logo, image, description, identifier/registration, email, country-level address and `sameAs` profiles.
2. The homepage MUST retain WebSite schema linked to the Organization `@id`.
3. Each product page MUST use `SoftwareApplication` schema that matches visible product facts.
4. Each capability page MUST use `Service` schema with `provider` referencing the Organization `@id` and `areaServed` for South Africa.
5. Every non-home page with a visible hierarchy SHOULD include `BreadcrumbList` schema.
6. Insight articles and case studies MUST retain `Article` schema with author, publisher, datePublished and dateModified.
7. `FAQPage` schema MAY be used only when the visible page contains the same questions and answers.
8. The site MUST NOT publish ratings, reviews, prices, offers, awards or certifications that do not exist.
9. JSON-LD MUST validate and MUST match visible content.

---

## Requirement 8 - Authority and E-E-A-T

**User story:** As a reader or evaluator, I want evidence that the content comes from real operating experience, so that I can trust it.

### Acceptance criteria

1. Every commercial page MUST include at least one first-hand evidence element: a product reference, case-study link, research reference or engineering detail.
2. Every factual claim MUST be supportable by an approved source or an internal evidence reference.
3. Time-bound metrics MUST include their date context.
4. Articles and research MUST show author or approved organizational byline, publication date and updated date.
5. Research and technical claims SHOULD cite primary sources.
6. Pages MUST state limitations or boundaries where a reasonable reader could otherwise over-infer capability.
7. The site MUST NOT invent customers, testimonials, logos, partners, team members, ratings or metrics.
8. The site MUST NOT publish mass-generated, thin or duplicated content.
9. Every page MUST pass the authority gate in `03-architecture-seo-and-authority.md` before publication.

---

## Requirement 9 - Internal linking and discoverability

**User story:** As a visitor, I want to reach related evidence and services without dead ends.

### Acceptance criteria

1. The homepage MUST link to the products hub, all four product pages, the services hub, engineering, work and insights.
2. The services hub MUST link to all six capability pages.
3. Each product page MUST link to at least two related capability pages and its case study.
4. Each capability page MUST link to at least one product page, one case study or technical deep dive, and two related capability pages.
5. Each insight article MUST link to at least one capability or product page and one related article.
6. New pages MUST NOT be orphaned.
7. Footer product links MUST point to corporate product pages, not external product domains.
8. External platform links MUST appear contextually with descriptive anchor text and safe attributes.

---

## Requirement 10 - Accessibility, performance and maintainability

**User story:** As a visitor on any device, I want the site to remain fast, accessible and usable.

### Acceptance criteria

1. New and modified pages MUST meet WCAG 2.2 AA expectations for structure, contrast, keyboard use and focus.
2. Every meaningful image MUST have descriptive alternative text.
3. Motion MUST respect reduced-motion preferences.
4. Pages MUST preserve or improve Core Web Vitals.
5. No new framework, CMS or build dependency MAY be introduced without a documented need.
6. The existing static HTML, `site.css` and `site.js` model MUST be preserved.
7. New pages MUST reuse existing components and visual tokens.

---

## Requirement 11 - Measurement and review

**User story:** As the company, I want to know whether the positioning and content changes produce qualified discovery and enquiries.

### Acceptance criteria

1. A baseline SHOULD be captured in Google Search Console before implementation.
2. The following MUST be measured after launch: impressions, clicks and average position for target queries; product referral clicks; contact intents; organic landings on new capability pages.
3. No personal form data MAY be captured in analytics.
4. Results SHOULD be reviewed at 30, 60 and 90 days.
5. Pages that do not earn impressions or engagement SHOULD be revised, consolidated or removed.

---

## Constraints

- Preserve the dependency-free static Cloudflare deployment.
- Do not duplicate existing URLs or content.
- Do not create root-level capability duplicates.
- Do not create duplicate insight hubs.
- Do not invent evidence, people, customers or metrics.
- Keep the four product domains responsible for their own transactional content.
- Keep South Africa as market context, not a location-page template.

---

## Definition of done

- [ ] Homepage, company and services messaging consistently use software product engineering positioning.
- [ ] All four products have comparable homepage representation and complete six-part product pages.
- [ ] Four new capability pages are live with distinct intent and complete content.
- [ ] No duplicate capability or insight hub pages exist.
- [ ] Every public page has unique metadata, one canonical URL and one H1.
- [ ] Breadcrumbs and appropriate structured data are present.
- [ ] Every new page passes the authority gate.
- [ ] Sitemap, internal links and redirects validate.
- [ ] Search Console submissions and measurement are configured.
