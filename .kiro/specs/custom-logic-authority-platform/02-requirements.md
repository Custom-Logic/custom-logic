# 02 — Requirements

**Status:** Specification. **Depends on:** `01-strategy.md`. **Informs:** `03`, `04`, `05`, `09`, `10`.

Requirements use user stories with acceptance criteria. Each requirement is testable. "MUST" is mandatory; "SHOULD" is expected unless a documented reason exists.

---

## Requirement 1 — Corporate positioning

**User story:** As a visitor, I want to understand what Custom Logic is and why it is credible, so that I can decide whether to engage.

**Acceptance criteria**

1. The homepage states that Custom Logic is a South African technology and digital innovation company.
2. The homepage presents four capabilities: software/product engineering, AI and automation, business intelligence and data systems, and industry-specific platforms.
3. The site positions Custom Logic as the authority behind its products, not as another product content site.
4. Company legal identity (Custom Logic SA Pty Ltd, registration 2024/853353/07) is visible in the footer and `/company/`.
5. No claim, metric, client, logo, certification, partnership or person is published without an evidence source.

## Requirement 2 — Product presentation

**User story:** As a buyer or evaluator, I want a substantial page for each product so that I can judge fit and credibility.

**Acceptance criteria**

1. Each of Tenders-SA, AI Tenders SA and PSiRA Security has a dedicated landing page linked from `/products/`.
2. Each product page covers: the problem, why it was built, who benefits, how the technology works, features, screenshots, use cases, development history, and a link to the live platform.
3. Product pages read as case studies, not advertisements.
4. Each product page states current status (e.g. live) and only verified traction.
5. Product links point to the canonical domains: `tenders-sa.org`, `aitenderssa.co.za`, `psirasecurity.co.za`.
6. No product is published to strengthen credibility unless it is sufficiently mature; a "coming soon" placeholder is permitted only for a clearly labelled, approved strategic product.

## Requirement 3 — Knowledge centre and research

**User story:** As a researcher or business reader, I want original, useful information so that I trust Custom Logic and return to it.

**Acceptance criteria**

1. `/insights/` exists with six categories: Artificial Intelligence, Software Engineering, Procurement Technology, Business Automation, Data Intelligence, Digital Innovation.
2. Every article has a named author, publication date, review/updated date, sources where applicable, and a canonical URL.
3. Articles contain original examples, practical recommendations and relevant contextual product references.
4. At least three original research pieces are planned and published during the programme (see `07-research-programme.md`).
5. No mass-generated, thin or duplicated content is published.
6. Corporate articles do not duplicate Tenders-SA consumer procurement guidance; they add a company/engineering/research perspective.

## Requirement 4 — Engineering case studies

**User story:** As a prospective client, I want proof that Custom Logic actually builds and operates software.

**Acceptance criteria**

1. `/work/` indexes case studies; each case study has its own route.
2. Each case study contains: original problem, engineering challenge, architecture/approach, technologies used, implementation, measurable results, lessons learned.
3. Case studies use real screenshots with descriptive alternative text and expose no confidential data, credentials or exploitable topology.
4. At least the three product engineering case studies are published during the programme.
5. Case studies link to relevant services and product pages.

## Requirement 5 — Transparency and credibility (Pillar E)

**User story:** As a partner, investor or journalist, I want verifiable company information.

**Acceptance criteria**

1. `/company/` provides history, mission/vision, operating principles, ownership and legal identity.
2. `/company/leadership/` publishes real biographies and photographs only with approval; otherwise the page is omitted and not linked.
3. `/company/technology/` describes stack and architecture at a level that is useful but not security-sensitive.
4. `/company/security/`, `/company/partners/` and `/company/careers/` publish only approved, accurate information (or are omitted until content exists).
5. Privacy notice exists at `/privacy/` and covers enquiry-data processing.

## Requirement 6 — Information architecture and navigation

**User story:** As a visitor, I want to reach the right content without dead ends.

**Acceptance criteria**

1. The site implements the route set defined in `03-information-architecture.md`.
2. Every route linked from navigation contains complete, production-ready content.
3. Primary navigation covers Company, Solutions, Products, Work/Case Studies, Insights, Resources where those hubs exist, plus the "Build with us" action.
4. The footer includes company description, navigation, product links, contact, privacy/terms, legal identity, registration number and current year.
5. Mobile navigation is keyboard-operable and accessible (Escape to close, focus management).
6. Legacy and inconsistent URLs are redirected to canonical routes per the migration table in `03`.

## Requirement 7 — Design and brand

**User story:** As a visitor, I want the site to feel like an established technology company that builds serious software.

**Acceptance criteria**

1. The visual system follows `04-design-and-experience.md` (near-black/navy foundation, teal primary accent, editorial layouts).
2. Real product screenshots, technical diagrams and architecture illustrations are used; no deceptive stock photography.
3. The design is not a generic AI-startup template and remains visually distinct from Tenders-SA.
4. Motion is subtle and disabled under reduced-motion preference.
5. Mobile experience is first-class.

## Requirement 8 — SEO integrity and cross-domain rules

**User story:** As the company, I want discoverability without risking penalties.

**Acceptance criteria**

1. Each public page has a unique title, description and canonical URL.
2. Each domain owns its defined subject area; corporate pages do not target product-owned transactional keywords.
3. Cross-domain links are contextual and editorial, following the rules in `06-seo-and-cross-domain.md`; no sitewide reciprocal footer blocks.
4. Structured data (Organization, WebSite, Product/SoftwareApplication, Article, BreadcrumbList where accurate) is valid.
5. Sitemaps include only intended, complete public pages; unfinished routes are excluded.
6. No paid or manufactured backlink scheme is introduced.

## Requirement 9 — Accessibility

**User story:** As a visitor using assistive technology, I want the site to be usable.

**Acceptance criteria**

1. New and modified interfaces meet WCAG 2.2 AA expectations.
2. Semantic headings, landmarks, full keyboard operation and visible focus are present.
3. Contrast is sufficient; meaning is not conveyed by colour alone.
4. Reduced-motion preferences are respected.
5. Form errors and help text are programmatically associated with fields.
6. All meaningful images have descriptive alternative text.

## Requirement 10 — Performance and security

**User story:** As a visitor on any connection, I want the site to load quickly and safely.

**Acceptance criteria**

1. Core Web Vitals are preserved or improved.
2. Images are responsive, optimised and lazy-loaded below the fold.
3. Client-side JavaScript is minimised; static, server-rendered content is preferred.
4. Contact input is validated and sanitised server-side before production capture.
5. Secrets and credentials remain server-side; no private infrastructure or customer data is published.
6. External links use safe attributes where appropriate.

## Requirement 11 — Content governance

**User story:** As the company, I want every published claim to be defensible.

**Acceptance criteria**

1. A named editor approves every article and case study before publication.
2. Factual claims carry a source or an internal evidence reference.
3. Time-bound metrics include their date context (e.g. "2,000+ registered users as of September 2026").
4. Corrections are logged and reflected in an updated date.
5. AI-assisted drafting is permitted, but all output is human-reviewed for accuracy and originality.

## Requirement 12 — Measurement

**User story:** As the company, I want to know whether the programme produces traffic, trust and commercial opportunity.

**Acceptance criteria**

1. Each domain is tracked separately in Google Search Console.
2. Analytics records the events in `08-measurement.md` without capturing personal form data.
3. A baseline is captured before launch and compared at 30/60/90 days.
4. Cross-domain attribution measures product discovery via Custom Logic.

---

## Constraints

- Preserve the dependency-free Cloudflare Pages static model unless a documented need justifies change.
- Do not introduce a second design system.
- Do not duplicate canonical content across routes.
- Do not invent people, metrics, logos or partnerships.
- Treat the 2,000-user milestone as time-bound content with its September 2026 context.
- Keep product links pointed at canonical product domains.

## Dependencies and approvals

- Product screenshots and current capability descriptions for AI Tenders SA and PSiRA Security.
- Founder/leadership names, photos and biographies (for `/company/leadership/`).
- Approved traction metrics beyond the existing verified milestone.
- A server-side form endpoint, spam protection and analytics provider configuration for production.
- External publication contacts for research distribution.

## Definition of done (programme level)

- [ ] All routes in `03` exist with complete content or are not linked.
- [ ] Three product pages and three product case studies are live.
- [ ] Insights section with six categories and the first article set is live.
- [ ] At least one original research publication is live.
- [ ] Unique metadata, canonical URLs and valid structured data on every public page.
- [ ] Sitemaps and robots behaviour are correct; legacy URLs redirected.
- [ ] WCAG 2.2 AA checks pass on new interfaces.
- [ ] Analytics and Search Console verified per domain.
- [ ] Owner has reviewed all factual claims.
