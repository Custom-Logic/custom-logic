# Custom Logic SEO report

Site: https://customlogic.tech
Completed: 1 December 2026
Scope: 55 indexable URLs, shared head and structured data, icons, OG assets, internal links, affiliate promotion and three Lighthouse templates.

This report covers Phases 2 to 9. The Phase 1 evidence is in `/seo-audit.md`, the keyword map and content plan are in `/seo-keyword-map.md`, and each phase has its own commit.

## 1. What changed

### Before and after

| Area | Before | After |
| --- | --- | --- |
| Lighthouse SEO (home / product / article) | 92 / 92 / 92 | 100 / 100 / 100 |
| Lighthouse accessibility | 100 / 100 / 100 | 100 / 100 / 100 |
| Lighthouse best practices | 96 / 96 / 100 | 100 / 100 / 100 |
| Lighthouse performance (local build) | 83 / 62 / 93 live | 92 to 100 / 95 / 99 local |
| FCP (home / product / article) | 2.8 s / 2.9 s / 2.3 s | 0.9 to 1.2 s / 0.9 s / 0.9 s |
| LCP (home / product / article) | 2.8 s / 2.9 s / 2.3 s | 1.5 to 2.0 s / 2.0 s / 1.8 s |
| TBT (home / product / article) | 320 ms / 1,350 ms / 0 ms | 10 to 350 ms / 230 ms / 110 ms |
| CLS (home / product / article) | 0 / 0.001 / 0.056 | 0 / 0 / 0 |
| Icon set and manifest | 0 of 8 returned 200 | 8 of 8 return 200 with correct content types |
| OG images | 1 sitewide image | 55 unique per-page images plus branded fallback |
| Article OG type and tags | `og:type=website`, no article tags | `og:type=article` with published, modified, author and section |
| Article schema | No image, Organization author, no publisher `@id` | Image, dates, author, publisher `@id`, main entity, section |
| Hub schema | No CollectionPage or ItemList | CollectionPage plus ItemList on every hub |
| Breadcrumbs | Missing current page on articles | HTML and JSON-LD match, current page included |
| Generic anchors | 15 exact banned anchors and 23 duplicate groups | 0 generic anchors, 0 duplicate text with different destinations |
| Reading time | 5 to 6 minutes on 332 to 443 word articles | 3 minutes on 489 to 633 word articles, calculated from the page |
| Titles outside 50 to 60 characters | 36 of 55 | 0, range 47 to 59 |
| Descriptions outside 120 to 155 characters | 13 of 55 | 0, range 123 to 149 |
| H1 with brand suffix | 2 | 0 |
| Thin articles (under 300 words) | 11 insights at 332 to 443 words | 11 insights at 489 to 633 words, plus longer hubs |
| Em dashes in copy | 19 | 0 |
| Sitewide hosting promo | 55 promo bars | 0, one labelled promotion on the home page |
| Hostinger link attributes | Already sponsored, verified on all | Confirmed `rel="sponsored noopener"` on every referral link |
| Sitemap | 55 URLs, two `lastmod` values, `changefreq` and `priority` noise | 55 URLs with `loc` and truthful `lastmod` of 2026-12-01 |
| 404 | Empty Cloudflare default | Branded, noindex, HTTP 404 |
| Fonts | Render-blocking Google Fonts `@import` | Self-hosted WOFF2, preloaded, `font-display: swap` |
| JavaScript | Blocking | Deferred |
| robots.txt | Deployed file invalid due to Cloudflare `Content-Signal` | Clean origin file with explicit crawler policy, production pending Cloudflare change |

Notes on measurement:

- The "before" Lighthouse values are live measurements from 1 December 2026.
- The "after" values are from the local production build served with the same routes and assets. This is the correct way to verify the code changes before deployment. Local performance is not directly comparable to live network conditions, but the direction is clear: product performance rose from 62 to 95 and article CLS fell from 0.056 to 0.
- SEO, accessibility and best practices are template-level and reliable at 100.
- Final live verification of Core Web Vitals must be done after deployment.

## 2. Phase summary

### Phase 2: Technical

- Removed the Google Fonts `@import`. Inter and DM Mono are now self-hosted in `/assets/fonts/`, preloaded and declared with `font-display: swap`. This removed a render-blocking third-party request and the article layout shift.
- Added `defer` to `site.js` on every page.
- Rebuilt `robots.txt` with an explicit policy: search and AI answer crawlers allowed, model-training crawlers disallowed, private source directories excluded, sitemap declared.
- Rebuilt `sitemap.xml`: 55 canonical URLs, each with a truthful `lastmod` and no ignored `changefreq` or `priority`.
- Deleted the leftover `siteamp.xml` with the wrong domain.
- Added a branded `404.html` and `not_found_handling = "404-page"` in `wrangler.toml`.
- Fixed article breadcrumbs to include the current page.
- Set `<html lang="en-ZA">` across the site.

### Phase 3: Metadata

- Unique title and meta description on every page, primary keyword first and brand last where length allows.
- Home, hub and product H1s now carry the topic in plain words. Article H1s are the headline only, with no brand suffix.
- Added `og:locale` of `en_ZA`, `og:type=article` for insights, case studies and research, and `article:published_time`, `article:modified_time`, `article:author` and `article:section`.
- Every canonical is self-referencing and absolute. The contact query variants still canonicalise to `/contact/`.
- Added `theme-color` of `#0B3D2E`.

### Phase 4: Structured data

- Sitewide Organization with a stable `#organization` `@id`, legal name, URL, square 512x512 logo, registration number from the footer, public email and confirmed LinkedIn and GitHub profiles.
- Sitewide WebSite with `#website` `@id` and publisher reference.
- AboutPage, ContactPage and WebPage nodes where relevant.
- Service with provider `@id`, `serviceType` and `areaServed` South Africa.
- SoftwareApplication per product with provider `@id`, image and `sameAs` to the live platform. No aggregate rating because none is visible.
- Article for insights and case studies with headline, description, page OG image, dates, author, publisher `@id`, main entity and section.
- Report for research with the same completeness.
- CollectionPage plus ItemList on products, services, company, work, insights, every category hub, resources, guides and research.
- BreadcrumbList on every page, including the home page, with the HTML breadcrumb matching the JSON-LD.
- Organization `sameAs` no longer includes product sites, because they are not the same entity.

Validation:

- Schema.org validator: all 55 pages returned 0 errors. The only warning was `inLanguage` on Service, which has been removed.
- Local structural validator: 0 problems across 55 pages.
- The Schema.org validator rate-limited a later re-run, so the final external re-validation should be repeated after deployment with the Rich Results Test.

### Phase 5: Icons and OG images

Created from the Custom Logic mark:

- `/favicon.ico` containing 32x32 and 48x48 PNG entries.
- `/favicon.svg`.
- `/favicon-96x96.png` at 96x96.
- `/apple-touch-icon.png` at 180x180.
- `/icon-192.png` at 192x192.
- `/icon-512.png` at 512x512.
- `/icon-maskable-512.png` with a safe zone.
- `/site.webmanifest` with name, short name, icons, theme colour, background colour, display, scope and `en-ZA`.
- `/assets/og/custom-logic-logo.png`, square 512x512, used by Organization schema.
- `/assets/og/pages/*.png`, 55 unique 1200x630 OG images generated from page metadata. All are under 300 KB. The largest is about 53 KB.
- `/assets/og/custom-logic.png` is retained as the branded fallback.

Build-time generation:

- `npm run assets` regenerates icons, the manifest and all OG images from `scripts/seo-data.mjs` using a single headless Chrome session over the DevTools protocol.
- `npm run seo` regenerates every head, JSON-LD block, H1 and breadcrumb from the same manifest.
- `npm run build` runs both. New pages added to the manifest get metadata and an OG image automatically.
- `_headers` sets the correct content types for the icon set and manifest, and long cache for fonts and OG images.

### Phase 6: Keywords and content

- Added `/seo-keyword-map.md` with one primary intent per page, supporting terms, confidence and source, cluster and long-tail candidates, a cannibalisation check and a prioritised content plan for approval.
- Expanded all 11 insight articles from 332 to 443 words to 489 to 633 words with grounded operational sections: adoption paths, review queues, data quality checks, evidence chains and pipeline operations. No metrics, clients or awards were invented.
- Rewrote reading times from 5 or 6 minutes to the accurate 3 minutes based on word count.
- Added visible published and updated dates to articles, case studies and research. The updated date is 1 December 2026, the date of this work.
- Replaced generic source paragraphs with verified primary sources: POPIA, National Treasury, OCPO, OCDS, PPPFA, PSiRA Act, Companies Act, SARS, Cloudflare documentation and OECD AI Principles. Every external source link was opened and returned HTTP 200.
- Added an editorial standards section to `/company/about/` describing how the writing is produced, reviewed and corrected.
- Added substantive introductions and a second paragraph to the hub pages.
- Removed all em dashes from indexable copy.

Author limitation:

- There is still no named human author. Articles and reports are attributed to Custom Logic Editorial and Custom Logic Research & Intelligence, and the JSON-LD author is an Organization. A fake Person with invented credentials was not created. This is the main remaining E-E-A-T gap and is listed under owner input.

### Phase 7: Internal linking and anchors

- Rewrote 188 anchors. Examples: "Product overview" became "Tenders-SA product overview", "Visit platform" became "Visit Tenders-SA", "Read" became "Read AI in South African government procurement", "Explore" became "Software development capability" or "Artificial intelligence insights".
- Final checks: 0 generic anchors, 0 cases of the same anchor text pointing to different destinations on the same page, 0 orphan pages and maximum depth of 3 clicks.
- Articles link back to their hub through the breadcrumb and to 2 to 4 relevant pages through the related section.
- Hubs link to their articles and to the relevant capability or product pages.
- The three `tenders-sa.org/blog` links that returned 403 were removed from `/insights/tenders-sa-engineering/` and replaced with verified internal pages. The PSiRA website had an invalid TLS chain from this environment, so the security article links to the PSiRA Act on gov.za instead.

### Phase 8: Affiliate and promotions

- Removed the 55 sitewide Hostinger promo bars.
- Removed the footer hosting link from the two pages that had it.
- Kept one clearly labelled "Partner offer" section on the home page, with the referral disclosure directly beside the call to action.
- Kept the hosting page CTAs, with the disclosure next to the primary button and in the FAQ.
- Confirmed every Hostinger referral link uses `rel="sponsored noopener"` and `target="_blank"`.
- Decision on `/hosting/`: **keep indexable**. It is not thin affiliate content. It has 527+ words, a three-step claim process, a five-question FAQ with visible answers, a disclosure, and terms the buyer should check. It is the only affiliate page and it is clearly separated from the core service clusters.

### Phase 9: Verification

- 55 sitemap URLs, all mapped to local files.
- 125 asset and page URLs checked on the local production server: 125 of 125 returned 200. This includes every icon, the manifest, all 55 OG images, all fonts, robots and sitemap.
- Content types confirmed: `image/x-icon`, `image/svg+xml`, `image/png`, `application/manifest+json`, `font/woff2`, `application/xml`, `text/plain`.
- 404 returns HTTP 404 with the branded page and `noindex,follow`.
- 55 unique titles, descriptions and H1s. No duplicate title or description.
- 55 unique OG images.
- Titles 47 to 59 characters, descriptions 123 to 149 characters.
- 0 generic anchors, 0 duplicate anchor text with different destinations.
- 0 em dashes, 0 promo bars.
- Sitemap has one `lastmod` value, 2026-12-01, for 55 changed URLs.
- JSON-LD parses on every page and the local structural validator reports 0 problems.
- Lighthouse local: SEO 100, accessibility 100, best practices 100 on home, product and article. Performance 92 to 100 on home, 95 on product, 99 on article. CLS 0 on all three.

## 3. Files changed

Scripts and build tooling:

- `scripts/seo-data.mjs`: the page manifest, labels, titles, descriptions, H1s, dates, authors and hub items.
- `scripts/seo-build.mjs`: head, OG/Twitter, icons, JSON-LD, H1 and breadcrumb generator.
- `scripts/generate-assets.mjs`: icon set, manifest, logo and per-page OG image generator.
- `scripts/phase2-technical.mjs`, `scripts/phase6-content.mjs`, `scripts/phase7-anchors.mjs`, `scripts/phase8-promotions.mjs`, `scripts/phase9-hub-depth.mjs`: the phase transformations.
- `package.json`: `assets`, `seo` and `build` scripts.

Configuration:

- `wrangler.toml`: `not_found_handling = "404-page"` under `[assets]`. This file also carries the pre-existing `observability.enabled = false` setting that was already in the working tree.
- `.assetsignore`: excludes scripts, package files and the SEO reports from the public upload.
- `_headers`: content types and cache policy for icons, manifest, fonts and OG images.
- `robots.txt`: explicit crawler policy.
- `sitemap.xml`: cleaned and updated.

All 55 page files were updated. The shared changes are head metadata, JSON-LD, icons, OG images, fonts, deferred JS, breadcrumbs, anchors and promotion removal. Article and hub bodies were expanded. `404.html` was added.

Assets:

- `favicon.ico`, `favicon.svg`, `favicon-96x96.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`.
- `site.webmanifest`.
- `assets/fonts/inter-latin.woff2`, `assets/fonts/dm-mono-400-latin.woff2`, `assets/fonts/dm-mono-500-latin.woff2`.
- `assets/og/custom-logic-logo.png`, `assets/og/custom-logic.png`, `assets/og/pages/*.png`.

Reports:

- `seo-audit.md`.
- `seo-keyword-map.md`.
- `seo-report.md` (this file).

Commits:

1. `docs: add phase 1 technical SEO audit`
2. `perf(seo): self-host fonts, defer JS, clean robots/sitemap, add branded 404`
3. `seo(metadata): unique titles, descriptions, H1s, en-ZA and article OG tags`
4. `seo(structured-data): Organization/WebSite @id, Article, Service, SoftwareApplication, CollectionPage and BreadcrumbList`
5. `seo(assets): full icon set, web manifest and build-time per-page OG images`
6. `content(seo): keyword map, deeper articles, verified sources, accurate reading times and dates`
7. `seo(internal-links): descriptive anchors across all pages, no generic or duplicate link text`
8. `seo(affiliates): remove sitewide hosting promo, keep one labelled home placement, verify sponsored rel`
9. `fix(a11y,cwv): remove brand aria-label mismatch and preload mono fonts to eliminate article CLS`
10. `content(seo): add substantive second paragraphs to hub pages`

## 4. Deployment

The site is a Cloudflare Worker with static assets. Deployed on 1 December 2026 as version `99b01b4d-4fb6-4d02-b4b9-04bfcc75e513`.

1. Optional: run `npm run build` to regenerate heads and assets. This needs Chrome or Edge installed, or `CHROME_PATH` set. The generated files are already committed, so this is only needed after a content metadata change.
2. Deploy with `wrangler deploy`.
3. Confirm `_headers` is applied. Check that `/site.webmanifest` returns `application/manifest+json`, `/favicon.ico` returns `image/x-icon` and the WOFF2 files return `font/woff2`.
4. Confirm `/does-not-exist` returns HTTP 404 and the branded page.
5. Re-run Lighthouse on the live home, product and article URLs. Expect SEO 100 once the robots issue in the next section is resolved.

### Live verification after deployment

Deployment uploaded 126 changed assets. The live site was then checked directly.

| Check | Result |
| --- | --- |
| Home, product, article HTML | 200 |
| All icons and `site.webmanifest` | 200 with `image/x-icon`, `image/svg+xml`, `image/png`, `application/manifest+json` |
| Per-page OG images | 200 with `image/png` |
| Fonts | 200 with `font/woff2` |
| `robots.txt` and `sitemap.xml` | 200 with `text/plain` and `application/xml` |
| Missing URL | 404 with the branded page and `noindex` |
| Sitemap | 55 URLs, single `lastmod` of 2026-12-01 |
| Live home | 5 JSON-LD blocks, 6 icon links, page OG image, canonical self, no em dash, no promo bar |
| Live product | 4 JSON-LD blocks, page OG image, canonical self |
| Live article | 4 JSON-LD blocks, page OG image, canonical self, H1 without brand |

Live Lighthouse after deployment:

| Template | Performance | Accessibility | Best practices | SEO | CLS |
| --- | --- | --- | --- | --- | --- |
| Home | 88 | 100 | 100 | 92 | 0 |
| Product | 88 | 100 | 100 | 92 | 0 |
| Article | 98 | 100 | 100 | 92 | 0 |

The article first measured 76 with a 840 ms TBT. Two immediate re-runs measured 98 with 0 to 40 ms TBT, and the long task was attributed to the Cloudflare beacon in the outlier run. Treat 98 as the representative result and monitor the field data.

SEO is 92 on every live template for one reason only: the deployed `robots.txt` is invalid to Lighthouse because Cloudflare prepends `Content-Signal`. The remaining audits in the SEO category pass.

Cloudflare caveat:

- The deployed `robots.txt` currently gets a Cloudflare managed block prepended, including `Content-Signal: search=yes,ai-train=no,use=reference` and a second `User-agent: *` group. Lighthouse treats `Content-Signal` as an unknown directive and caps SEO at 92. The origin file committed here is valid, but the edge transform must be disabled for the live SEO score to reach 100. This is a dashboard action, not a repository change.

## 5. Needs owner input

These items cannot be completed truthfully without your confirmation. Nothing was invented.

1. **Cloudflare managed robots**: disable the AI Crawl Control or managed `Content-Signal` feature that prepends the block, so the clean origin `robots.txt` is served. If you prefer to keep that policy, the live SEO score will remain 92 even though the origin file is valid.
2. **Named human authors**: full name, role, short bio, credentials and consent for a public author page and Person schema. Until then, attribution stays with Custom Logic Editorial and the schema author stays an Organization.
3. **Team and trust layer**: names, roles and bios for the people behind the company. The editorial standards section is live, but there is no team page.
4. **Real publish and update dates** for every article, case study and research report. The site currently shows Published 28 November 2026 and Updated 1 December 2026. Confirm or correct these.
5. **Search Console access or export**: the keyword map is marked unvalidated because no measured query data was available and automated SERP requests were blocked.
6. **Tenders-SA blog URLs**: the three `/blog` URLs returned 403 to a normal browser user agent and to Googlebot. Confirm the public URLs if they should be linked again. They were replaced with internal pages for now.
7. **Contact form delivery**: the form still validates locally and does not transmit. Provide the endpoint or remove the implication that it sends.
8. **Legal and profile confirmation**: confirm the public legal name, registration number, LinkedIn company page and GitHub organisation.
9. **Hostinger offer status**: confirm the 60% discount and referral code are current, and whether the page should stay indexable if the offer changes.
10. **Real proof**: any reviews, ratings, awards, client names or metrics that may be added. None exist in the current copy and none were created.

## 6. Search Console checklist

After deployment:

1. Confirm the domain property for `customlogic.tech` is verified.
2. Submit `https://customlogic.tech/sitemap.xml` under Sitemaps. Confirm it reports 55 discovered URLs and no errors.
3. Use URL Inspection and Request indexing for the key pages:
   - `/`
   - `/services/software-development/`
   - `/services/artificial-intelligence/`
   - `/services/data-platforms/`
   - `/services/business-automation/`
   - `/services/enterprise-software/`
   - `/services/cloud-engineering/`
   - `/products/tenders-sa/`
   - `/products/ai-tenders-sa/`
   - `/products/psira-security/`
   - `/products/uniledger/`
   - `/insights/`
   - `/insights/procurement-technology/how-procurement-intelligence-works/`
   - `/insights/artificial-intelligence/ai-government-procurement-sa/`
   - `/work/tenders-sa/`
   - `/company/about/`
   - `/contact/`
4. Open Settings, then Crawl stats, and confirm Googlebot fetches `robots.txt` and the sitemap without errors.
5. Open Indexing, then Pages. Check:
   - 55 pages indexed over time, not all at once.
   - The 404 page excluded by `noindex`.
   - `/contact/?intent=...` variants consolidated to `/contact/`.
   - No soft 404s or server errors.
6. Open Enhancements. Confirm Breadcrumbs, Articles and the FAQ on `/hosting/` are valid. FAQ rich results are limited by Google, but the markup should be error-free.
7. Run the Rich Results Test on one article, one product and one hub. Confirm 0 errors and 0 warnings after deployment.
8. Open Experience, then Core Web Vitals. Monitor mobile:
   - LCP on home, product and article.
   - CLS on the article template, which was 0.056 before the font fix.
   - TBT on the product template, which was 1,350 ms before.
9. Open Performance, then Queries. After 28 days, replace the inferred keyword map with measured queries, impressions, clicks and average position.
10. Set email alerts for coverage drops, manual actions and Core Web Vitals failures.
11. Re-check the live Lighthouse after the Cloudflare robots change. SEO should be 100, accessibility 100, best practices 100.

## 7. What was deliberately not done

- No new articles were published. The content plan in `/seo-keyword-map.md` is for approval.
- No fake author, review, rating, award, client name or metric was added.
- No `aggregateRating` was added to any product.
- No FAQ or HowTo markup was added outside the visible hosting FAQ.
- No external source was linked unless it returned HTTP 200.
- No sitemap image entries were added, because the site has no genuine in-page content images. The OG images are social metadata, not page content.
