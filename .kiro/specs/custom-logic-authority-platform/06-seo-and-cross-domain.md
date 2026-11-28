# 06 — SEO and Cross-Domain Architecture

**Status:** Specification. **Depends on:** `01`, `03`, `05`. **Informs:** `08`, `09`, `10`.

## 1. Principle

Each domain owns a **different subject area**. Do not make all four domains compete for the same keywords. Build an interconnected group of useful websites — not an artificial backlink network.

## 2. Four-domain architecture

| Domain | Owns | Should not target |
| --- | --- | --- |
| **customlogic.tech** | Corporate authority · engineering · innovation · research | Transactional tender/AI-tool/PSiRA queries |
| **tenders-sa.org** | Procurement intelligence and tender discovery | Corporate/company/engineering research |
| **aitenderssa.co.za** | AI tender tools and educational guidance | Corporate identity; broad AI-consulting terms |
| **psirasecurity.co.za** | Security compliance and workforce management | Corporate identity; tender discovery |

**Shared corporate identity** (ownership, engineering, product development, trust) flows between them through genuine contextual references.

## 3. How SEO value legitimately flows

Example: Custom Logic publishes *"How Artificial Intelligence Is Transforming Government Procurement in South Africa"*. It discusses procurement-data fragmentation, automated tender classification, AI document analysis, tender matching and supplier readiness, and includes a genuine example of how Tenders-SA implements these capabilities. A contextual link leads to Tenders-SA.

Likewise, AI Tenders SA publishes a practical guide on preparing returnable documents; it explains the underlying technology and references Custom Logic as the developer of its AI tools. PSiRA Security publishes a workforce-compliance guide; it explains digital verification and links to the relevant PSiRA Security functionality.

This produces a **legitimate network of relevant references**. Cross-domain links do not automatically transfer a measurable quantity of authority; the benefit comes from genuine relevance, discovery, trust and the possibility of earning further independent references.

## 4. Linking rules

| From | To | Linking purpose |
| --- | --- | --- |
| Custom Logic | Tenders-SA | Product ownership and case study |
| Custom Logic | AI Tenders SA | Product ownership and AI engineering |
| Custom Logic | PSiRA Security | Product ownership and compliance technology |
| Tenders-SA | Custom Logic | Developer and company identity |
| AI Tenders SA | Tenders-SA | Live opportunities and deeper platform functionality |
| AI Tenders SA | Custom Logic | Company behind the tools |
| PSiRA Security | Tenders-SA | Relevant security tender opportunities |
| PSiRA Security | Custom Logic | Product developer and ownership |

Implementation rules:

1. Links appear **within relevant content and product descriptions**, not as repeated footer blocks.
2. Anchor text is descriptive and matches the destination (e.g. "Tenders-SA procurement intelligence platform", not "click here").
3. One or two genuinely useful links per article beat a block of links.
4. No sitewide reciprocal footer links across all four domains.
5. External links use `rel="noopener"` (and `target="_blank"` only when appropriate); do not use `rel="nofollow"` to disguise editorial links, and do not add `sponsored` unless a link is genuinely paid.
6. Do not create doorway pages, hidden links or link exchanges.

## 5. Guardrails (explicit)

Google warns against excessive reciprocal linking, link schemes and scaled content created primarily to manipulate rankings; it recommends natural, contextual links that help readers understand related resources. Therefore:

- No manufactured backlinks between the four domains.
- No paid links, PBNs, directory spam or link exchanges.
- No mass-generated articles across domains.
- Invest instead in original research, real product case studies and contextual references — more defensible long-term assets.

## 6. On-page and technical SEO

Every public page:

- Unique `<title>` and meta description.
- One canonical URL (`<link rel="canonical">`).
- Descriptive `h1`; logical `h2`/`h3` hierarchy.
- Open Graph and social metadata with approved imagery.
- Descriptive alt text on meaningful images.
- Internal links to related pages with descriptive anchors.
- Mobile-friendly, fast, crawlable.

Site-level:

- `sitemap.xml` lists only canonical, complete public pages.
- `robots.txt` allows public routes and disallows tooling/excluded paths.
- Legacy URLs redirected (see `03` §8).
- No duplicate canonical content across routes.
- One canonical host (HTTPS, domain without `www` as configured), consistent trailing slashes for folder routes.

## 7. Structured data

Add accurate JSON-LD only where it reflects visible content:

| Type | Where |
| --- | --- |
| `Organization` | Site-wide (name, url, identifier/registration, description, sameAs official profiles) |
| `WebSite` | Home |
| `BreadcrumbList` | Detail pages |
| `Product` / `SoftwareApplication` | Product pages (status, audience, platform URL) |
| `Service` | Service pages |
| `Article` | Articles (author, datePublished, dateModified, publisher) |
| `Report` / `CreativeWork` | Research reports |
| `Person` | Author/leadership pages (approved people only) |

Do not mark up ratings, prices, reviews or offers that do not exist. Validate before publishing.

## 8. Internal linking and cluster strategy

- Each hub links to all its spokes; each spoke links back to its hub.
- Articles link to at least one product/service page and one related article.
- Case studies link to relevant services and product pages.
- Use a "related reading" block, not a random tag cloud.
- Keep the number of links per page reasonable and purposeful.

## 9. Cross-domain measurement

- Track each domain separately in Google Search Console.
- Use UTM parameters on intentional outbound campaigns from Custom Logic to products (e.g. `utm_source=customlogic&utm_medium=referral&utm_campaign=product-page`).
- Use analytics with cross-domain attribution/referrer where available.
- Measure product referral traffic and downstream registrations (see `08`).

## 10. Keyword boundary enforcement

| Corporate may target | Corporate must not target |
| --- | --- |
| software development company South Africa | find tenders South Africa |
| AI development company South Africa | tender alerts South Africa |
| business automation / BI solutions | PSiRA registration / security guard registration |
| digital transformation South Africa | tender document download |
| procurement technology (as a discipline) | live tender listings |

If a corporate article necessarily discusses tenders, it frames the **technology, company or research** angle and links to the product for transactional intent.

## 11. Redirect and migration SEO

- Confirm target exists before redirecting.
- Use 301 for permanent moves (e.g. `.html` → trailing-slash).
- Update internal links and sitemap to canonical URLs; do not rely on redirects indefinitely.
- After deployment, request re-indexing of key routes and monitor Search Console for errors.

## 12. Acceptance for this document

- [ ] Four-domain subject ownership is documented and respected.
- [ ] Linking rules implemented contextually; no footer link blocks.
- [ ] Every page has unique metadata and a canonical URL.
- [ ] Structured data validates and matches visible content.
- [ ] Sitemaps and robots correct; legacy URLs redirected.
- [ ] Each domain verified in Search Console; cross-domain attribution configured.
