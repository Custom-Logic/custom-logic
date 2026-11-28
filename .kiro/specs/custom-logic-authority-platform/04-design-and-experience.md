# 04 — Design and Experience

**Status:** Specification. **Depends on:** `01`, `03`. **Informs:** `09`, `10`.

> **Visual direction superseded:** See `../modern-clean-redesign/design.md` for the current Gold / Dark Green / Green / Black visual system and the clean, light-first layout. This document's accessibility, performance and content-integrity rules still apply.

## 1. Direction

Custom Logic should look like an **established technology company that builds serious software** — premium, editorial, technical and distinctly South African. Not a generic AI-startup template, and visually distinct from Tenders-SA so the parent company and product do not blur together.

Recommended characteristics (from the strategic brief):

- Dark navy or near-black foundation.
- Teal as the primary accent.
- White and light-grey typography.
- Strong editorial layouts.
- Real product screenshots.
- Technical diagrams and architecture illustrations.
- Subtle animations.
- High-quality mobile experience.
- Clear navigation and content discovery.

## 2. Brand attributes (applied)

| Attribute | Design expression |
| --- | --- |
| Established | Confident spacing, restrained palette, consistent system |
| Technical | Diagrams, monospace accents for data, precise grids |
| Editorial | Large type, reading-first article layouts, generous measure |
| South African | Local case studies, local language, no generic global stock |
| Evidence-led | Screenshots and metrics as first-class visual elements |
| Restrained | Motion only when meaningful; no decorative noise |

## 3. Design tokens

The existing `site.css` already defines a token base. Evolve it toward the new direction rather than introducing a parallel system. Values below are the target; preserve existing custom properties where possible so shared components keep working.

### 3.1 Colour

| Token | Current | Proposed role |
| --- | --- | --- |
| `--ink` | `#071521` | Primary near-black/navy background |
| `--ink2` | `#0c2435` | Raised surface on dark |
| `--paper` | `#f5f7f8` | Light background |
| `--white` | `#ffffff` | Light text / light surface |
| `--muted` | `#6c7a86` | Secondary text |
| `--line` | `#dce3e7` | Borders on light |
| `--aqua` | `#47e6c5` | **Primary teal accent** (retain) |
| `--lime` | `#b8ff3d` | Deprecate as primary; optional sparing highlight only |
| `--blue` | `#74bfff` | Secondary data/diagram accent |
| `--radius` | `20px` | Corner radius |

Add semantic aliases rather than new raw colours:

- `--accent` → `var(--aqua)`
- `--accent-ink` → dark text colour that meets contrast on accent
- `--surface-dark`, `--surface-light`, `--text-on-dark`, `--text-on-light`
- `--border-dark`, `--border-light`

Rule: **teal is the single primary accent.** Do not use lime as a competing primary. Every text/background pairing must meet WCAG 2.2 AA; accent is not used for body text on light backgrounds without contrast validation.

### 3.2 Typography

- One display/heading family and one body family; optionally one monospace for data, code and metrics.
- Fluid type scale using `clamp()`; no layout shift from late font loading (use `font-display: swap` and system fallback).
- Reading measure for articles: ~60–75 characters.
- Heading hierarchy maps to semantic `h1`–`h3`; never skip levels for style.

### 3.3 Spacing and layout

- 8px-based spacing scale.
- Max content width for marketing pages and a narrower measure for article bodies.
- Editorial grids: asymmetric two-column feature layouts, full-bleed diagram bands.
- Consistent section rhythm; avoid one-off padding.

### 3.4 Motion

- Micro-interactions only: hover, focus, reveal on scroll (CSS-first).
- Duration ~150–250ms; ease-out.
- Respect `prefers-reduced-motion: reduce` — disable non-essential motion.
- No autoplay video backgrounds; no parallax that harms performance.

## 4. Component inventory

Shared, reusable, one design system:

| Component | Used on | Notes |
| --- | --- | --- |
| Site header + primary nav | All | Keyboard-operable; mobile disclosure |
| Mobile menu | All | Escape to close; focus management |
| Footer | All | Products, sections, legal, registration |
| Skip link | All | First focusable element |
| Eyebrow / kicker | Hubs, features | Small uppercase label |
| Section heading block | All | Eyebrow + heading + lead |
| Button (primary/secondary/ghost) | All | Visible focus; disabled state |
| Product card | Home, `/products/` | Name, audience, problem, status, CTA |
| Case-study card | Home, `/work/` | Product, outcome, screenshot thumb |
| Article card | `/insights/`, categories | Category, title, author, date |
| Stat / proof strip | Home, product, case study | Value, label, `asOf` context |
| Feature list | Product, service | Capability + outcome phrasing |
| Screenshot frame | Product, case study | Caption + alt text; responsive |
| Diagram / architecture band | Engineering, case study | Real systems only |
| Timeline | Product history, case study | Origin → milestones |
| Pull quote | Articles | Cited, not invented |
| Table of contents | Long articles | Anchor links, accessible |
| Callout | Articles | Definition, warning, note |
| Breadcrumb | Detail pages | With BreadcrumbList schema |
| Form field + error | Contact | Associated help/error text |
| Code/data snippet | Engineering, articles | Monospace, copyable if useful |

No component may be re-implemented per page; extend the shared system.

## 5. Page-level design intent

- **Home:** Hero → proof strip → capability spine (four pillars) → products preview → featured case study → research teaser → final CTA. Communicates position, proof, action within one scroll.
- **Product:** Problem-first editorial opening, then how it works, capabilities, real screenshots, use cases, history, platform CTA. Reads as a case study.
- **Case study:** Narrative with diagrams and results; scannable headings; measurable outcomes surfaced.
- **Article:** Reading-first; author, dates, sources; contextual product/service callouts; related reading.
- **Section hub:** Clear grouping, featured item, filter/browse affordance, CTA.

## 6. Imagery and evidence

- Use **real product screenshots**; blur or exclude personal/confidential data.
- Use **technical diagrams** only when they clarify a real system; never expose hostnames, secrets or sensitive topology.
- No stock photography implying nonexistent staff, offices, customers or scale.
- Every meaningful image has descriptive alternative text; decorative images use empty `alt`.
- Provide responsive `srcset`/`sizes`; lazy-load below the fold; reserve dimensions to prevent layout shift.

## 7. Accessibility (WCAG 2.2 AA)

- Semantic landmarks and headings.
- Full keyboard operation; visible focus states.
- Mobile menu and any disclosure: escape, focus trap where modal, return focus.
- Contrast checked for all token pairings, including accent-on-dark and accent-on-light.
- Meaning not conveyed by colour alone (add text/icon).
- Reduced-motion support.
- Form labels, help text and errors programmatically associated.
- Links descriptive out of context (no bare "click here").

## 8. Performance budgets

Target (mobile, field data where available):

- LCP ≤ 2.5s; CLS ≤ 0.1; INP ≤ 200ms.
- Minimal JavaScript; prefer CSS and static HTML.
- Optimised, responsive images (modern formats); explicit dimensions.
- No large decorative video.
- Cache static assets sensibly; do not cache stale HTML/redirects incorrectly.
- Preserve or improve current Core Web Vitals.

## 9. Responsive behaviour

- Mobile-first; breakpoints driven by content, not device names.
- Navigation collapses to an accessible disclosure.
- Editorial grids stack cleanly; diagrams remain legible or scroll within a labelled container.
- Tables (metrics, comparisons) remain usable on small screens.

## 10. Anti-patterns

- Generic AI-startup gradients and stock abstractions.
- Fake dashboards or invented product imagery.
- Lime/teal/blue all competing as primary accents.
- Excessive scroll-jacking or heavy animation.
- Copying Tenders-SA's UI so closely the two brands merge.
- Dark text on dark surfaces without contrast validation.

## 11. Acceptance for this document

- [ ] Token aliases added without breaking existing shared components.
- [ ] Teal established as the single primary accent.
- [ ] Component inventory implemented once and reused.
- [ ] WCAG 2.2 AA checks pass on new interfaces.
- [ ] Performance budgets met on representative pages.
- [ ] All product/case-study imagery is real, approved and privacy-safe.
