# Modern Clean Redesign — Design Specification

**Status:** Specification. **Depends on:** `README.md`, `requirements.md`. **Informs:** `tasks.md`.

This document is the visual and component source of truth for the redesign. Where it conflicts with `../custom-logic-authority-platform/04-design-and-experience.md`, this document wins. Where it is silent, the accessibility, performance and content-integrity rules in `04` still apply.

---

## 1. Design principles

1. **Clean before clever.** Whitespace, alignment and hierarchy do the work; effects do not.
2. **Software and AI, equally clear.** The two capabilities the company most wants to sell are the two most prominent ideas on the page.
3. **Light, confident, technical.** A calm ivory/white canvas, strong black type, green primary actions, gold highlights and precise details.
4. **One system.** One type scale, one spacing scale, one radius scale, one button set, one card set.
5. **Evidence over decoration.** Real work, real outcomes and honest limitations; no fake screenshots or invented claims.
6. **Quietly modern.** The site should feel current in 2026 without chasing trends that will date quickly.

## 2. What "modern and clean" means here

The redesign must pass this checklist:

- [ ] Generous, consistent whitespace; nothing crowded.
- [ ] A clear visual hierarchy on every page (one `h1`, obvious sections).
- [ ] A disciplined palette: green for primary actions, dark green for depth, gold for small highlights, black for type.
- [ ] Few surface styles: page, card, dark band.
- [ ] Consistent 8px-based spacing and 12px card radius.
- [ ] Crisp 1px borders instead of heavy shadows.
- [ ] Restrained type sizes and weights.
- [ ] No glows, neon, gradient blobs, rotated cards or busy patterns.
- [ ] Content-first imagery and diagrams, not decorative abstraction.
- [ ] Fast, accessible and responsive.

## 3. Visual direction

**Mood:** a modern South African software and AI studio. Calm, precise, human, technically credible.

**Canvas:** light-first. The page background is a warm ivory; content sits on white surfaces. Black and dark green are reserved for the final CTA band and occasional anchor sections, not the whole site.

**Palette:** green is the primary action and navigation colour; dark green provides depth and links; gold is a restrained highlight for rules, small labels and selected states; black carries headings and dark bands. Do not introduce off-palette accents.

**Imagery:** real product screenshots when approved; otherwise clean diagrams and typographic panels. No stock photography implying staff, offices or clients that do not exist.

## 4. Before → after

| Element | Current | Redesigned |
| --- | --- | --- |
| Canvas | Dark-first hero and dark footer | Ivory/white page, black or dark-green CTA band, light footer |
| Palette | Lime + teal + blue | Gold + dark green + green + black |
| Display type | Up to 6.4rem, tight tracking | Up to ~4.25rem, moderate tracking |
| Hero visual | Glowing system map with offsets | Clean two-card software + AI capability panel |
| Cards | 20px radius, coloured top borders | 12px radius, 1px border, subtle hover lift |
| Buttons | Pill-shaped, glowing | 10px radius, solid primary, outlined secondary |
| Effects | Blurred glows, neon shadows | Flat surfaces, subtle shadows on hover |
| Background | Grid pattern and radial gradients | Plain off-white |
| Type family | Manrope + DM Mono | Inter + DM Mono |
| Tone | Editorial / dramatic | Modern / clean / technical |

## 5. Colour tokens

Use semantic tokens. Verify every pairing against WCAG 2.2 AA before shipping. Warm ivory, white and muted grey-green are supporting neutrals for canvas, surfaces and text; the brand palette is Gold, Dark Green, Green and Black.

| Token | Value | Role |
| --- | --- | --- |
| `--bg` | `#F7F5EF` | Warm ivory page background |
| `--surface` | `#FFFFFF` | Cards, panels, header |
| `--surface-muted` | `#F0EEE6` | Muted section background |
| `--ink` | `#0A0A0A` | Black headings and strong text |
| `--text` | `#1C2420` | Body text |
| `--muted` | `#5B665F` | Secondary text (verify ≥4.5:1 on `--bg`) |
| `--line` | `#E3E0D6` | Default borders |
| `--line-strong` | `#CFCABC` | Emphasised borders |
| `--green` | `#1F7A5A` | Primary interactive green |
| `--green-strong` | `#0B3D2E` | Dark green: links, hover, dark accents |
| `--green-soft` | `#E8F2EC` | Tinted backgrounds and tags |
| `--gold` | `#C9A227` | Gold accent: rules, highlights, selected states |
| `--gold-strong` | `#7A5D12` | Dark gold for text/icons on light |
| `--gold-soft` | `#F7EFD6` | Gold tint |
| `--dark` | `#0A0A0A` | Black CTA band |
| `--dark-2` | `#0F2A21` | Raised surface on dark (dark green) |
| `--on-dark` | `#F5F2E9` | Text on dark |
| `--muted-dark` | `#B8BDB5` | Secondary text on dark |
| `--line-dark` | `rgba(255,255,255,.14)` | Borders on dark |
| `--focus` | `#0B3D2E` | Focus ring (3px, 2px offset) |

Rules:

- Primary button: `--green-strong` background, ivory text; hover to `--green`.
- On dark bands, the primary action may invert to `--gold` with black text for contrast.
- Secondary button: `--surface` background, `--line-strong` border, `--ink` text.
- Links on light: `--green-strong`.
- Gold is a highlight, not a body-text colour. Use `--gold-strong` if gold text is required on light.
- No off-palette accents (teal, lime, blue, purple). Retire `--lime` and `--blue` from active components.

## 6. Typography

**Primary family:** Inter (weights 400, 500, 600, 700), with `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` fallback.
**Technical family:** DM Mono (400, 500) for small labels, step numbers, code and metadata.
**Retire:** Manrope in active styles (acceptable as a temporary fallback only if brand continuity is explicitly requested).

| Role | Size | Weight | Line height | Tracking |
| --- | --- | --- | --- | --- |
| Display / `h1` | `clamp(2.5rem, 4.5vw, 4.25rem)` | 650–700 | 1.05 | -0.03em |
| Section / `h2` | `clamp(1.9rem, 3vw, 3rem)` | 650 | 1.1 | -0.025em |
| Card / `h3` | `clamp(1.125rem, 1.5vw, 1.375rem)` | 600 | 1.25 | -0.015em |
| Lead | `clamp(1.0625rem, 1.4vw, 1.25rem)` | 400 | 1.6 | 0 |
| Body | `1rem` | 400 | 1.65 | 0 |
| Small | `0.875rem` | 400 | 1.55 | 0 |
| Label / eyebrow | `0.75rem` | 500 (mono) | 1.4 | 0.08em, uppercase |

Rules:

- `font-display: swap`; preconnect to the font host.
- Body measure: 60–75 characters for long-form.
- Headings use semantic levels; never choose a heading level for its size.
- Avoid more than three weights on a page.

## 7. Spacing, radius and elevation

**Spacing scale (px):** 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 128.

- Section padding: `clamp(64px, 9vw, 112px)` vertical.
- Container: max `1200px`; horizontal padding `20px` mobile, `24px` tablet, `32px` desktop.
- Grid: 12 columns; `24px` gutters; `16px` gaps for card grids.
- Keep vertical rhythm consistent; no arbitrary `style="margin-top"` values.

**Radius:**

- `--radius-sm: 8px` (inputs, tags)
- `--radius: 12px` (cards, panels)
- `--radius-lg: 16px` (feature media)
- Buttons: `10px` (not pills)

**Elevation:**

- Default: 1px border, no shadow.
- Hover: `0 8px 24px rgba(10,26,35,.08)` and `translateY(-2px)`.
- Dark band: no shadow.

## 8. Layout and page composition

### 8.1 Header

- Sticky, white, 72px tall, 1px `--line` bottom border.
- Brand left: small gold-on-dark-green mark + "Custom Logic" in `--ink`.
- Navigation: Products, Solutions, Case Studies, Insights, Company.
- Primary action: "Build with us" (green button).
- Mobile: accessible disclosure; no overflow; Escape closes.

### 8.2 Footer

- Light footer on `--surface` with a 1px top border.
- Four columns: brand/description, Company, Products, Explore.
- Legal line: Custom Logic SA Pty Ltd · 2024/853353/07 · © year.
- No dark footer; the dark CTA band above provides contrast.

### 8.3 Homepage

Order:

1. **Hero** — two columns.
   - Left: eyebrow "Software development & AI", `h1`, lead, primary CTA "Explore solutions" and secondary "Build with us", small trust line.
   - Right: **Capability panel** — two stacked cards, "Software development" and "Artificial intelligence", each with three short capability lines. Clean 1px borders, no glow, a thin connector line between them.
2. **Proof strip** — 4 verified facts on a white bordered grid. Tenders-SA milestone keeps its date context.
3. **Capabilities** — a 2 + 2 layout: two large feature cards for Software development and Artificial intelligence, then two supporting cards for Data intelligence and Industry platforms.
4. **Products** — three product cards (Tenders-SA, AI Tenders SA, PSiRA Security) with status and links.
5. **Featured case study** — Tenders-SA case study with a clean evidence panel and measurable outcome.
6. **Insights/research** — three cards; link to `/insights/` and `/resources/`.
7. **Final CTA** — black or dark-green band, ivory type, gold or green primary action.

### 8.4 Service page (software development and AI)

- Breadcrumb + eyebrow + `h1` + lead + two actions.
- Outcomes: 3–4 cards.
- "What we build/apply": grouped capability lists.
- Approach: 4-step horizontal process with mono step labels.
- Evidence: case study/product link.
- Guardrails (AI page): human review, grounding, data protection.
- Final CTA.

### 8.5 Product and case-study pages

- Keep the current content structure and URLs.
- Replace dark panels with light bordered panels and a black or dark-green CTA band.
- Use a clean meta grid and consistent section headings.
- Keep real screenshots when available; otherwise diagrams/typographic panels, clearly labelled.

### 8.6 Article and research pages

- Keep reading-first layout but reduce heading sizes.
- Use `--surface` for the article body, `--muted` for metadata.
- Keep author bio, citation and related blocks.
- No decorative dark hero; use a light page hero with a subtle gold rule.

### 8.7 Hubs

- Consistent page hero, section heading and card grid.
- No dark hero sections on hubs; use light heroes.
- One featured item per hub where useful.

## 9. Component inventory

| Component | Notes |
| --- | --- |
| Header + nav | Sticky, white, 1px border, mobile disclosure |
| Footer | Light, four columns, legal line |
| Skip link | First focusable element |
| Eyebrow / label | DM Mono, uppercase, dark green with an optional gold rule |
| Section header | Eyebrow + `h2` + lead, max 720px |
| Button | Primary, secondary, ghost; 10px radius; 44px min height |
| Text link with arrow | `--green-strong`, arrow suffix |
| Card (base) | White, 1px border, 12px radius, hover lift |
| Feature card | Larger padding, optional icon/label |
| Capability card | Two-column hero panel; title + 3 lines |
| Product card | Status, name, audience, problem, CTA |
| Case-study card | Product, outcome, evidence link |
| Article card | Category, title, date, CTA |
| Stat block | Large number, label, `asOf` context |
| Meta grid | 1px dividers, 2–4 columns |
| Process step | Mono number, title, short description |
| Diagram band | Clean lines, labelled steps, no glow |
| Screenshot frame | 1px border, caption, responsive |
| Tag / status | Soft tint or outlined, not colour-only |
| Breadcrumb | Mono, small, `--muted` |
| CTA band | Black or dark green, ivory type, one primary action |
| Form field | 8px radius, 1px border, associated error/help |
| Author / citation box | Light surface, 1px border |

No page-specific re-implementation of these components.

## 10. Software and AI visual treatment

**Software development panel:** a clean four-level stack shown as labelled rows or a simple diagram:

`Interface → Application → Data & APIs → Cloud & operations`

**AI panel:** a five-step workflow shown as a horizontal or vertical sequence:

`Input → Extraction → Grounding → Human review → Action`

Rules:

- Use mono labels and 1px connector lines.
- No robot imagery, neural-network clichés, glowing nodes or fake dashboards.
- State human review where relevant.
- Keep diagrams readable at mobile widths (stack vertically).

## 11. Motion

- 120–200ms, ease-out.
- Hover: 2px lift and a soft shadow on cards; colour shift on links.
- Optional subtle fade/translate on section entry, disabled under `prefers-reduced-motion`.
- No parallax, scroll-jacking, animated gradients or looping decoration.

## 12. Imagery and diagrams

- Real screenshots only when approved and privacy-safe.
- Diagrams only when they clarify the work; no sensitive topology.
- No stock photography implying nonexistent people, offices or clients.
- Every meaningful image has descriptive alt text; decorative images use empty `alt`.
- Responsive images with explicit dimensions.

## 13. Accessibility

- WCAG 2.2 AA.
- Semantic landmarks and heading order.
- Keyboard-operable navigation; Escape closes the mobile menu.
- Visible focus rings using `--focus`.
- Contrast checked for every token pairing.
- Meaning not conveyed by colour alone.
- Reduced-motion support.
- Form labels, help text and errors associated.
- Descriptive link text.

## 14. Performance

- LCP ≤ 2.5s, CLS ≤ 0.1, INP ≤ 200ms.
- Minimal JavaScript; CSS-first interactions.
- Font `display: swap` with fallbacks.
- No large decorative media.
- Optimise and lazy-load below-the-fold images.
- Keep the static Worker deployment model.

## 15. SEO preservation

- Preserve all existing canonical URLs.
- Keep unique titles, descriptions and canonicals.
- Keep structured data valid.
- Keep `sitemap.xml`, `robots.txt` and `_redirects` working.
- Do not change product domains or cross-domain linking rules.
- If a route must change, add a 301.

## 16. Remove these

- Dark-first full-page canvas.
- Off-palette accents (teal, lime, blue, purple).
- Oversized display type (6.4rem+).
- Blurred glows, neon shadows, rotated/offset cards.
- Pill buttons with glow.
- Decorative "system map" with transforms.
- Background grid/gradient patterns.
- Inline one-off spacing values.
- Manrope as the primary family.
- Competing card top-border colours; use one accent system.

## 17. Acceptance for this document

- [ ] Tokens implemented in `site.css` and used consistently.
- [ ] Ivory/white canvas with the Gold, Dark Green, Green and Black palette used consistently; no glows.
- [ ] Inter + DM Mono loaded with fallbacks.
- [ ] Homepage follows the specified order and includes software + AI panels.
- [ ] Service pages for software development and AI exist.
- [ ] Components implemented once and reused.
- [ ] Mobile, accessibility and performance checks pass.
- [ ] URLs, metadata, sitemap and redirects preserved.
