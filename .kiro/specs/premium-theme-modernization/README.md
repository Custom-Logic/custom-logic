# Premium Theme Modernization — Specifications

**Project:** Modernize the `customlogic.tech` theme and layout so the site reads as a high-end software company, without changing the stack and without adding stylesheets.

**Status:** Specification. Not implemented.
**Owner:** Custom Logic SA Pty Ltd.
**Builds on:** `../modern-clean-redesign/` (implemented: light-first Gold / Dark Green / Green / Black system, Inter + DM Mono, flat 12px cards). This spec is the next visual maturation, not a reset.
**Retains:** The accessibility, performance, content-integrity and SEO rules in `../custom-logic-authority-platform/03-*`, `04-*` and `06-*`.

---

## 1. Why this modernization

The current site is clear, credible and already "clean modern". It is still visually flatter and more uniform than the reference set for a high-end software company: every page is the same ivory canvas, cards are the same weight, the hero is text plus two stacked cards, the navigation is a plain row, and 120 one-off inline styles break the rhythm.

The goal is craft, not novelty. The redesign should make the site feel **engineered, expensive and deliberate** while preserving the existing brand, content, routes, stack and evidence standards.

Two qualities must be true when this is done:

1. A visitor should read "serious software company that operates real products" within the first screen, not "template with cards".
2. A designer should see a consistent, token-driven system with no one-off spacing, no duplicated components and no second stylesheet.

## 2. What changes, what stays

**Changes**

- Visual system: surface duality, refined type, a stronger spacing/grid system, signature details.
- Layout: bento and asymmetric editorial composition, cinematic product stages, richer hubs and detail pages.
- Components: header, footer, buttons, cards, panels, stats, tags, forms, article furniture.
- CSS architecture: the single `site.css` is reorganized into cascade layers and modules; all inline styling moves into it.

**Stays**

- Stack: dependency-free static HTML, one `site.css`, one `site.js`, Cloudflare Worker deployment.
- Routes, canonical URLs, titles, descriptions, structured data, sitemap and redirects.
- Brand palette family (Gold, Dark Green, Green, Black) and typography families (Inter, DM Mono).
- Content, claims and evidence. No invented clients, screenshots, metrics or people.
- The design is CSS-first; JavaScript stays minimal and behavior-preserving.

## 3. Core decisions

| Decision | Choice |
| --- | --- |
| Direction | **Precision Premium**: editorial calm plus cinematic product stages |
| Canvas | Ivory-first content; near-black "ink" stages for hero, featured product and closing CTA |
| Palette | Gold, Dark Green, Green, Black, plus warm neutrals; gold used as a precision mark, not a fill |
| Type | Keep Inter variable + DM Mono; refine scale, optical sizing, tabular numerals, balanced wrapping |
| Layout | 12-column editorial grid, 8pt spacing, asymmetric splits, bento capability grid |
| Surfaces | Hairline borders, 14px default radius, layered low-opacity shadows, subtle dark-stage texture |
| Signature | Gold hairlines and index numerals, gradient hairline borders, product-stage framing, restrained stage light |
| Motion | 150–220ms ease-out micro-interactions; scroll reveal optional and CSS/IO-based; reduced-motion respected |
| Navigation | Sticky glass bar with a compact scrolled state; flat five-link nav plus primary CTA; accessible mobile disclosure |
| Footer | Deep ink footer with oversized wordmark, refined link columns and legal line |
| CSS | One production stylesheet (`site.css`) organized with native `@layer`; no new CSS files, no `@import`, no `<style>` blocks in production pages |
| Inline styles | Removed from production HTML and replaced with component classes or a small utility layer in `site.css` |
| Deployment | Unchanged: `wrangler deploy`, static assets on the `custom-logic` Worker |

## 4. Scope

**In scope**

- Visual and layout modernization of all **59 production pages** that load `/site.css`.
- Design tokens, typography, spacing, grid, surfaces, borders, elevation, texture and motion.
- Global header/navigation, mobile disclosure and footer.
- Homepage, section hubs, service pages, product pages, case studies, insight articles, research pages, company pages, contact, legal pages and 404.
- Component inventory implemented once and reused.
- Migration of inline styles into `site.css`.
- Accessibility, performance, responsive and SEO preservation.

**Out of scope**

- Changing the stack, deployment model, Worker code or API.
- New frameworks, CSS preprocessors, component libraries or build steps for CSS.
- Creating additional stylesheets or splitting CSS into multiple files.
- New brand name, logo redesign or product naming.
- Inventing clients, testimonials, certifications, people, metrics or product screenshots.
- The non-production artifacts excluded by `.assetsignore` (`normal.css`, `blog_templates/*`, `transfer/*`, `pos*`, `anime.html`, `combined_templates.html`, `son_of_anton.html`, `mobile-menu-tests.html`, `admin/*`, `docs/*`).

## 5. Hard constraints

These are non-negotiable for this modernization.

1. **No stack change.** Static HTML, `site.css`, `site.js`, Worker deployment.
2. **No new CSS files.** Do not create `premium.css`, `theme.css`, per-page stylesheets, or partials. Do not add `@import`.
3. **One production stylesheet.** `site.css` remains the single stylesheet linked by production pages. `normal.css` is excluded from deployment by `.assetsignore`; it is legacy and must not be linked or extended.
4. **No `<style>` blocks or inline `style` attributes in production pages.** All styling lives in `site.css`.
5. **No new fonts required.** Use the existing Inter variable and DM Mono assets in `/assets/fonts/`. Do not add a font dependency.
6. **No content or route changes.** Preserve copy meaning, URLs, metadata, structured data and evidence standards.
7. **No JS framework.** Any JavaScript change is small, additive and lives in the existing `site.js`.
8. **No fabricated visuals.** Do not present invented screenshots or dashboards as real product UI.

## 6. Current-state audit (baseline)

Collected from the repository before implementation:

| Finding | Detail |
| --- | --- |
| Production pages | 59 HTML pages link `/site.css` |
| Stylesheets | `site.css` is the only deployed stylesheet (313 lines at baseline) |
| Legacy CSS | `normal.css` and `blog_templates/styles.css` exist but are not production; `normal.css` is ignored by `.assetsignore` |
| Inline styles | 120 `style="..."` attributes across production pages |
| Inline `<style>` | Only in non-production artifacts; none in production pages |
| Shared components | Header, nav, footer, buttons, cards, sections, prose, forms already tokenized in `site.css` |
| Templating | No server-side includes; header/footer markup is duplicated per page and must be updated consistently |
| JavaScript | `site.js` is 205 lines: nav disclosure, analytics hooks, form validation and submission |
| Navigation | Flat five links plus one CTA; mobile disclosure already accessible |
| Dark surfaces | Used only for the final CTA and product hero; home is entirely light after the hero |
| Repeated inline patterns | `margin-top:14px`, `margin-top:16px`, `margin-top:24px`, `padding-top:0`, text color overrides on hubs |
| Accessibility | Focus styles, skip link, reduced-motion and form error wiring already exist; must be preserved |
| Performance | Local WOFF2 fonts, no framework, no large images on production pages; must be preserved |

Representative page structure observed: home (hero + proof + cards + dark CTA), hub (light page hero + card grid + dark CTA), service (page hero + cards + features + dark CTA), product (dark product hero + meta grid + feature grid + dark CTA), article (prose with breadcrumb, author box, related), contact (page hero + two-column form).

## 7. Production surface (page inventory)

All pages below are in scope.

| Group | Pages |
| --- | --- |
| Root | `index.html`, `404.html` |
| Company | `company/` hub, `about`, `approach`, `technology`, `security`, `partners` |
| Products | `products/` hub, `tenders-sa`, `ai-tenders-sa`, `psira-security`, `uniledger` |
| Services | `services/` hub, `software-development`, `artificial-intelligence`, `data-platforms`, `business-automation`, `enterprise-software`, `cloud-engineering` |
| Work | `work/` hub, `tenders-sa`, `ai-tenders-sa`, `psira-security`, `procurement-data-pipeline` |
| Insights | `insights/` hub; category hubs `artificial-intelligence`, `business-automation`, `data-intelligence`, `digital-innovation`, `procurement-technology`, `software-engineering`, `tenders-sa-engineering`; 14 articles under those categories |
| Resources | `resources/` hub, `guides`, `research/` hub, `research/citation`, four research reports |
| Other | `engineering/`, `hosting/`, `contact/`, `privacy/`, `terms/` |

## 8. Document map

| Document | Purpose |
| --- | --- |
| `README.md` | Scope, decisions, constraints, audit, inventory (this file) |
| `requirements.md` | Testable requirements and acceptance criteria |
| `design.md` | Visual system, layout, components and CSS architecture |
| `tasks.md` | Phased implementation, QA and definition of done |

## 9. How to use these specifications

1. Read `requirements.md` for what "done" means.
2. Treat `design.md` as the single visual and CSS source of truth.
3. Execute `tasks.md` in order, phase by phase, keeping each phase shippable.
4. Preserve the SEO and content rules from the authority-platform suite.
5. Do not introduce a second stylesheet, a framework or a new font to hit the design.

## 10. Sign-off needed before implementation

| Decision | Default recommendation |
| --- | --- |
| Dark product stages vs. fully light site | Adopt dark "ink" stages for hero/featured/CTA; keep content light |
| Footer tone | Deep ink footer to bookend the page |
| Gold usage | Precision marks only; no large gold fills or gold body text |
| Sticky nav scroll compaction | Approve a small additive `site.js` class toggle |
| Product visuals | Use clearly labelled CSS interface frames and diagrams until approved real screenshots exist |
| Utility class names | Approve the small utility layer (`u-*` / spacing) defined in `design.md` §15 |

If any recommendation is rejected, update `design.md` before implementation rather than adding one-off overrides.
