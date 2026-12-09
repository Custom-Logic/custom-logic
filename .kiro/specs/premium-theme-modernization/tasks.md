# Premium Theme Modernization — Implementation Plan

**Status:** Specification. **Depends on:** `requirements.md`, `design.md`.

Work in reviewable, independently shippable phases. Preserve routes, content evidence, the single stylesheet and the static Worker deployment. Every phase must keep the site usable.

**Hard rule for every phase:** do not create a CSS file. All styling goes into `site.css`. No `@import`, no `<style>` blocks in production pages, no inline `style` attributes.

---

## Phase 0 — Baseline and guardrails

- [ ] Capture the baseline: 59 production pages, `site.css` only, `site.js` only, no CSS build step.
- [ ] Record a visual baseline of the home, a hub, a service, a product, a case study, an article, contact and 404.
- [ ] Confirm the sign-off items in `README.md` §10 (dark stages, ink footer, gold usage, nav compaction, product visuals, utility names).
- [ ] Add a short implementation note to this task list confirming no new stylesheet will be created.
- [ ] Verify the deployment exclusions in `.assetsignore` so legacy CSS is not accidentally published.

**Output:** an approved scope and a baseline set of screenshots.

## Phase 1 — CSS foundations and architecture

**Files:** `site.css`

- [ ] Declare the cascade layer order: `reset, tokens, base, layout, components, patterns, pages, utilities, motion, print`.
- [ ] Reorganize `site.css` into those layers with clear section banners; preserve all existing class names.
- [ ] Install the full token set from `design.md`: colour, ink stage, type, spacing, grid, radius, border, elevation, motion, z-index.
- [ ] Rename or alias legacy tokens so existing components keep working during migration.
- [ ] Implement the type system: optical sizing, balanced wrapping, tabular numerals, display/page/article scales.
- [ ] Implement the 12-column layout primitives, container widths, gutters and section rhythm.
- [ ] Implement the surface set: ivory, white, muted, surface-2, ink stage and dark raised stage.
- [ ] Implement the stage treatment (gradient, stage light, noise, inner highlight) with contrast-safe layering.
- [ ] Implement the small utility layer from `design.md` §15.4.
- [ ] Verify cascade-layer support target; if a fallback is needed, keep the module order with section comments.
- [ ] Run a CSS parse/brace check and `node --check site.js`.

**Do not:** create a new stylesheet, add `@import`, add a preprocessor or add a font.

## Phase 2 — Global chrome

**Files:** `site.css`, `site.js`, all 59 production `index.html` and `404.html`

- [ ] Rebuild the header: sticky glass bar, 72px initial, refined brand mark and links, gold active state, compact CTA.
- [ ] Add the additive `.is-scrolled` toggle in `site.js` using a scroll listener or `IntersectionObserver`; no layout shift.
- [ ] Rebuild the mobile disclosure: accessible sheet, Escape close with focus return, outside click close, resize close.
- [ ] Rebuild the footer: deep ink stage, oversized wordmark, four refined columns, legal line and dark focus rings.
- [ ] Update the header and footer markup consistently across every production page.
- [ ] Preserve the skip link, `aria-current`, nav labels and CTA destination.
- [ ] Verify keyboard operation, focus visibility on light and dark, and reduced-motion behaviour.

## Phase 3 — Homepage

**Files:** `index.html`, `site.css`

- [ ] Hero: asymmetric 7/5 layout with eyebrow, display `h1`, lead, two actions and trust signal.
- [ ] Build the dark **platform index stage** with four live products, status dots, index numerals and the Tenders-SA metric with its September 2026 context.
- [ ] Proof strip: four refined stat cells with hairline dividers and tabular numerals.
- [ ] Capability **bento grid**: two large tiles (Software development, Artificial intelligence) and four smaller tiles (Data platforms, Business automation, Enterprise software, Cloud engineering).
- [ ] Products section: four product cards with status and links; allow one featured card to span.
- [ ] Featured case study stage: dark evidence band with metric, short evidence statement and a labelled architecture/evidence frame.
- [ ] Insights teaser with three article cards.
- [ ] Closing dark CTA with gold rule and two actions.
- [ ] Verify mobile stacking, 320–1440px, no horizontal overflow and reduced motion.

## Phase 4 — Hub templates

**Files:** `products/index.html`, `services/index.html`, `work/index.html`, `insights/index.html`, the six insight category hubs, `resources/index.html`, `resources/research/index.html`, `resources/guides/index.html`, `company/index.html`, `site.css`

- [ ] Apply the light page hero with breadcrumb, eyebrow, `h1`, lead and optional index/stat panel.
- [ ] Add a featured/lead card where it improves hierarchy.
- [ ] Apply the consistent card grid, section headings, tags, status components and links.
- [ ] Remove hub-specific inline intro styles by using the `.hub-intro` component.
- [ ] Close each hub with the dark CTA band.
- [ ] Verify heading order, breadcrumb `aria-current` and link integrity.

## Phase 5 — Service, product and case-study detail templates

**Files:** `services/*/index.html` (six services), `products/*/index.html` (four products), `work/*/index.html` (four case studies), `engineering/index.html`, `hosting/index.html`, `site.css`

- [ ] Service pages: hero with "at a glance" panel, outcomes, what we build, process steps, evidence and CTA.
- [ ] Product pages: refined dark product-stage hero, light meta grid, problem/story, capability panels, labelled interface frame and CTA.
- [ ] Case studies: hero with meta row, dark evidence band, narrative sections, architecture/diagram treatment and CTA.
- [ ] Engineering and hosting: apply the same hero, panel and CTA patterns; keep the partner disclosure intact.
- [ ] Replace inline `margin-top`/`padding-top` overrides with component rules or utilities.
- [ ] Keep all external product links, `rel` attributes and canonical domains unchanged.
- [ ] Verify the AI pages keep human-review language and evidence guardrails.

## Phase 6 — Editorial, company, contact, legal and 404

**Files:** `insights/**/index.html` (14 articles), `resources/research/**/index.html` (four reports + citation), `company/about`, `company/approach`, `company/technology`, `company/security`, `company/partners`, `contact/index.html`, `privacy/index.html`, `terms/index.html`, `404.html`, `site.css`

- [ ] Articles: light reading-first layout, refined `h1`, metadata, prose scale, gold-ruled blockquotes, author box, sources, related links.
- [ ] Research reports: keep citation, print and download/copy affordances; preserve print styles.
- [ ] Company pages: editorial hero, story splits, fact rows, principle cards and CTA.
- [ ] Contact: refined two-column layout and form shell; keep labels, help text, errors and submission behaviour.
- [ ] Legal pages: readable prose and consistent chrome; no decorative dark stage.
- [ ] 404: on-brand display statement with helpful links.
- [ ] Replace remaining inline styles with components or utilities.
- [ ] Verify print styles still produce a clean research report.

## Phase 7 — Inline style elimination and consolidation

**Files:** `site.css`, all production HTML

- [ ] Remove all 120 baseline inline `style` attributes using `design.md` §15.5.
- [ ] Remove any inline `<style>` blocks found in production pages (none at baseline).
- [ ] Confirm relational rules replace repeated patterns (for example `.card .tag + h3`, `.author-box p`, `.article-figure img`).
- [ ] Confirm no utility is used as a substitute for a component that should exist.
- [ ] Search production HTML for `style=`, `<style`, `@import` and extra stylesheet links; all must return zero.
- [ ] Search for new `.css` files; there must be none.

Verification commands:

```powershell
Get-ChildItem -Recurse -File -Include *.html | Where-Object { $_.FullName -notmatch 'node_modules' } | Select-String -Pattern 'style="'
Get-ChildItem -Recurse -File -Include *.html | Where-Object { $_.FullName -notmatch 'node_modules' } | Select-String -Pattern '<style'
Get-ChildItem -Recurse -File -Include *.css | Where-Object { $_.FullName -notmatch 'node_modules' }
```

## Phase 8 — Motion, polish and visual QA

**Files:** `site.css`, `site.js`

- [ ] Implement hover, focus, active and disabled states for all interactive components.
- [ ] Implement optional `.is-visible` reveal via `IntersectionObserver`; disable under reduced motion.
- [ ] Verify sticky header compaction and mobile menu transitions.
- [ ] Verify link underline motion, card lift, button states and focus rings on dark stages.
- [ ] Check stage light and noise for banding, contrast or performance problems.
- [ ] Review spacing rhythm on every template; remove any remaining arbitrary values.
- [ ] Review 320, 390, 768, 1024 and 1440px.
- [ ] Review the home, hub, service, product, case study, article, research, company, contact, legal and 404 visually.

## Phase 9 — QA, verification and deployment

- [ ] Run `npm run check` (typecheck and tests).
- [ ] Run `npm run build` (SEO heads and OG assets).
- [ ] Validate internal links; all resolve.
- [ ] Confirm unique titles, descriptions and canonicals on all pages.
- [ ] Validate sitemap XML, `robots.txt` and the `_redirects` 301.
- [ ] Validate structured data remains valid.
- [ ] Verify WCAG 2.2 AA basics: landmarks, headings, focus, keyboard, contrast, reduced motion, form errors.
- [ ] Verify Core Web Vitals on the home, a service and an article page.
- [ ] Confirm no CSS file was added, no `@import` and no production inline styles.
- [ ] Confirm legacy artifacts remain excluded and return 404 in production.
- [ ] Deploy only when explicitly requested: `npm run deploy`.
- [ ] Verify `https://customlogic.tech/` plus key routes and the legacy 301 after deployment.

## Dependencies and approvals

| Dependency | Needed by | Owner |
| --- | --- | --- |
| Sign-off on dark stages, ink footer and gold usage | Phase 1 | Owner |
| Approval for sticky header compaction JS | Phase 2 | Owner |
| Approved, privacy-safe product screenshots (optional) | Phase 3 / 5 | Products + Owner |
| Confirmation of current metrics and date context | Phase 3 | Owner |
| Approval of utility class names | Phase 1 | Implementer + Owner |

## Definition of done

- [ ] All 59 production pages use the Premium Theme system.
- [ ] Dark ink stages, bento capabilities, platform index hero and ink footer are live.
- [ ] Components are implemented once and reused; no page-specific re-implementation.
- [ ] `site.css` is the only stylesheet, organized with cascade layers and modules.
- [ ] Zero inline `style` attributes and zero production `<style>` blocks.
- [ ] No new CSS file, `@import`, font, framework or preprocessor.
- [ ] Accessibility, performance, responsive, link and metadata checks pass.
- [ ] Routes, structured data, sitemap and redirects are preserved.
- [ ] No fabricated claims, people, partners or imagery.
- [ ] Deployed only after explicit request and verified on `customlogic.tech`.
