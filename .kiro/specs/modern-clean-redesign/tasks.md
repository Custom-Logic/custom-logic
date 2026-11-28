# Modern Clean Redesign — Implementation Plan

**Status:** Specification. **Depends on:** `requirements.md`, `design.md`.

Work in reviewable phases. Each phase should be independently deployable. Preserve URLs, content evidence and the static Worker deployment.

**Implementation status (2026-11-28):** Phase 1 foundations, Phase 2 homepage, and Phase 3 software-development and AI pages are implemented and deployed to `customlogic.tech` (Worker `custom-logic`). Phase 4 refinements are in progress (article heading scale, product-hero button treatment, balanced 2x2 grids, consistent footer positioning copy, company/about/services software-and-AI emphasis). Accessibility audit completed: heading order fixed across all pages, all token contrast pairs pass AA, form errors are associated, and screen-reader utilities are in place. Web Vitals audits were intentionally skipped. Approved product screenshots remain the only blocked asset dependency.

---

## Phase 0 — Audit and baseline

- [ ] Audit `site.css` tokens, components and inline styles; list what to keep, replace and delete.
- [ ] Audit the homepage and section pages for oversized type, competing accents, glows and inconsistent spacing.
- [ ] Capture current baseline: page list, Core Web Vitals (mobile), accessibility spot checks, link and metadata status.
- [ ] Confirm approved screenshots and any copy approvals needed for software development and AI.
- [ ] Confirm the service pages to publish in this slice (minimum: `/services/software-development/` and `/services/artificial-intelligence/`).

**Output:** a short baseline note and a confirmed page scope.

## Phase 1 — Foundations

- [ ] Replace colour tokens with the Gold / Dark Green / Green / Black palette in `design.md` §5; remove off-palette accents.
- [ ] Add semantic aliases (`--bg`, `--surface`, `--ink`, `--text`, `--muted`, `--green`, `--green-strong`, `--gold`, `--gold-strong`, `--gold-soft`, `--dark`, `--on-dark`, etc.).
- [ ] Switch typography to Inter + DM Mono with system fallbacks; remove Manrope from active styles.
- [ ] Implement the type scale, spacing scale, radius scale and elevation tokens.
- [ ] Rebuild the header: white sticky bar, 1px border, simplified nav, green primary action, accessible mobile disclosure.
- [ ] Rebuild the footer: light, four columns, legal line.
- [ ] Rebuild button, link, card, tag/status, section-header, meta-grid and CTA-band components.
- [ ] Remove glows, gradient blobs, rotated cards and decorative background patterns.
- [ ] Verify keyboard navigation, focus rings, contrast and reduced motion.

**Files:** `site.css`, `site.js`, shared header/footer markup across pages.

## Phase 2 — Homepage

- [ ] New hero: eyebrow "Software development & AI", concise `h1`, lead, two actions, trust line.
- [ ] Replace the system map with the clean software + AI capability panel (`design.md` §10).
- [ ] Restyle the proof strip on a white bordered surface; keep the Tenders-SA date context.
- [ ] Capability section: two large cards for Software development and Artificial intelligence, plus Data intelligence and Industry platforms.
- [ ] Products section: three cards with status and links.
- [ ] Featured Tenders-SA case study with a clean evidence panel.
- [ ] Insights/research section and final dark CTA band.
- [ ] Verify mobile stacking and no horizontal overflow at 320–1440px.

**Files:** `index.html`, `site.css`.

## Phase 3 — Software development and AI pages

- [ ] Create `/services/software-development/` using the service template: problem, outcomes, what we build, approach, evidence, CTA.
- [ ] Create `/services/artificial-intelligence/` using the service template: applied AI areas, human-review guardrails, evidence, CTA.
- [ ] Update `/services/` hub to feature Software development and Artificial intelligence first.
- [ ] Add contextual links to `/work/`, `/engineering/`, `/products/ai-tenders-sa/` and relevant research.
- [ ] Add metadata, canonical URLs and structured data.
- [ ] Add both routes to `sitemap.xml` and internal navigation where appropriate.

**Files:** `services/index.html`, `services/software-development/index.html`, `services/artificial-intelligence/index.html`, `sitemap.xml`.

## Phase 4 — Section pages

- [ ] Restyle `/products/` and the three product pages with light panels, clean meta grids and consistent CTAs.
- [ ] Restyle `/work/` and case studies with the new cards, evidence panels and process steps.
- [ ] Restyle `/insights/`, category hubs and articles with reduced heading sizes and light heroes.
- [ ] Restyle `/resources/`, research reports, guides and citation page.
- [ ] Restyle `/company/`, about, approach, technology, security and partners.
- [ ] Restyle `/contact/` and the legal pages.
- [ ] Replace remaining inline styles with shared utilities/classes.
- [ ] Keep all URLs, metadata and cross-domain links intact.

**Files:** all remaining public `index.html` pages, `site.css`, `site.js`.

## Phase 5 — QA and deployment

- [ ] Run the internal link check; all links resolve.
- [ ] Confirm unique titles, descriptions ≤160 chars and canonical URLs.
- [ ] Validate sitemap XML and the `_redirects` 301.
- [ ] Verify WCAG 2.2 AA basics: headings, focus, keyboard, contrast, reduced motion, form errors.
- [ ] Verify Core Web Vitals on the homepage and a service page.
- [ ] Run mobile checks at 320, 390, 768, 1024 and 1440px.
- [ ] Visual review of homepage, software development page, AI page, product, case study, article and contact.
- [ ] Run `node --check site.js` and a CSS brace/parse check.
- [ ] Deploy with `wrangler deploy` and verify `https://customlogic.tech/` plus key routes and the 301.
- [ ] Confirm excluded artefacts remain 404.

## Dependencies and approvals

| Dependency | Needed by | Owner |
| --- | --- | --- |
| Approval of positioning copy (software development + AI) | Phase 2 | Owner |
| Approval to publish service pages | Phase 3 | Owner |
| Real, privacy-safe screenshots (optional) | Phase 4 | Products + Owner |
| Confirmation of current metrics | Phase 2 | Owner |

## Definition of done

- [ ] The site uses the new light, clean design system consistently.
- [ ] Software development and AI are explicit on the homepage and have dedicated pages.
- [ ] No off-palette accents, glows, oversized type or decorative system map remain.
- [ ] Accessibility, performance, responsive and link checks pass.
- [ ] URLs, metadata, sitemap and redirects are preserved.
- [ ] Deployed to the `custom-logic` Worker and verified on `customlogic.tech`.
- [ ] No fabricated claims, people, partners or imagery.
