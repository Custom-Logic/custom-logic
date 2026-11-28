# Modern Clean Redesign — Requirements

**Status:** Specification. **Depends on:** `README.md`, `../custom-logic-authority-platform/03-information-architecture.md`, `../custom-logic-authority-platform/06-seo-and-cross-domain.md`.

Requirements are testable. "MUST" is mandatory; "SHOULD" is expected unless a documented reason exists.

---

## Requirement 1 — Modern, clean identity

**User story:** As a visitor, I want Custom Logic to feel current, clear and well designed, so that I take the company seriously within seconds.

**Acceptance criteria**

1. The site uses a light-first canvas with the Gold, Dark Green, Green and Black palette, used with discipline and no off-palette accents.
2. Surfaces are flat or subtly elevated: 1px borders, 12px maximum card radius, soft shadows only on interaction.
3. There are no decorative blurred glows, neon halos, rotated cards, gradient blobs or busy background patterns.
4. Whitespace and alignment are consistent across sections; no one-off padding or arbitrary spacing.
5. Display type is confident but not oversized; the homepage `h1` must not exceed ~4.5rem on desktop.
6. The result does not resemble a generic AI-startup template.

## Requirement 2 — Clear technology-company positioning

**User story:** As a potential client, I want to understand immediately that Custom Logic is a technology company doing software development and AI.

**Acceptance criteria**

1. The homepage hero states that Custom Logic builds software and applies artificial intelligence to complex business problems.
2. The words "software development" and "artificial intelligence" (or "AI") appear in visible homepage copy, not only metadata.
3. The primary navigation exposes Solutions, Products, Case Studies, Insights and Company.
4. The company is presented as a South African technology company with owned products as proof.

## Requirement 3 — Homepage hierarchy

**User story:** As a visitor, I want a clear path from understanding to evidence to action.

**Acceptance criteria**

1. The homepage order is: hero → proof strip → software + AI capability section → products → featured case study → research/insights → final CTA.
2. The hero has one primary and one secondary action.
3. The software-development and AI capabilities are visually distinct and equally prominent.
4. Proof uses only verified facts; the Tenders-SA 2,000+ users milestone keeps its September 2026 context.
5. The final CTA routes to `/contact/` with the correct intent.

## Requirement 4 — Artificial intelligence prominence

**User story:** As a buyer exploring AI, I want a clear explanation of what Custom Logic does with AI.

**Acceptance criteria**

1. The homepage includes a dedicated AI section describing applied AI: document intelligence, grounded assistance, task agents and automation.
2. A dedicated `/services/artificial-intelligence/` page exists with problem, outcomes, approach, evidence and CTA.
3. AI work links to relevant products (`AI Tenders SA`), case studies and research where genuinely relevant.
4. AI claims are grounded: no autonomous-decision claims; human review is stated where relevant.
5. AI is not presented as a gimmick or as the whole company.

## Requirement 5 — Software development prominence

**User story:** As a buyer of custom software, I want a clear explanation of the software projects Custom Logic takes on.

**Acceptance criteria**

1. The homepage includes a dedicated software-development section: web applications, platforms, APIs, business systems and integrations.
2. A dedicated `/services/software-development/` page exists with buyer problem, typical outcomes, approach, evidence and CTA.
3. The page links to `/work/` case studies and `/engineering/`.
4. The content distinguishes custom software projects from the owned products.

## Requirement 6 — Design system and tokens

**User story:** As an implementer, I want one consistent system so the redesign is coherent and maintainable.

**Acceptance criteria**

1. `site.css` defines semantic tokens for colour, type, spacing, radius, borders and elevation.
2. Existing shared components are evolved rather than duplicated.
3. One button set, one card set, one section-heading pattern and one navigation system are reused across pages.
4. No second design system or CSS framework is introduced.

## Requirement 7 — Components and page templates

**User story:** As a visitor, I want consistent, predictable pages.

**Acceptance criteria**

1. The following templates are restyled: home, section hub, service, product, case study, article, research, company and contact.
2. The component inventory in `design.md` is implemented once and reused.
3. Hubs and detail pages share the same spacing, breadcrumbs, headings and CTA patterns.
4. Every page linked from navigation has complete content.

## Requirement 8 — Content and evidence integrity

**User story:** As the company, I want the redesign to strengthen trust, not weaken it.

**Acceptance criteria**

1. No client, testimonial, certification, partner, person or metric is invented.
2. Verified metrics keep their date context.
3. Product links remain on canonical domains.
4. Research and articles retain method, limitations and sources where applicable.
5. Copy is concise and specific; no generic filler or keyword stuffing.

## Requirement 9 — SEO and URL preservation

**User story:** As the company, I want the redesign to preserve discoverability.

**Acceptance criteria**

1. Existing canonical URLs are preserved; no route is renamed without a 301.
2. Unique titles, descriptions and canonicals remain on every page.
3. Structured data remains valid.
4. `sitemap.xml` and `robots.txt` remain correct.
5. The `_redirects` rule for the legacy insights URL remains functional.
6. Cross-domain linking rules remain contextual and non-manipulative.

## Requirement 10 — Accessibility

**User story:** As a visitor using assistive technology, I want the redesigned site to remain usable.

**Acceptance criteria**

1. New and modified interfaces meet WCAG 2.2 AA expectations.
2. Semantic landmarks and heading order are correct.
3. Full keyboard operation and visible focus states are present.
4. Text and UI contrast pass for all token pairings.
5. Motion respects `prefers-reduced-motion`.
6. Forms keep associated labels, help text and errors.

## Requirement 11 — Performance

**User story:** As a visitor, I want the site to load quickly.

**Acceptance criteria**

1. Core Web Vitals are preserved or improved (LCP ≤ 2.5s, CLS ≤ 0.1, INP ≤ 200ms on mobile field data where available).
2. CSS and JavaScript remain minimal; no framework is introduced.
3. Fonts use `font-display: swap` and system fallbacks.
4. Images are responsive and dimensioned; no layout shift.
5. The site still deploys as static assets on the `custom-logic` Worker.

## Requirement 12 — Responsive quality

**User story:** As a mobile visitor, I want the site to feel designed for my screen.

**Acceptance criteria**

1. Mobile-first layout with content-driven breakpoints.
2. Navigation collapses to an accessible disclosure.
3. The hero, capability panels, cards and CTA bands stack cleanly.
4. No horizontal overflow at 320–1440px.
5. Tap targets are comfortably sized.

## Requirement 13 — Implementation constraints

**User story:** As the company, I want the redesign delivered without destabilising the live site.

**Acceptance criteria**

1. Preserve the dependency-free static model and the existing deployment workflow (`wrangler deploy`).
2. Preserve unrelated content and working URLs.
3. Implement in reviewable phases.
4. Run link, metadata, accessibility and performance checks before deployment.
5. No secrets or private infrastructure details are published.

---

## Dependencies and approvals

- Real, approved product screenshots (optional but recommended for case studies).
- Approval of the updated positioning copy.
- Confirmation that service pages may be published (software development and AI at minimum).
- Confirmation that the existing verified metrics remain current.

## Definition of done

- [ ] Homepage and all section pages use the new clean design system.
- [ ] Software development and AI are explicit on the homepage and have dedicated service pages.
- [ ] No off-palette accents (teal, lime, blue, purple), glows or oversized display type remain.
- [ ] Accessibility and performance checks pass.
- [ ] URLs, metadata, sitemap and redirects are preserved.
- [ ] Deployed to the `custom-logic` Worker and verified on `customlogic.tech`.
- [ ] No fabricated claims, people, partners or imagery.
