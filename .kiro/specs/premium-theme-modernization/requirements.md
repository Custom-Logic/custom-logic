# Premium Theme Modernization — Requirements

**Status:** Specification. **Depends on:** `README.md`, `design.md`.
**Retains:** `../custom-logic-authority-platform/03-information-architecture.md`, `04-design-and-experience.md`, `06-seo-and-cross-domain.md`.

Requirements are testable. "MUST" is mandatory. "SHOULD" is expected unless a documented reason exists.

---

## Requirement 1 — High-end perception

**User story:** As a visitor, I want the site to feel like the work of a high-end software company, so that I trust the team with serious software.

**Acceptance criteria**

1. The homepage clearly departs from the current "uniform ivory cards" look: it uses at least two distinct surface treatments (light editorial content plus at least one dark product stage) and an asymmetric or bento composition.
2. The design reads as precise and deliberate: consistent grid, consistent spacing, consistent component shapes across pages.
3. No screen looks like a generic AI-startup template: no neon glows, no gradient blobs, no stock abstractions, no fake dashboards.
4. The result remains recognisably Custom Logic: the Gold / Dark Green / Green / Black brand family and Inter + DM Mono remain.

## Requirement 2 — Surface system and depth

**User story:** As a visitor, I want visual depth and rhythm rather than a flat wall of cards.

**Acceptance criteria**

1. The site uses a defined surface set: ivory page, white raised surface, muted surface, dark ink stage, dark raised stage.
2. Dark stages are used for the homepage hero or featured product stage and the closing CTA, and MAY be used for detail-page heroes.
3. Content sections use hairline borders and layered, low-opacity shadows; there are no heavy drop shadows.
4. Stage lighting and texture on dark surfaces are subtle and controlled; they do not reduce text contrast.
5. No page relies on a single surface style from top to bottom.

## Requirement 3 — Palette discipline

**User story:** As the company, I want a premium palette used with restraint.

**Acceptance criteria**

1. Green remains the primary interactive colour; dark green provides depth and links.
2. Gold is a precision accent: hairlines, index numerals, small labels, selected states and focus highlights. Gold is not used for body text or large fills.
3. Black/ink carries headings and dark stages.
4. No off-palette accents (teal, lime, blue, purple, coral) are introduced.
5. Every text/background pairing meets WCAG 2.2 AA.

## Requirement 4 — Typography craft

**User story:** As a reader, I want type that feels editorial and high-end, not uniform.

**Acceptance criteria**

1. The site continues to use Inter (variable) and DM Mono from `/assets/fonts/`; no new font is added.
2. Display headings use optical sizing, balanced wrapping (`text-wrap: balance`) and refined tracking.
3. The type scale uses semantic roles with `clamp()`; body measure is 60–75 characters for long-form.
4. Numerals in stats and metadata use tabular figures where alignment matters.
5. Labels/eyebrows use DM Mono, uppercase, with controlled tracking and no more than three weights on a page.
6. Heading levels remain semantic; size is never chosen by skipping levels.

## Requirement 5 — Layout and grid

**User story:** As a visitor, I want pages that feel composed, not stacked.

**Acceptance criteria**

1. A 12-column editorial grid and an 8pt spacing scale are defined as tokens and followed.
2. Section padding is consistent and token-driven; no arbitrary one-off vertical spacing remains.
3. Hubs, detail pages and articles share the same container, hero and section-heading logic.
4. The homepage includes a bento-style capability composition and an asymmetric hero or featured stage.
5. Full-bleed bands and dark stages align to the same container and gutters as light sections.
6. No horizontal overflow at 320–1440px.

## Requirement 6 — Global chrome

**User story:** As a visitor, I want navigation and footer that feel current and consistent on every page.

**Acceptance criteria**

1. The header is sticky, visually light, and uses a compact scrolled state.
2. Navigation keeps the five links and single primary CTA; the active page is visibly indicated.
3. Mobile navigation remains an accessible disclosure, with Escape to close, outside-click to close and focus returned on Escape.
4. The footer is redesigned once and reused: brand/wordmark, Company, Products, Explore, and the legal line.
5. Header and footer markup is updated consistently across all 59 production pages.
6. The skip link remains the first focusable element.

## Requirement 7 — Component system

**User story:** As an implementer, I want one set of components so pages stay coherent and maintainable.

**Acceptance criteria**

1. The following are defined once in `site.css` and reused: header, footer, buttons, cards, feature cards, capability cards, product cards, case-study cards, article cards, stat blocks, meta grids, process steps, diagrams/frames, tags/status, breadcrumbs, CTA bands, form fields, author/citation boxes.
2. No page re-implements a shared component with bespoke CSS.
3. Buttons have primary, secondary, ghost and on-dark variants with consistent sizing, radius and focus.
4. Cards and panels share border, radius, shadow and hover behaviour.
5. Status and tags are not colour-only; they include text.
6. Reusable decorative marks (gold rule, index numeral, hairline, frame) are tokenized or class-based.

## Requirement 8 — Page templates

**User story:** As a visitor, I want every page to feel intentionally designed.

**Acceptance criteria**

1. **Home:** a premium hero (light or ink), proof strip, bento capability section, products, featured case study stage, insights teaser and dark closing CTA.
2. **Hub pages** (products, services, work, insights, resources, company): light hero with index/breadcrumb, a featured or lead card where useful, consistent card grids and a dark CTA.
3. **Service pages:** hero, outcomes, what we build, approach/process, evidence and CTA, using the shared patterns.
4. **Product pages:** dark product stage hero, meta grid, problem/story, capability panel, evidence and CTA.
5. **Case studies:** narrative sections, evidence panels, process/architecture bands and CTA.
6. **Insight/research articles:** reading-first layout with refined type, light hero, metadata, author box, sources and related links.
7. **Company pages:** consistent editorial layout, fact rows and CTA.
8. **Contact:** refined two-column layout and form using shared field components.
9. **404:** on-brand, useful and consistent with the new system.
10. **Legal pages:** readable prose with the new typography and spacing.

## Requirement 9 — Single-file CSS architecture

**User story:** As the company, I want the design modular without adding stylesheets.

**Acceptance criteria**

1. `site.css` remains the only production stylesheet.
2. No new `.css` file is created, and no `@import` is added.
3. `normal.css`, `blog_templates/styles.css` and other legacy stylesheets are not linked or extended.
4. `site.css` is organized with native cascade layers in a documented order and clear module sections.
5. Tokens are grouped: colour, type, spacing, radius, border, elevation, motion, z-index.
6. Modules are ordered: reset, base, layout, components, patterns, pages, utilities, motion, print.
7. Media queries that refine a module live with that module or in a documented responsive section.
8. The file remains readable: one declaration style, consistent naming and no duplicated selectors.

## Requirement 10 — Inline style elimination

**User story:** As an implementer, I want all styling in the stylesheet so the system is maintainable.

**Acceptance criteria**

1. Zero `style="..."` attributes remain in production HTML.
2. Zero `<style>` blocks exist in production HTML.
3. Layout and spacing utilities replace repeated inline patterns such as `margin-top`, `padding-top` and text colour overrides.
4. Utilities are limited, documented and semantic enough to avoid a second design system.
5. Component-specific adjustments become component modifiers, not inline styles.
6. Non-production artifacts excluded from deployment are not part of this cleanup.

## Requirement 11 — Responsive quality

**User story:** As a mobile visitor, I want the premium design to hold up on my screen.

**Acceptance criteria**

1. Mobile-first layout with content-driven breakpoints.
2. Hero, bento grids, split panels, cards, stats, diagrams and CTA bands stack cleanly.
3. Tap targets are comfortably sized; the menu remains operable.
4. No horizontal overflow or clipped text at 320, 390, 768, 1024 and 1440px.
5. Complex diagrams or frames remain legible or scroll within a labelled container.
6. Motion and texture remain performance-safe on mobile.

## Requirement 12 — Accessibility

**User story:** As a visitor using assistive technology, I want the modernized site to remain fully usable.

**Acceptance criteria**

1. WCAG 2.2 AA for all modified interfaces.
2. Semantic landmarks, one `h1` per page and correct heading order.
3. Full keyboard operation with visible `:focus-visible` rings on light and dark surfaces.
4. Contrast passes for all token pairings, including gold-on-dark and muted-on-dark.
5. Meaning is not conveyed by colour alone.
6. `prefers-reduced-motion` disables non-essential motion.
7. Form labels, help text and errors remain programmatically associated.
8. Links are descriptive; breadcrumbs use the correct `aria-current`.

## Requirement 13 — Motion and interaction

**User story:** As a visitor, I want the site to feel alive but not distracting.

**Acceptance criteria**

1. Interactions are 150–220ms ease-out.
2. Hover states are intentional: 2px lift and soft shadow on cards, colour/underline motion on links, refined button states.
3. Any scroll reveal is subtle, CSS- or `IntersectionObserver`-based, and disabled under reduced motion.
4. No parallax, scroll-jacking, animated gradients or looping decoration.
5. The sticky header scrolled state does not cause layout shift.

## Requirement 14 — Performance

**User story:** As a visitor, I want the premium design to remain fast.

**Acceptance criteria**

1. Core Web Vitals preserved or improved: LCP ≤ 2.5s, CLS ≤ 0.1, INP ≤ 200ms on mobile where field data exists.
2. No framework, no runtime CSS-in-JS, no new font files.
3. CSS and JavaScript remain minimal; no large decorative media.
4. Texture, stage lighting and gradients are CSS-only and lightweight.
5. Images remain responsive and dimensioned; no layout shift.
6. The site still deploys as static assets on the `custom-logic` Worker.

## Requirement 15 — SEO and URL preservation

**User story:** As the company, I want the modernization to preserve discoverability.

**Acceptance criteria**

1. No route is renamed; if a change is unavoidable, a 301 is added.
2. Unique titles, descriptions and canonicals remain valid.
3. Structured data remains valid.
4. `sitemap.xml`, `robots.txt` and `_redirects` remain correct.
5. Product domains and cross-domain linking rules stay unchanged.
6. Content meaning is preserved; visual changes do not remove text that carries evidence or SEO value.

## Requirement 16 — Content and evidence integrity

**User story:** As the company, I want the premium look to strengthen trust.

**Acceptance criteria**

1. No client, testimonial, certification, partner, person or metric is invented.
2. Verified metrics keep their date context (for example, Tenders-SA "2,000+ users, September 2026").
3. No fake product screenshots or invented dashboards are presented as real UI. Interface frames and diagrams must be clearly labelled as illustrative where they are not real.
4. Product links remain on canonical domains.
5. Research and article furniture (author, dates, sources, related) is retained.
6. Copy remains concise and specific; no filler or keyword stuffing.

## Requirement 17 — Implementation constraints

**User story:** As the company, I want the modernization delivered without destabilising the live site.

**Acceptance criteria**

1. Preserve the dependency-free static model and `wrangler deploy` workflow.
2. Implement in reviewable, independently shippable phases.
3. Update duplicated chrome consistently across all production pages.
4. Run `npm run check` and `npm run build`; deploy only when explicitly requested.
5. No secrets or private infrastructure details are published.
6. No CSS file is added at any phase.

---

## Definition of done

- [ ] All 59 production pages use the new Premium Theme system.
- [ ] Homepage includes a premium hero, bento capabilities, a featured stage and dark closing CTA.
- [ ] Hubs, services, products, case studies, articles, research, company, contact, legal and 404 are restyled.
- [ ] `site.css` is the only stylesheet, organized with cascade layers and modules.
- [ ] Zero inline `style` attributes and zero `<style>` blocks in production HTML.
- [ ] No off-palette accents; gold is used only as precision accent.
- [ ] Accessibility, performance, responsive and link checks pass.
- [ ] URLs, metadata, structured data, sitemap and redirects are preserved.
- [ ] No new CSS file, font dependency or framework exists.
- [ ] No fabricated claims, people, partners or imagery.
