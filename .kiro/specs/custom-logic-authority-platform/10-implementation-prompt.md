# 10 — Repository-Aware Implementation Prompt

**Status:** Specification. **Use with:** `01`–`09`.

> **Visual direction update:** For visual implementation, use `../modern-clean-redesign/` (Gold / Dark Green / Green / Black palette, light-first clean layout). The token list below reflects the pre-redesign system and should be replaced by `../modern-clean-redesign/design.md` §5.

Use this prompt to hand the plan to an implementation agent. It is scoped per phase; do not attempt the whole programme in one change.

---

## Prompt

You are implementing the **Custom Logic Authority Platform** in the existing `custom-logic` repository.

### Repository facts you must respect

- **Deployment:** dependency-free static site on Cloudflare Pages; the repository root is published with `index.html` as the entry point.
- **Shared assets:** `site.css` and `site.js` at the root. Do not introduce a second design system or a new framework.
- **Routing:** each public route is a folder containing `index.html` (e.g. `products/index.html`, `work/tenders-sa/index.html`).
- **Existing live routes:** `/`, `/company/`, `/contact/`, `/products/`, `/work/`, `/work/tenders-sa/`, `/engineering/`, `/insights/`, `/insights/tenders-sa-engineering.html`, `/services/`, `/privacy/`, `/terms/`.
- **Existing specs:** `.kiro/specs/website-expansion/` establishes the current positioning and the verified Tenders-SA proof (live product; 2,000+ registered users as of September 2026). Preserve that evidence.
- **Known debt:** HTML is minified to single lines; root-level files such as `anime.html`, `pos.html`, `pos_quote.html`, `combined_templates.html`, `mobile-menu-tests.html`, `original_pos.html`, `son_of_anton.html` are dev artefacts; `admin/`, `transfer/`, `blog_content/`, `blog_templates/`, `docs/`, `prompts/` are not public marketing routes.

### Read before changing code

1. All repository-level project instructions.
2. This plan suite, in order: `01` → `03` → `02` → `05` → `06` → `04` → `09`.
3. The existing pages and `site.css` tokens: `--ink #071521`, `--ink2 #0c2435`, `--paper #f5f7f8`, `--white`, `--muted #6c7a86`, `--line #dce3e7`, `--aqua #47e6c5`, `--lime #b8ff3d`, `--blue #74bfff`, `--radius 20px`.

### Non-negotiable constraints

- Do **not** invent people, customers, testimonials, logos, certifications, partnerships or metrics. Every claim must be approved or already verified.
- Keep the 2,000-user milestone time-bound: "2,000+ registered users as of September 2026".
- Keep product links pointed at canonical domains: `https://www.tenders-sa.org/`, `https://aitenderssa.co.za/`, `https://psirasecurity.co.za/`.
- Do **not** manufacture backlinks or add sitewide reciprocal footer link blocks across the four domains. Use contextual, editorial links only.
- Do **not** make Custom Logic compete for Tenders-SA, AI Tenders SA or PSiRA transactional keywords (see `06` §10).
- Preserve working content and the verified proof; extend existing components rather than creating parallel ones.
- Do **not** expose credentials, private architecture, personal data or confidential screenshots.
- Do **not** add a CMS, animation framework or major dependency without a documented need.
- New interfaces must meet WCAG 2.2 AA and respect `prefers-reduced-motion`.
- Maintain unique titles, descriptions, canonical URLs and accurate structured data.
- Keep URLs ending in `/` for folder routes; migrate legacy `.html` canonical paths with 301s.

### Decisions already made (do not relitigate)

- `/services/` is the canonical Solutions hub (nav label "Solutions").
- `/work/` is the canonical Case Studies hub.
- Partners and careers live under `/company/partners/` and `/company/careers/` (no top-level duplicates).
- `/privacy/` is the single canonical privacy notice.
- `/engineering/`, `/company/technology/` and `/services/software-development/` are distinct pages with cross-links (`03` §4.6).
- `/insights/tenders-sa-engineering.html` migrates to `/insights/tenders-sa-engineering/` with a 301.

### Execution protocol

Work one phase at a time from `09-delivery-roadmap.md`. For each phase:

1. Produce a short implementation plan mapped to the phase's tasks.
2. Audit current routes/assets that the phase touches; list files to change.
3. Identify any claim, screenshot, biography or metric needing owner approval; pause those items only.
4. Implement the phase completely.
5. Update `sitemap.xml`, metadata and internal links affected.
6. Verify:
   - navigation and mobile menu work by keyboard;
   - all new routes have unique metadata and a canonical URL;
   - no empty nav/sitemap destinations;
   - links and redirects resolve;
   - structured data validates;
   - accessibility checks pass;
   - performance does not regress;
   - the site still deploys as a dependency-free static build.
7. Report what was completed, what was deferred for approval, and the gate status.

### Phase scope reminders

- **Phase 1:** homepage redesign, shared identity/footer, `/products/` + three product pages, `/company/` foundation, SEO foundations, cross-domain ownership references.
- **Phase 2:** three case studies, `/insights/` with six categories and ≥4 articles, author registry, `/services/` expansion, `/resources/` scaffold, URL migration.
- **Phase 3:** research reports, guides, product-engineering articles, LinkedIn/distribution, analytics + attribution.
- **Phase 4:** expand winning clusters, optional case studies/research downloads, company sub-pages when approved content exists, 90-day review.

### Definition of done

A phase is done only when it is complete, publishable, factually reviewed and passes the quality checks above. Do not merge partial phases. The programme is done when `02-requirements.md` and `09`'s gates are satisfied.
