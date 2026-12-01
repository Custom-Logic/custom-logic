# Custom Logic technical SEO audit

Site: https://customlogic.tech
Audited: 1 December 2026
Scope: 55 canonical URLs listed in `sitemap.xml`, all internal links reachable from those pages, shared head/JSON-LD, icons, OG assets, external links, Lighthouse on three templates. Source of truth for the crawl was the deployed site plus the repository at `F:\projects\custom-logic`.

No production files were changed in Phase 1.

## Executive summary

The foundation is strong: every page in the sitemap returns HTTP 200, has one H1, a self-referencing canonical, a unique title and description, complete OG/Twitter tags, and at least one valid JSON-LD block. There are no orphan pages and every page is reachable within three clicks of the home page.

The largest gaps are:

1. **No icon set and no web manifest.** `favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` and `site.webmanifest` all return 404. There is no `theme-color`.
2. **One sitewide OG image** (`assets/og/custom-logic.png`) is used by all 55 pages, including articles. No article-specific image, no `og:locale`, and articles declare `og:type=website`.
3. **Article and case-study structured data is incomplete**: no `image`, no `datePublished`/`dateModified` on case studies, author is an Organization, publisher is not linked to the Organization `@id`, and `mainEntityOfPage` is a string on some pages.
4. **Hubs and articles are thin**: category hubs 71 to 133 words, articles 332 to 443 words, research 477 to 590 words.
5. **Reading-time labels are inflated** by roughly 2x across all 11 insight articles (for example 443 words labelled "6 min read").
6. **Generic and duplicated anchors**: 15 exact banned anchors and many repeated "Explore →"/"Read →" links pointing to different destinations on the same page.
7. **`robots.txt` is reported invalid by Lighthouse** because Cloudflare injects a `Content-Signal` directive. The origin file is clean, but the deployed file is not.
8. **Render-blocking fonts and JavaScript**: Google Fonts is loaded with `@import` inside the CSS (worst case), and `site.js` is not deferred.
9. **Promotion is sitewide** on insights and case studies, and the hosting page has no `rel` problems but is promoted from every page footer.
10. **External links to `tenders-sa.org/blog/*` return 403**, so they cannot be confirmed as working sources.
11. **No named human author** or author/team page exists. This is a trust and E-E-A-T gap and needs owner input before it can be fixed.

## 1. Indexability

### Crawl result

- 55 sitemap URLs; 55 HTML files on disk; exact match, no sitemap entries missing from disk and no indexable page missing from the sitemap.
- All 55 canonical URLs return **HTTP 200**.
- No `noindex`, no `nofollow` and no `robots` meta blocks on indexable pages.
- No soft 404s found in the crawl. A random non-existent URL returns HTTP 404, but with an empty Cloudflare default body and no branded 404 page.
- No orphan pages. Maximum link depth is 3. Depth distribution: 1 page at depth 0, 28 at depth 1, 23 at depth 2, 3 at depth 3.
- Every canonical is self-referencing, absolute, HTTPS, and uses a trailing slash. Internal links are consistent with the trailing-slash canonical.
- One legacy redirect exists in `_redirects`: `/insights/tenders-sa-engineering.html` to `/insights/tenders-sa-engineering/` (301). This is correct and does not affect the canonical URL.
- `siteamp.xml` exists locally and is excluded from the deploy by `.assetsignore`; the live URL returns 404. It contains the wrong domain (`custom-logic.co.za`) and should be deleted from the repository to avoid future confusion.

### robots.txt

The repository file is clean:

```
User-agent: *
Allow: /

Disallow: /admin/
Disallow: /transfer/
Disallow: /docs/
Disallow: /prompts/
Disallow: /blog_content/
Disallow: /blog_templates/

Sitemap: https://customlogic.tech/sitemap.xml
```

The **deployed** file is different. Cloudflare appends a managed block that starts with `Content-Signal: search=yes,ai-train=no,use=reference`, declares a second `User-agent: *` group, and disallows a long list of AI training crawlers. Lighthouse 12 reports the file as invalid ("Unknown directive") and drops the SEO score from 100 to 92 on every template as a result.

This is an AI crawler policy that currently lives in the Cloudflare dashboard, not in the repository. It must be either disabled in Cloudflare (AI Crawl Control / managed robots) and replaced by an explicit, documented policy in the repo, or accepted as-is with the Lighthouse SEO score capped at 92. Recommendation in Phase 2: keep search and AI answer-engine crawlers allowed, disallow model-training crawlers, and write the policy explicitly so it is version-controlled.

### Sitemap

- Valid XML, correct namespace, 55 URLs, all 200.
- `lastmod` is not accurate: 53 URLs use `2026-11-28`, the home and `/hosting/` use `2026-12-01`, even though content is unchanged across those dates. `changefreq` and `priority` are present but ignored by Google and add no value. Recommendation: keep only `loc` and a truthful `lastmod`, update `lastmod` only when content actually changes.
- No image sitemap data. No genuine in-page content images exist, so none should be added until real images are published.

### Language and hreflang

- Single-language site. `hreflang` is not required.
- `<html lang="en">` should be `en-ZA` on every page to match the South African market and the intended `og:locale` of `en_ZA`.

### Canonical and query variants

- All canonicals are self-referencing and correct.
- The contact page is linked as `/contact/?intent=build-product`, `?intent=partnership` and `?intent=enterprise-tenders` from many pages. The canonical on `/contact/` points to `/contact/`, so the parameter variants should consolidate. Keep that canonical and avoid linking the parameterised URL as a canonical or in the sitemap.

## 2. Per-URL evidence

Columns: title length (chars), meta description length (chars), number of H1s, main-content word count, canonical, JSON-LD types. "thin" means fewer than 300 words in main content.

| URL | Title len | Desc len | H1s | Words | Canonical | JSON-LD | Issues |
| --- | --- | --- | --- | --- | --- | --- | --- |
| /company/about/ | 53 | 141 | 1 | 371 | self | Organization, BreadcrumbList | ok |
| /company/approach/ | 43 | 130 | 1 | 346 | self | Organization, BreadcrumbList | title<50 |
| /company/ | 55 | 144 | 1 | 428 | self | Organization, BreadcrumbList | ok |
| /company/partners/ | 23 | 151 | 1 | 215 | self | Organization, BreadcrumbList | title<50; thin 215 |
| /company/security/ | 33 | 140 | 1 | 284 | self | Organization, BreadcrumbList | title<50; thin 284 |
| /company/technology/ | 44 | 127 | 1 | 316 | self | Organization, BreadcrumbList | title<50 |
| /contact/ | 22 | 120 | 1 | 151 | self | Organization, BreadcrumbList | title<50; thin 151 |
| /engineering/ | 48 | 130 | 1 | 224 | self | Organization, BreadcrumbList | title<50; thin 224 |
| /hosting/ | 40 | 159 | 1 | 527 | self | Offer, BreadcrumbList, FAQPage | title<50; desc>155 |
| / | 56 | 158 | 1 | 1019 | self | Organization, WebSite, Offer | desc>155 |
| /insights/artificial-intelligence/ai-government-procurement-sa/ | 57 | 148 | 1 | 443 | self | Article, Organization, BreadcrumbList | H1 brand suffix; og:type not article |
| /insights/artificial-intelligence/document-workflows-human-review/ | 61 | 112 | 1 | 336 | self | Article, Organization, BreadcrumbList | title>60; desc<120; og:type not article |
| /insights/artificial-intelligence/ | 47 | 140 | 1 | 109 | self | Organization, BreadcrumbList | title<50; thin 109 |
| /insights/business-automation/automating-compliance-checks/ | 65 | 133 | 1 | 394 | self | Article, Organization, BreadcrumbList | title>60; og:type not article |
| /insights/business-automation/ | 43 | 122 | 1 | 80 | self | Organization, BreadcrumbList | title<50; thin 80 |
| /insights/data-intelligence/data-quality-checks-procurement/ | 60 | 147 | 1 | 354 | self | Article, Organization, BreadcrumbList | og:type not article |
| /insights/data-intelligence/ | 41 | 137 | 1 | 102 | self | Organization, BreadcrumbList | title<50; thin 102 |
| /insights/data-intelligence/public-procurement-data-intelligence/ | 51 | 116 | 1 | 361 | self | Article, Organization, BreadcrumbList | desc<120; H1 brand suffix; og:type not article |
| /insights/digital-innovation/ | 42 | 143 | 1 | 71 | self | Organization, BreadcrumbList | title<50; thin 71 |
| /insights/digital-innovation/security-workforce-compliance/ | 63 | 141 | 1 | 360 | self | Article, Organization, BreadcrumbList | title>60; og:type not article |
| /insights/ | 52 | 149 | 1 | 508 | self | Organization, BreadcrumbList | ok |
| /insights/procurement-technology/evaluating-procurement-intelligence-platform/ | 61 | 146 | 1 | 404 | self | Article, Organization, BreadcrumbList | title>60; og:type not article |
| /insights/procurement-technology/how-procurement-intelligence-works/ | 49 | 157 | 1 | 378 | self | Article, Organization, BreadcrumbList | title<50; desc>155; og:type not article |
| /insights/procurement-technology/ | 46 | 154 | 1 | 133 | self | Organization, BreadcrumbList | title<50; thin 133 |
| /insights/procurement-technology/preparing-returnable-documents/ | 64 | 159 | 1 | 410 | self | Article, Organization, BreadcrumbList | title>60; desc>155; og:type not article |
| /insights/software-engineering/ | 44 | 138 | 1 | 99 | self | Organization, BreadcrumbList | title<50; thin 99 |
| /insights/software-engineering/reliability-lessons-live-platform/ | 55 | 145 | 1 | 332 | self | Article, Organization, BreadcrumbList | og:type not article |
| /insights/software-engineering/scalable-saas-south-africa/ | 63 | 152 | 1 | 370 | self | Article, Organization, BreadcrumbList | title>60; og:type not article |
| /insights/tenders-sa-engineering/ | 46 | 133 | 1 | 118 | self | CollectionPage, Organization, BreadcrumbList | title<50; thin 118 |
| /privacy/ | 22 | 75 | 1 | 75 | self | Organization, BreadcrumbList | desc<120; thin 75 |
| /products/ai-tenders-sa/ | 59 | 155 | 1 | 569 | self | SoftwareApplication, Organization, BreadcrumbList | ok |
| /products/ | 23 | 113 | 1 | 284 | self | ItemList, Organization, BreadcrumbList | title<50; desc<120; thin 284 |
| /products/psira-security/ | 53 | 156 | 1 | 530 | self | SoftwareApplication, Organization, BreadcrumbList | desc>155 |
| /products/tenders-sa/ | 61 | 136 | 1 | 667 | self | SoftwareApplication, Organization, BreadcrumbList | title>60 |
| /products/uniledger/ | 58 | 139 | 1 | 651 | self | SoftwareApplication, Organization, BreadcrumbList | ok |
| /resources/guides/ | 21 | 120 | 1 | 190 | self | Organization, BreadcrumbList | title<50; thin 190 |
| /resources/ | 24 | 140 | 1 | 249 | self | Organization, BreadcrumbList | title<50; thin 249 |
| /resources/research/ai-business-operations-sa/ | 54 | 127 | 1 | 532 | self | Report, Organization, BreadcrumbList | og:type not article |
| /resources/research/citation/ | 38 | 91 | 1 | 221 | self | Organization, BreadcrumbList | title<50; desc<120; thin 221; og:type not article |
| /resources/research/digital-public-procurement-sa/ | 57 | 122 | 1 | 590 | self | Report, Organization, BreadcrumbList | og:type not article |
| /resources/research/ | 23 | 145 | 1 | 224 | self | Organization, BreadcrumbList | title<50; thin 224 |
| /resources/research/security-compliance-infrastructure-sa/ | 62 | 136 | 1 | 477 | self | Report, Organization, BreadcrumbList | title>60; og:type not article |
| /services/artificial-intelligence/ | 42 | 140 | 1 | 934 | self | Service, Organization, BreadcrumbList | title<50 |
| /services/business-automation/ | 47 | 159 | 1 | 937 | self | Service, BreadcrumbList, Organization | title<50; desc>155 |
| /services/cloud-engineering/ | 45 | 155 | 1 | 942 | self | Service, BreadcrumbList, Organization | title<50 |
| /services/data-platforms/ | 53 | 151 | 1 | 937 | self | Service, BreadcrumbList, Organization | ok |
| /services/enterprise-software/ | 59 | 152 | 1 | 931 | self | Service, BreadcrumbList, Organization | ok |
| /services/ | 56 | 159 | 1 | 434 | self | Organization, BreadcrumbList | desc>155 |
| /services/software-development/ | 55 | 133 | 1 | 936 | self | Service, Organization, BreadcrumbList | ok |
| /terms/ | 20 | 35 | 1 | 93 | self | Organization, BreadcrumbList | desc<120; thin 93 |
| /work/ai-tenders-sa/ | 39 | 146 | 1 | 426 | self | Article, Organization, BreadcrumbList | title<50; og:type not article |
| /work/ | 27 | 146 | 1 | 230 | self | Organization, BreadcrumbList | title<50; thin 230 |
| /work/procurement-data-pipeline/ | 62 | 148 | 1 | 417 | self | Article, Organization, BreadcrumbList | title>60; og:type not article |
| /work/psira-security/ | 40 | 143 | 1 | 368 | self | Article, Organization, BreadcrumbList | title<50; og:type not article |
| /work/tenders-sa/ | 36 | 139 | 1 | 492 | self | Article, Organization, BreadcrumbList | title<50; og:type not article |

### Head tag detail

- OG and Twitter title/description/image are present on every page, with width/height/alt on OG. `twitter:image:alt` is present. `twitter:site` and `twitter:creator` are absent; no confirmed handle exists, so leave them out rather than invent one.
- `og:locale` is absent on every page. `og:type` is `website` on every page, including 20 article/case-study/report URLs that should use `article`.
- `article:published_time`, `article:modified_time`, `article:author` and `article:section` are absent on every article.
- No `theme-color`, no `<link rel="icon">`, no `apple-touch-icon`, no `<link rel="manifest">` anywhere.

## 3. Icons and head assets

Every icon URL is currently a 404:

| Asset | Live status | Content type |
| --- | --- | --- |
| /favicon.ico | 404 | none |
| /favicon.svg | 404 | none |
| /favicon-96x96.png | 404 | none |
| /apple-touch-icon.png | 404 | none |
| /icon-192.png | 404 | none |
| /icon-512.png | 404 | none |
| /icon-maskable-512.png | 404 | none |
| /site.webmanifest | 404 | none |

Existing assets that do resolve:

| Asset | Status | Content type |
| --- | --- | --- |
| /assets/og/custom-logic.png (1200x630, 20 KB) | 200 | image/png |
| /assets/og/custom-logic-logo.png (6 KB) | 200 | image/png |

The logo is used in Organization schema and resolves, but its exact dimensions are not declared in the markup and it is not square, which is suboptimal for the Organization logo guidance (prefer at least 112x112 and square or near-square).

## 4. Internal links and anchors

### Generic anchors (exact banned patterns)

15 links use banned or near-generic labels:

- `/company/approach/`, `/company/`, `/company/technology/`, `/engineering/`, `/insights/`, `/services/`, `/services/software-development/`: "Start a project".
- `/`: "Explore our products" and "Start a project".
- `/work/ai-tenders-sa/`, `/work/procurement-data-pipeline/`, `/work/psira-security/`, `/work/tenders-sa/`: "Product overview".
- `/insights/business-automation/automating-compliance-checks/`: "Read more →".
- `/insights/tenders-sa-engineering/`: "Read article ↗" twice.

### Repeated identical anchors pointing to different destinations

This is the bigger on-page issue. Examples:

- `/`: "Explore capability →" points to all six service pages; "Product overview →" points to all four product pages; "Visit platform ↗" points to all four external platforms.
- `/company/`: "Explore →" points to all six services; "Read more →" points to five company pages.
- `/insights/`: "Explore →" points to six category hubs; "Read →" points to twelve articles.
- `/services/business-automation/` and `/enterprise-software/`: "Product overview →" points to multiple products.
- `/work/`: "Read the case study →" points to three case studies.

The pattern is not harmful for crawling, but it is weak for accessibility and for helping search systems understand destinations. Each anchor should describe its destination, using visually hidden text where the card must stay compact.

### Page-level generic anchor detail

| Page | Anchor | Destination |
| --- | --- | --- |
| /company/approach/ | Start a project | /contact/?intent=build-product |
| /company/ | Start a project | /contact/?intent=build-product |
| /company/technology/ | Start a project | /contact/?intent=build-product |
| /engineering/ | Start a project | /contact/?intent=build-product |
| / | Explore our products | /products/ |
| / | Start a project | /contact/ |
| /insights/ | Start a project | /contact/?intent=build-product |
| /services/ | Start a project | /contact/?intent=build-product |
| /services/software-development/ | Start a project | /contact/?intent=build-product |
| /work/ai-tenders-sa/ | Product overview | /products/ai-tenders-sa/ |
| /work/procurement-data-pipeline/ | Product overview | /products/tenders-sa/ |
| /work/procurement-data-pipeline/ | Start a project | /contact/?intent=build-product |
| /work/psira-security/ | Product overview | /products/psira-security/ |
| /work/psira-security/ | Start a project | /contact/?intent=build-product |
| /work/tenders-sa/ | Product overview | /products/tenders-sa/ |

### Internal linking structure

- No orphan pages and no chains deeper than three clicks.
- Hub-to-article links exist. Category hubs link to their articles; articles link back to the hub (breadcrumb and related links); products and services are cross-linked from the insights hub.
- Case studies are linked from the home page and work hub, but not consistently from the relevant product pages: Tenders-SA product links to its case study, while AI Tenders SA and PSiRA product pages should be checked for the same bidirectional link.
- The `AI Tenders SA` and `PSiRA Security` product pages link to external platforms but the product hub uses duplicate "Product overview" anchors.

### External links

All external links were opened and checked:

- `https://github.com`, `https://www.linkedin.com`, `https://www.hostinger.com`, `https://www.tenders-sa.org`, `https://aitenderssa.co.za`, `https://psirasecurity.co.za`, `https://uniledger.co.za`: 200.
- Hostinger referral links already use `rel="sponsored noopener"` and the disclosure is visible next to the CTA. Good.
- `https://www.tenders-sa.org/blog`, `https://www.tenders-sa.org/blog/building-application-assistance-workspace` and `https://www.tenders-sa.org/blog/building-developer-api-v2` return **403** to a normal browser user agent and to Googlebot. They cannot be confirmed as working sources. They should be removed from `/insights/tenders-sa-engineering/` until the owner confirms public access, or replaced with a link to a page that returns 200.

## 5. Core Web Vitals and Lighthouse

Lighthouse 12.8.2, mobile default, live site, 1 December 2026:

| Template | Performance | Accessibility | Best practices | SEO | FCP | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Home | 83 | 100 | 96 | 92 | 2.8 s | 2.8 s | 320 ms | 0 |
| Product (/products/tenders-sa/) | 62 | 100 | 96 | 92 | 2.9 s | 2.9 s | 1,350 ms | 0.001 |
| Article (/insights/artificial-intelligence/ai-government-procurement-sa/) | 93 | 100 | 100 | 92 | 2.3 s | 2.3 s | 0 ms | 0.056 |

Key findings:

- **SEO 92 on every template** is caused only by the invalid `robots.txt` (`Content-Signal` unknown directive). Fixing the robots policy restores 100.
- **Render-blocking fonts**: `site.css` starts with `@import url('https://fonts.googleapis.com/css2?...')`. This forces the browser to download CSS before discovering the font CSS, and there is no preconnect. Lighthouse estimates 210 ms of render-blocking savings and 280 ms from a missing preconnect.
- **Render-blocking JS**: `/site.js` is loaded without `defer`.
- **Accessibility 100** except a `label-content-name-mismatch` on the brand link: `aria-label="Custom Logic home"` does not contain the visible text "CL Custom Logic".
- **CLS**: 0 on home, 0.001 on product, **0.056 on the article**. The article CLS is likely the font swap plus the article header layout. Self-hosting fonts with `font-display: swap` and preloading the main weight addresses both.
- LCP element on home is the H1. Because there are no hero images, LCP is mostly TTFB plus font and CSS. Reducing render-blocking requests is the main lever.
- The Cloudflare Web Analytics beacon (`static.cloudflareinsights.com/beacon.min.js`) adds third-party JS and cache lifetime warnings. It is injected by Cloudflare and is not in the repository; keep it unless the owner wants to disable Web Analytics.

The top promotion banner is in normal document flow (not fixed or sticky), so it does not currently cause layout shift. If it is ever made sticky or injected after load, it will become a CLS risk.

## 6. Structured data

All JSON-LD blocks parse without syntax errors. Content-level gaps:

- **Organization**: present on every page with a stable `@id`, legal name, URL, logo, email, address country, area served and `sameAs`. Good. Improvements: the `logo` should be a square PNG at least 112x112; add `foundingLocation` only if confirmed; keep registration number in `identifier` only because it is visible in the footer.
- **WebSite**: only on the home page. Should be sitewide or referenced by `@id` (`#website`) from every page.
- **Home**: has Organization, WebSite and Offer. No single `WebPage` node. The Offer is tied to `/hosting/` and is visible on the home promotion section, so it is valid, but the Offer must be removed if the home promotion is removed.
- **Company pages**: only Organization and BreadcrumbList. `/company/about/` should carry `AboutPage` referencing the Organization. `/company/` and subpages should carry `WebPage`/`AboutPage` where relevant.
- **Services**: `Service` uses `provider` with the Organization `@id` and `areaServed` "South Africa". Add `serviceType` and keep `url`. Good foundation.
- **Products**: `SoftwareApplication` with name, description, applicationCategory, operatingSystem, url. `provider` is a plain Organization name instead of the `@id`, and there is no `image`. No `aggregateRating`, which is correct because no ratings are visible.
- **Case studies**: `Article` with headline/description/author/publisher/mainEntityOfPage, but no `image`, no `datePublished`, no `dateModified`, author is Organization, publisher has no `@id`/`logo`, and `headline` is shorter than the visible H1.
- **Insights**: `Article` with headline, description, author (Organization), publisher, dates and mainEntityOfPage, but no `image`, and the headline on two pages includes the brand suffix. Author should be a Person with `url` once a real author is confirmed.
- **Research**: `Report` with headline, description, author (Organization), publisher, dates and mainEntityOfPage. No `image`. No visible published date on the page, which violates the mapping rule for dates. Add visible dates and author, or keep the report factual without implying a human author.
- **Hubs**: `/insights/tenders-sa-engineering/` has `CollectionPage` but no `ItemList`. `/products/` has `ItemList` but no `CollectionPage`. Other hubs (insights, six categories, work, resources, guides, research) have no CollectionPage/ItemList at all.
- **BreadcrumbList**: present on every page except home. On article pages the visible breadcrumb stops at the category, and the JSON-LD also stops at the category. The current page should be the final item in both. On hub pages, the final item is present.
- **Hosting**: `Offer` and `FAQPage` are present and the FAQ answers are visible on the page. This is valid as-is.

## 7. Fact check: reading time and dates

Reading time uses a standard 225 words per minute. Current labels are 2 to 3 times too high.

| Article | Words | Label | Realistic | Delta |
| --- | --- | --- | --- | --- |
| AI in South African government procurement | 443 | 6 min | 2 min | +4 |
| Designing document workflows with human review | 336 | 5 min | 2 min | +3 |
| Automating compliance checks | 394 | 5 min | 2 min | +3 |
| Data quality checks for procurement pipelines | 354 | 5 min | 2 min | +3 |
| Public procurement data intelligence | 361 | 5 min | 2 min | +3 |
| Security workforce compliance | 360 | 5 min | 2 min | +3 |
| Evaluating a procurement intelligence platform | 404 | 6 min | 2 min | +4 |
| How procurement intelligence works | 378 | 5 min | 2 min | +3 |
| Preparing returnable documents | 410 | 6 min | 2 min | +4 |
| Reliability lessons from a live platform | 332 | 5 min | 2 min | +3 |
| Building scalable SaaS platforms in South Africa | 370 | 6 min | 2 min | +4 |

Dates:

- Every insight shows the same "Published 28 November 2026" and "Reviewed 28 November 2026". There is no evidence that these are the real dates; they look like the migration date. The JSON-LD dates match those values.
- Research reports have `datePublished`/`dateModified` of `2026-11-28` in JSON-LD but **no visible date** on the page.
- Case studies have no visible date and no `datePublished` in JSON-LD.
- Sitemap `lastmod` values (`2026-11-28`, `2026-12-01`) do not map to real content changes.

Accurate publish and update dates, and a named human author with credentials, need owner input before they can be published truthfully.

## 8. Content quality and E-E-A-T

- Service pages are substantive (930+ words) and specific.
- Product pages are 530 to 667 words and explain real workflows. Good.
- Insight articles are 332 to 443 words. They answer their query at a high level but do not yet demonstrate first-hand operational detail or original data.
- Category hubs are 71 to 133 words. They are close to thin-content territory and should have a substantive introduction plus a clear list of articles.
- Research reports are 477 to 590 words, which is short for "research". Either deepen them with methodology and evidence or label them as briefings.
- No named author, no author page, no team page, no visible credentials. The about page describes the company but not the people.
- Sources sections are generic ("Office of the Chief Procurement Officer (National Treasury), OCDS publications; POPIA; Custom Logic product experience") and do not link to primary sources. They should link to the actual, confirmed URLs.
- The contact form explicitly says it validates locally and does not transmit. That is a trust and conversion problem, not just SEO, and needs owner input and a real endpoint.

## 9. Issues ranked by impact and effort

| # | Issue | Impact | Effort | Phase |
| --- | --- | --- | --- | --- |
| 1 | Missing icon set, manifest and theme-color (all 404) | High | Low | 5 |
| 2 | One sitewide OG image; articles use `og:type=website` | High | Medium | 3, 5 |
| 3 | Article/case-study JSON-LD missing image, Person author, dates, publisher `@id` | High | Medium | 4 |
| 4 | Inflated reading times and unverifiable dates | High | Low | 6 |
| 5 | Thin hubs and articles; no named author or team trust layer | High | High | 6 |
| 6 | Generic and duplicate anchors | Medium | Medium | 7 |
| 7 | `robots.txt` invalid in deployment due to Cloudflare directive | Medium | Low (owner action) | 2 |
| 8 | Render-blocking Google Fonts `@import`; non-deferred JS; article CLS 0.056 | Medium | Medium | 2 |
| 9 | Missing `og:locale`, `article:*` tags, `lang=en-ZA` | Medium | Low | 3 |
| 10 | Hubs lack CollectionPage + ItemList; breadcrumbs omit current page on articles | Medium | Medium | 4 |
| 11 | Sitewide promotion on insights/case studies and footer hosting link | Medium | Low | 8 |
| 12 | 403 external links to tenders-sa.org/blog | Medium | Low | 7 |
| 13 | Sitemap `lastmod` not truthful; leftover `siteamp.xml` with wrong domain | Low | Low | 2 |
| 14 | Homepage/hub H1s use brand language rather than the primary topic | Medium | Low | 3 |
| 15 | No branded 404 page | Low | Low | 2 |
| 16 | Brand link `aria-label` mismatch | Low | Low | 2 |

## 10. Needs owner input

These cannot be fixed without confirmation, and nothing below will be invented:

1. **Named human author(s)**: full name, role, short bio, credentials, and whether they consent to a public author page and Person schema. Until then, articles stay attributed to "Custom Logic Editorial" and JSON-LD should not claim a Person.
2. **Team/About trust layer**: names, roles and bios for the people behind the company.
3. **Real publish and update dates** for every insight, research report and case study.
4. **Search Console access** (or an export) for real keyword data. Without it, the keyword map will be marked as unvalidated.
5. **Tenders-SA blog access**: the `/blog` URLs return 403. Confirm the public URLs or allow them to be removed.
6. **Cloudflare AI Crawl Control decision**: keep the managed `Content-Signal` and AI blocks, or disable them and use the explicit policy in the repo. Lighthouse SEO cannot reach 100 while the managed directive is served.
7. **Contact form delivery endpoint**: the form currently does not transmit. Provide the endpoint or remove the form's implication that it sends.
8. **Trade name and registration**: confirm whether "Custom Logic SA Pty Ltd" and `2024/853353/07` are the exact public legal name and number, and whether the LinkedIn and GitHub URLs are the official profiles.
9. **Any real reviews, ratings, awards, client names or metrics** that may be added to schema or copy. None exist now and none will be invented.
10. **Hosting offer status**: confirm the 60% discount and referral code are current, and whether the offer should stay indexed after the promotion changes.
