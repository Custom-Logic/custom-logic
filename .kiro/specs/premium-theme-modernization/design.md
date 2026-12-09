# Premium Theme Modernization — Design Specification

**Status:** Specification. **Depends on:** `README.md`, `requirements.md`. **Informs:** `tasks.md`.

This is the visual, layout and CSS source of truth for the modernization. If it conflicts with earlier design documents, this document wins for visual and layout decisions. The accessibility, performance, SEO and evidence rules from the authority-platform suite still apply.

---

## 1. Design principles

1. **Craft over decoration.** The premium feel comes from alignment, rhythm, type, spacing and restraint, not effects.
2. **Editorial plus engineered.** The content side reads like a well-set publication; the product stages read like a well-built interface.
3. **Depth through contrast.** Light editorial canvas and dark product stages create hierarchy and a sense of scale.
4. **One system.** One type scale, one spacing scale, one radius scale, one component set, one stylesheet.
5. **Evidence as design.** Real products, real metrics and honest diagrams are the visual material.
6. **Quietly current.** It should feel modern in 2026 without chasing temporary effects.
7. **Accessible by construction.** Contrast, focus, semantics and reduced motion are part of the visual system, not a later patch.

## 2. Direction: Precision Premium

**Mood:** a high-end South African software product company. Calm, exact, confident, technical and human.

**The core move:** keep the warm ivory editorial canvas that already works, but introduce **cinematic ink stages** for the hero, featured product/case study and closing CTA. Use gold as a precision mark, green as the action colour and dark green/ink for depth. Replace uniform card walls with composed, asymmetric and bento layouts.

**Reference qualities (not visual copies):** the typographic care of Stripe, the interface precision of Linear, the restraint of Vercel and the product confidence of Apple. Do not copy any one brand; extract the principles.

**What makes it feel high-end here**

- A strong first screen with a real product index, not a generic feature card.
- Expensive-feeling type: optical sizing, balanced headlines, tabular figures, mono micro-labels.
- Precise hairline borders and restrained, layered shadows.
- A consistent 12-column grid and 8pt rhythm across all 59 pages.
- Small signature details used consistently: gold rules, index numerals, stage light, link underline motion.
- A deep footer that bookends the page.

## 3. Before → after

| Element | Current | Modernized |
| --- | --- | --- |
| Canvas | Uniform ivory content; dark only in CTA/product hero | Ivory editorial content plus cinematic ink stages |
| Hero | Text left, two stacked capability cards right | Asymmetric hero with a dark product-index stage |
| Composition | Mostly equal card grids | Bento grids, asymmetric splits, featured items |
| Palette | Green primary, gold small accent | Same family, more disciplined: gold as precision mark |
| Type | Inter + DM Mono, functional scale | Inter + DM Mono, optical sizing, balanced display, tabular stats |
| Surfaces | White cards, 1px border, 12px radius | Ivory/white/muted + ink stages, hairline borders, 14px radius |
| Elevation | Mostly flat; simple hover | Layered low-opacity shadows, gradient hairline on featured surfaces |
| Header | Sticky white bar | Sticky glass bar with compact scrolled state and refined active state |
| Footer | Light, four columns | Deep ink footer, oversized wordmark, refined columns |
| Detail heroes | Light or dark green | Cinematic ink stages for product/detail where it adds hierarchy |
| Motion | Basic hover | Purposeful 150–220ms micro-interactions and subtle reveal |
| CSS | Single file, section comments | Single file, native cascade layers and reusable patterns |
| Inline styles | 120 one-off attributes | Zero; replaced by components and a small utility layer |

## 4. Colour and surface system

### 4.1 Base tokens

| Token | Value | Role |
| --- | --- | --- |
| `--ivory` | `#F7F5EF` | Page background |
| `--ivory-2` | `#F1EDE3` | Muted section bands |
| `--surface` | `#FFFFFF` | Cards, panels, header |
| `--surface-2` | `#FBFAF6` | Subtle raised surface |
| `--surface-muted` | `#EFEBE1` | Muted surface |
| `--ink` | `#0A0A0A` | Headings, near-black |
| `--text` | `#1C2420` | Body text |
| `--muted` | `#5B665F` | Secondary text |
| `--line` | `#E4E0D5` | Default border |
| `--line-strong` | `#CFC9BB` | Emphasised border |
| `--hairline` | `rgba(12,20,16,.10)` | Subtle dividers |
| `--green` | `#1F7A5A` | Primary interactive green |
| `--green-strong` | `#0B3D2E` | Dark green, links, primary buttons |
| `--green-soft` | `#E7F1EB` | Tinted surfaces |
| `--gold` | `#C9A227` | Precision accent |
| `--gold-strong` | `#7A5D12` | Gold text on light, when required |
| `--gold-soft` | `#F6EED4` | Gold tint |
| `--focus` | `#0B3D2E` | Focus ring on light |
| `--focus-dark` | `#E7C95B` | Focus ring on dark |

### 4.2 Ink stage tokens

| Token | Value | Role |
| --- | --- | --- |
| `--ink-900` | `#060A08` | Deepest stage background |
| `--ink-800` | `#0A1F18` | Stage base (dark green-black) |
| `--ink-700` | `#102A21` | Raised stage surface |
| `--on-dark` | `#F4F1E8` | Primary text on dark |
| `--muted-dark` | `#B6BDB4` | Secondary text on dark |
| `--line-dark` | `rgba(255,255,255,.14)` | Borders on dark |
| `--gold-on-dark` | `#D9B84A` | Gold accent on dark |

### 4.3 Stage treatment

Dark stages use CSS only and must stay subtle:

- Base: `linear-gradient(180deg, var(--ink-900), var(--ink-800) 55%, var(--ink-900))`.
- Stage light: one broad green radial at the top-left and one small gold radial at the bottom-right, both low opacity (green ≤ 0.20, gold ≤ 0.10).
- Texture: a tiny inline SVG noise data URI at ≤ 0.04 opacity, `mix-blend-mode: overlay`.
- A 1px inner top highlight: `inset 0 1px 0 rgba(255,255,255,.08)`.
- Content sits above with `position: relative; z-index: 1`.

No neon glow, no animated gradient, no large blurred blob that reduces contrast.

### 4.4 Palette rules

- Primary button: `--green-strong` base with a subtle vertical green gradient; hover to `--green`.
- On dark: primary action may be `--gold` with ink text, or ivory with ink text; secondary is outlined on `--line-dark`.
- Links on light: `--green-strong`; on dark: `--gold-on-dark` or `--on-dark` with a gold underline.
- Gold is not used for body text or large fills. Gold text on light must use `--gold-strong`.
- Status is never colour-only: always pair a dot or tint with a text label.
- No off-palette accents (teal, lime, blue, purple, coral).

## 5. Typography

**Families:** Inter variable (`/assets/fonts/inter-latin.woff2`) and DM Mono 400/500. Existing `@font-face` rules stay. No new fonts.

**Inter settings**

- `font-optical-sizing: auto`.
- Display and lead use `text-wrap: balance`; long paragraphs use `text-wrap: pretty` where supported.
- Stats and aligned metadata use `font-variant-numeric: tabular-nums`.
- Weights: 400 body, 500 UI/labels, 600 card/section headings, 650–700 display. Avoid 800+.

### 5.1 Type tokens

| Token | Value | Role |
| --- | --- | --- |
| `--font-sans` | `Inter, system-ui, ...` | UI/body |
| `--font-mono` | `'DM Mono', ui-monospace, ...` | Labels, stats labels, code |
| `--text-display` | `clamp(2.6rem, 5.2vw, 4.75rem)` | Home/detail `h1` |
| `--text-h1-page` | `clamp(2.2rem, 4.4vw, 3.9rem)` | Hub/page `h1` |
| `--text-h1-article` | `clamp(2rem, 3.4vw, 3.15rem)` | Article `h1` |
| `--text-h2` | `clamp(1.85rem, 3vw, 2.9rem)` | Section headings |
| `--text-h3` | `clamp(1.15rem, 1.5vw, 1.375rem)` | Card headings |
| `--text-lead` | `clamp(1.0625rem, 1.35vw, 1.25rem)` | Lead paragraphs |
| `--text-body` | `1rem` | Body |
| `--text-sm` | `.875rem` | Small UI |
| `--text-xs` | `.78rem` | Meta |
| `--text-label` | `.72rem` | Mono labels/eyebrows |

### 5.2 Line height and tracking

| Role | Line height | Tracking |
| --- | --- | --- |
| Display | 1.02 | `-0.035em` |
| Section | 1.08 | `-0.03em` |
| Card | 1.3 | `-0.015em` |
| Lead | 1.6 | `0` |
| Body | 1.7 | `0` |
| Label/eyebrow | 1.4 | `0.1em`, uppercase |

### 5.3 Type rules

- One `h1` per page; heading levels follow semantics.
- Body measure: 60–75 characters; prose max width 68ch.
- Lead is muted, never pure black.
- Mono labels use uppercase with a gold rule or gold index where it communicates order.
- Use at most four weights on a page (400, 500, 600, and one display weight).

## 6. Spacing, grid, radius and elevation

### 6.1 Spacing tokens

`--space-1: 4px`, `--space-2: 8px`, `--space-3: 12px`, `--space-4: 16px`, `--space-5: 24px`, `--space-6: 32px`, `--space-7: 40px`, `--space-8: 48px`, `--space-9: 64px`, `--space-10: 80px`, `--space-11: 96px`, `--space-12: 128px`.

Section rhythm:

- `--section-y: clamp(64px, 9vw, 116px)` standard.
- `--section-y-lg: clamp(80px, 12vw, 152px)` hero and feature bands.
- No arbitrary one-off vertical spacing; use tokens or component rules.

### 6.2 Layout and grid

- Container: `--container: 1200px`; wide stage: `--container-wide: 1320px`.
- Gutter: `--gutter: clamp(20px, 4vw, 32px)`.
- 12-column grid with `--grid-gap: clamp(16px, 2vw, 24px)`.
- Card grids default to 3 columns; supporting grids to 2 or 4; bento uses explicit spans.
- Hero: 7/5 or 6/6 asymmetric split on desktop; single column under 900px.
- Full-bleed bands use the same inner container and gutters.

### 6.3 Radius

| Token | Value | Use |
| --- | --- | --- |
| `--radius-xs` | `6px` | Tiny marks |
| `--radius-sm` | `10px` | Inputs, buttons, tags |
| `--radius` | `14px` | Cards, panels |
| `--radius-lg` | `20px` | Feature media, hero frames |
| `--radius-xl` | `28px` | Large stage containers |
| `--radius-pill` | `999px` | Status chips only |

### 6.4 Elevation and borders

- Default: 1px `--line` border, no shadow.
- Card hover: `0 14px 34px -18px rgba(6,10,8,.28)` and `translateY(-2px)`.
- Floating/featured: `0 30px 70px -40px rgba(6,10,8,.35)`.
- On dark: borders use `--line-dark`; no heavy shadows.
- Featured surfaces MAY use a gradient hairline: a 1px transparent border with a gold-to-green gradient in `border-box` and the surface colour in `padding-box`.

## 7. Layout and page composition

### 7.1 Header and navigation

- Sticky, 72px tall, glassy `rgba(255,255,255,.86)` with `backdrop-filter: blur(16px) saturate(1.1)`.
- 1px `--line` bottom border; on scroll, reduce to 60px and add a soft shadow via `.is-scrolled` toggled in `site.js`.
- Brand: 32px ink tile with a gold mono `CL`, followed by "Custom Logic" in `--ink`, weight 650.
- Links: 0.875rem, weight 500, muted; hover to ink with a 1px animated underline; active page gets a 2px gold underline or gold dot.
- CTA: compact primary button ("Build with us").
- Mobile (≤ 880px): accessible disclosure panel; full-width sheet with 1px border, radius 14px, shadow, 12px padding; Escape closes and returns focus; outside click closes; resizing to desktop closes.

### 7.2 Footer

- Deep ink footer (`--ink-900`/`--ink-800`) with stage light at very low opacity.
- Top area: four columns. Column 1 is the brand: an oversized "Custom Logic" wordmark (`clamp(2rem, 4vw, 3.25rem)`) plus the one-sentence description and a gold rule.
- Columns: Company, Products, Explore; link text `--muted-dark`, hover `--on-dark` with gold underline.
- Bottom row: legal line on `--line-dark`, using `--muted-dark`; include the registration number.
- Focus rings use `--focus-dark`.
- The footer must not merge visually with the CTA band: keep a 1px `--line-dark` divider and different stage-light placement.

### 7.3 Homepage

Order:

1. **Hero** — 12-column asymmetric.
   - Left (7 cols): eyebrow with gold rule, display `h1`, lead, primary "Explore solutions" and secondary "Build with us", trust signal line.
   - Right (5 cols): **Platform index stage** — a dark framed panel titled "Live platforms" with a gold index numeral, four rows (Tenders-SA, AI Tenders SA, PSiRA Security, UniLedger) each with a status dot and short descriptor, and a footer metric "2,000+ Tenders-SA users · Sep 2026". This replaces the generic stacked capability cards with real product evidence.
2. **Proof strip** — four refined stat cells with hairline dividers and tabular figures. Keep the date context for Tenders-SA.
3. **Capability bento** — six capabilities: two large feature tiles (Software development, Artificial Intelligence) and four smaller tiles (Data platforms, Business automation, Enterprise software, Cloud engineering). Each tile has an index numeral, title, one-line description and arrow link.
4. **Products** — four product cards with status, name, one-line, and links. The first card may span two columns.
5. **Featured case study stage** — dark ink band with a large heading, a short evidence statement, a metric block and a CSS architecture/evidence frame. Link to the Tenders-SA case study.
6. **Insights teaser** — three article cards with category tag, title and link.
7. **Closing CTA** — ink band with a gold rule, heading, lead and one primary plus one secondary action.

### 7.4 Hub pages

- Light page hero: breadcrumb, eyebrow, page `h1`, lead, and an optional right-side index or stat panel.
- Optional featured card (wide) above the grid where it adds hierarchy.
- Consistent card grid and section headings.
- Closing dark CTA.
- No full dark hero on hubs unless a featured product justifies it.

### 7.5 Service pages

- Breadcrumb, eyebrow, `h1`, lead, two actions, and an "at a glance" side panel on desktop.
- Outcomes: 3–4 cards or a bento pair.
- "What we build": grouped stack lists in a light panel.
- Approach: four-step process with mono indices and a hairline connector.
- Evidence: link to a case study or product, plus a small metric block.
- Final CTA.

### 7.6 Product pages

- Keep the dark product stage hero but refine it: product chip, `h1`, lead, actions, and a dark "at a glance" panel.
- Light meta grid immediately after the hero.
- Problem/story sections with asymmetric splits.
- Capability panels and feature grids.
- Optional CSS interface frame labelled as illustrative if no real screenshot exists.
- Final CTA.

### 7.7 Case studies

- Light or dark hero with product context and a meta row.
- A dark evidence band for the outcome/metric and architecture frame.
- Narrative sections with consistent section headings.
- Real diagrams only; otherwise clearly labelled illustrations.
- Final CTA.

### 7.8 Insight and research articles

- Light reading-first layout, no dark hero.
- Breadcrumb, category tag, article `h1`, lead, metadata row.
- Prose on `--surface` with the refined type scale; `--muted` metadata; gold-ruled blockquotes.
- Author box, sources and related links retained.
- Research reports keep citation and print affordances; print styles remain functional.

### 7.9 Company pages

- Editorial hero, two-column story sections, fact rows, principle cards.
- Keep the partner and security pages honest and evidence-based.

### 7.10 Contact

- Page hero plus two-column layout.
- Form shell on `--surface` with hairline border, radius 14px and a soft shadow.
- Fields use the shared field component; focus ring; associated errors.
- Aside with email link, response expectations and privacy note.

### 7.11 404 and legal

- 404: large display statement, short explanation, two links (home, solutions), consistent chrome.
- Legal: readable prose, 68ch measure, refined headings, no decorative stage.

## 8. Component inventory and specifications

Every component is defined once in `site.css` and reused. Preserve existing production class names where possible to minimise HTML churn; add new classes only for genuinely new patterns.

| Component | Key classes | Specification |
| --- | --- | --- |
| Header | `.site-header`, `.nav`, `.brand`, `.brand-mark` | Sticky glass, 72/60px, hairline, 32px mark |
| Nav links | `.nav-links a` | 0.875rem/500, muted, hover underline, gold active |
| Mobile menu | `.menu-button`, `.nav-links[data-open]` | Accessible disclosure sheet |
| Footer | `footer`, `.footer-grid`, `.footer-brand`, `.footer-title`, `.footer-bottom` | Ink footer, oversized wordmark, four columns |
| Skip link | `.skip-link` | First focusable, visible on focus |
| Eyebrow | `.eyebrow` | Mono label with gold rule |
| Section heading | `.section-heading` | Eyebrow + `h2` + lead, max 720px |
| Button | `.button`, `.button.secondary`, `.button.ghost`, `.button.light` | 46px, 10px radius, gradient primary, clear focus |
| Link arrow | `.link-arrow` | Green/gold, animated underline, arrow translate |
| Card | `.card`, `.card-tag` | White, hairline, 14px, hover lift |
| Feature card | `.feature` | Top hairline, mono index |
| Capability tile | `.capability-card`, `.capability-list` | Bento-friendly, index, list |
| Product card | `.card` + `.status` + `.tag` | Status, name, outcome, links |
| Stat block | `.proof`, `.proof-item` | Hairline dividers, tabular figures |
| Meta grid | `.meta-grid` | 1px dividers, 2–4 columns |
| Panel | `.panel`, `.panel-dark` | Light/dark content surfaces |
| Process step | `.steps`, `.step`, `.step-num` | Mono index, hairline, connector |
| Frame | `.frame`, `.frame-bar`, `.frame-caption` | CSS interface frame, labelled |
| Diagram band | `.diagram`, `.diagram-node` | Clean nodes, 1px connectors |
| Tag/status | `.tag`, `.status` | Pill/tint plus text |
| Breadcrumb | `.breadcrumb` | Mono uppercase, gold separator |
| CTA band | `.cta`, `.stage-dark` | Ink stage, one primary action |
| Form | `.form-shell`, `.field`, `.field-grid` | 10px fields, focus ring, errors |
| Author/citation | `.author-box`, `.panel` | Light surface, hairline |
| Prose | `.prose` | 68ch, refined headings, tables/code |

### 8.1 Interaction states

- Hover: links get an animated underline from left; cards lift 2px with shadow; buttons lift 1px and brighten.
- Focus: 3px ring, 2px offset, `--focus` on light and `--focus-dark` on dark.
- Active/current: nav gets gold underline/dot; buttons darken slightly.
- Disabled: reduced opacity, no lift, not-allowed cursor.

## 9. Signature patterns

Use these repeatedly to create a recognizable premium language. Do not invent new decorative patterns per page.

1. **Gold rule eyebrow** — a short gold rule followed by a mono uppercase label.
2. **Index numerals** — two-digit mono numbers (`01`, `02`) on capability tiles, process steps and platform rows.
3. **Ink stage** — dark product/CTA band with stage light and noise texture.
4. **Platform index** — a dark framed list of live products with status dots and a metric.
5. **Bento capability grid** — two large and four small tiles, aligned to the grid.
6. **Gradient hairline** — a single gold-to-green 1px border on featured surfaces only.
7. **Interface frame** — a CSS-drawn frame with a top bar and caption; labelled "Illustrative interface" when not a real screenshot.
8. **Evidence panel** — a dark or light panel that pairs a metric with a short explanation and a link.
9. **Underline motion** — links animate a 1px underline on hover, instead of colour-only changes.
10. **Oversized footer wordmark** — a quiet brand close.

## 10. Imagery and visuals

- Real, approved product screenshots only when supplied and privacy-safe.
- Until then, use clearly labelled CSS interface frames and schematic diagrams; do not pretend they are real screenshots.
- No stock photography implying people, offices or clients that do not exist.
- No robot, brain, neural-network or generic AI imagery.
- Diagrams use 1px lines, mono labels and the palette; they must remain legible or scroll within a labelled container on mobile.
- Every meaningful image has descriptive alt text; decorative images use empty `alt` and `aria-hidden` where appropriate.

## 11. Motion

- Tokens: `--ease-out: cubic-bezier(.16,.84,.44,1)`; durations 140ms, 180ms, 240ms.
- Hover/focus: 180ms.
- Optional section reveal: opacity 0→1 and translateY 12px→0 over 240ms, triggered by `IntersectionObserver` adding `.is-visible`; disabled under reduced motion.
- Sticky header compaction: 180ms height/shadow transition; no layout shift in content because the header is sticky, not in flow-height transitions.
- No parallax, scroll-jacking, animated gradients, marquees or looping decoration.
- `@media (prefers-reduced-motion: reduce)` disables reveal, lift and underline animation.

## 12. Responsive behaviour

- Mobile-first, content-driven breakpoints: ~560px, ~760px, ~900px, ~1080px.
- Header: disclosure below 880px.
- Hero and split layouts: single column below 900px.
- Bento: 2 columns at tablet, 1 column on small mobile; large tiles become full width.
- Cards: 3 → 2 → 1 columns.
- Stats: 4 → 2 → 1.
- Meta grids: 4 → 2 → 1.
- Diagrams and frames: stack or scroll within a labelled container.
- No horizontal overflow at 320–1440px; long words wrap; images are responsive.

## 13. Accessibility

- WCAG 2.2 AA.
- Semantic landmarks: header, nav, main, footer; one `h1`; ordered headings.
- Keyboard: all controls operable; mobile menu closes on Escape and returns focus; outside click closes.
- Focus: visible `:focus-visible` on every interactive element on light and dark.
- Contrast: verify `--muted` on `--ivory`, `--gold-on-dark` on `--ink-800`, `--muted-dark` on dark, and gold text uses `--gold-strong` on light.
- Meaning not colour-only: status text plus dot; active nav plus underline.
- Reduced motion respected.
- Form labels, help text and errors associated; `aria-live` preserved.
- Decorative stage layers are `aria-hidden` and pointer-events none.

## 14. Performance

- Keep the static asset model and no framework.
- CSS-first interactions; total CSS remains a single file and should stay lean through tokens and reuse.
- Reuse existing WOFF2 fonts with `font-display: swap`; no new font files.
- Stage texture is a tiny inline SVG; no large image.
- No above-the-fold images required; any screenshots are responsive and dimensioned.
- Target LCP ≤ 2.5s, CLS ≤ 0.1, INP ≤ 200ms on mobile where field data exists.
- Avoid `backdrop-filter` on large surfaces; use it on the header only.

## 15. CSS architecture (single file)

### 15.1 Non-negotiable

- One production stylesheet: `site.css`.
- No new CSS files, no `@import`, no `<style>` blocks in production pages, no inline `style` attributes.
- `normal.css`, `blog_templates/styles.css` and other legacy stylesheets are not extended or linked.
- No preprocessor. Use native CSS.

### 15.2 Cascade layers

Declare the order once at the top of `site.css`:

```css
@layer reset, tokens, base, layout, components, patterns, pages, utilities, motion, print;
```

All production rules must live inside a layer; do not leave unlayered rules that would silently override the system. Then organize modules in that order with clear section banners:

| Layer | Contents |
| --- | --- |
| `reset` | Box sizing, margins, media defaults, reduced-motion base |
| `tokens` | `:root` colour, type, spacing, radius, elevation, motion, z-index |
| `base` | `html`, `body`, headings, links, images, focus, skip link |
| `layout` | Container, grid, section rhythm, split layouts, stacks |
| `components` | Header, nav, footer, buttons, cards, panels, tags, stats, forms, prose |
| `patterns` | Stages, platform index, bento, process, frames, diagrams, CTA bands |
| `pages` | Page-specific compositions only where the shared patterns are insufficient |
| `utilities` | Small documented helper layer |
| `motion` | Reveal, hover refinement, reduced-motion overrides |
| `print` | Print refinements |

If a browser support decision ever rules out cascade layers, keep the same module order with section comments; do not split the file.

### 15.3 Naming

- Preserve existing production class names: `.site-header`, `.nav`, `.brand`, `.brand-mark`, `.button`, `.button.secondary`, `.button.ghost`, `.button.light`, `.section`, `.section-muted`, `.section-dark`, `.card`, `.card-grid`, `.capability-card`, `.product-panel`, `.meta-grid`, `.stack-list`, `.prose`, `.form-shell`, `.field`, `.footer-grid`, `.promo-bar`, etc.
- Add modifiers with a single hyphen or existing dot style, not a new BEM system. Consistency matters more than ideology.
- Utilities use a `u-` prefix.
- State classes use `is-` (for example `.is-scrolled`, `.is-visible`) or existing data attributes (`[data-open="true"]`, `[aria-current="page"]`).

### 15.4 Utility layer (small and documented)

Only these helper families are allowed; add more only with a documented reason.

| Utility | Effect |
| --- | --- |
| `.u-mt-0` … `.u-mt-8` | Margin-top from 0 to 64px on the spacing scale |
| `.u-pt-0` | Remove section top padding |
| `.u-max-680`, `.u-max-760`, `.u-max-820` | Max-width helpers for intros |
| `.u-text` | Colour to `--text` |
| `.u-muted` | Colour to `--muted` |
| `.u-stack` | Vertical stack with `gap` |
| `.u-center` | Text alignment centre |
| `.u-hide-mobile` | Hide below 760px |
| `.u-sr-only` | Screen-reader-only text |

### 15.5 Inline style replacement map

Move these observed patterns into components or utilities. The counts are baseline occurrences.

| Inline pattern | Count | Replacement |
| --- | --- | --- |
| `max-width:760px;margin-top:16px;color:var(--text)` | 23 | `.hub-intro` component class |
| `margin:4px 0 0` | 17 | `.author-box p` rule |
| `margin-top:14px` | 16 | `.card .tag + h3` / `.card .status + h3` rule |
| `margin-top:16px` | 15 | `.u-mt-4` or component context |
| `margin-top:24px` | 14 | `.u-mt-5` or `.actions` spacing |
| `padding-top:0` | 11 | `.u-pt-0` / `.section--flush-top` |
| `margin-top:26px` | 5 | `.u-mt-5` or component context |
| `margin-top:18px` | 5 | `.u-mt-4` or component context |
| `margin:0` | 3 | Base/reset rule or component |
| `margin-top:32px` | 3 | `.u-mt-6` |
| `margin-top:22px` | 2 | `.u-mt-5` |
| `margin-top:12px` | 1 | `.u-mt-3` |
| `margin-top:10px` | 1 | `.u-mt-3` |
| `width:100%;height:auto;border:1px solid var(--line);border-radius:var(--radius);background:var(--surface)` | 1 | `.article-figure img` rule |
| `margin-top:20px` | 1 | `.u-mt-5` |
| `scroll-margin-top:80px` | 1 | `.anchor` or heading rule |
| `padding-left:22px;color:#33454f` | 1 | `.prose .note-list` rule |

No new inline styles may be added during or after implementation.

## 16. Content and evidence guardrails

- Keep all existing claims and their date context.
- Do not invent product UI, metrics or logos.
- Label illustrative interface frames clearly.
- Keep author, publication dates, sources and related links on articles and research.
- Keep product links on canonical external domains.
- Preserve SEO-bearing text; if a visual pattern hides text on mobile, ensure it remains accessible.

## 17. Remove these

- The uniform all-light card-wall look on every page.
- Off-palette accents (teal, lime, blue, purple, coral).
- Generic glows, gradient blobs, neon shadows, rotated cards, parallax.
- Oversized display type beyond the defined scale.
- One-off inline styles, arbitrary margins and local colour overrides.
- Any second stylesheet, `@import` or `<style>` block in production.
- Any new font dependency.
- Pill buttons (status chips may remain pills).

## 18. Acceptance for this document

- [ ] Tokens are implemented in `site.css` in the documented layers.
- [ ] The dark ink stage system is implemented with subtle, contrast-safe treatment.
- [ ] The platform index hero, bento capabilities, featured stage and ink footer exist.
- [ ] All listed components are implemented once and reused.
- [ ] All 59 pages share the modernized chrome and templates.
- [ ] Zero inline styles and zero production `<style>` blocks remain.
- [ ] No new CSS file, font, framework or `@import` exists.
- [ ] Accessibility, performance, responsive and SEO checks pass.
