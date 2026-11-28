# 11 — 90-Day Programme Review

**Date:** 28 November 2026
**Status:** Code-side programme complete; external distribution and measurement pending.
**Scope reviewed:** Phases 1–4 of `09-delivery-roadmap.md`.

---

## 1. Executive summary

The planned website programme has been implemented at the code level:

- Custom Logic now presents as the parent technology company behind Tenders-SA, AI Tenders SA and PSiRA Security.
- The site has a rebuilt design system, 47 public pages, three product pages, three case studies, a technical deep dive, six insight categories with eleven original articles, three research reports, a guides hub and a resources hub.
- SEO foundations, structured data, sitemap, redirects, analytics event hooks and a citation/reuse convention are in place.
- All published content is evidence-led. No metrics, people, partners, certifications or screenshots were invented.

What remains is external: approved product screenshots, individual named authors, Search Console and analytics provider setup, distribution, partnerships, and measurement against a baseline.

## 2. Delivered by phase

### Phase 1 — Corporate foundation
- Evolved `site.css` into a premium teal/navy system and rebuilt `site.js` for accessible navigation, form validation, analytics and citation/print actions.
- Rebuilt the homepage around positioning, proof, four capabilities, products, case study, insights and conversion.
- Added product pages for Tenders-SA, AI Tenders SA and PSiRA Security, plus the products hub.
- Added company pages: hub, about, approach and technology.
- Propagated a consistent header/footer and navigation across all public pages.
- Implemented metadata, canonical URLs, Open Graph, structured data, sitemap and robots.

### Phase 2 — Authority development
- Published three product case studies using the seven-part standard.
- Launched six insight category hubs and seven original articles.
- Added author bylines and bio blocks; organizational byline used where individual authors are not yet approved.
- Added the resources hub and migrated the legacy insights `.html` URL to a trailing-slash canonical with `_redirects`.

### Phase 3 — Research and analytics
- Published three research reports with abstract, method, findings, limitations, sources, citation and print/save-as-PDF.
- Added a guides hub and two deeper engineering articles.
- Added a provider-agnostic analytics event layer covering the measurement taxonomy, with no PII.
- Added print styles for reports.

### Phase 4 — Authority expansion
- Added two cluster-expansion articles (procurement evaluation, procurement data quality).
- Added a procurement data pipeline technical deep dive.
- Added a citation and reuse guide with copy-citation actions on reports.
- Added `/company/security/` (honest security principles and non-claims) and `/company/partners/` (partnership approach without invented partners).
- Expanded the company, work, insights, category, research and guides hubs.

## 3. Verification results

| Check | Result |
| --- | --- |
| Public pages | 47 |
| Internal links resolve | Pass |
| Sitemap URLs | 47, all resolve |
| Unique titles | Pass |
| Unique canonicals | Pass |
| Descriptions ≤160 chars | Pass |
| Footer structure | Pass (4 columns, balanced) |
| `site.js` syntax | Pass (`node --check`) |
| CSS brace balance | Pass |
| Visual checks | Homepage, product page, insights hub, article, research report, resources hub |

## 4. Evidence and claims

- The only quantitative product claim is the verified Tenders-SA milestone: **2,000+ registered users as of September 2026**, presented with its date context.
- Research reports are qualitative and state their method and limitations; no market-size or adoption percentages are presented.
- No screenshots, testimonials, customer logos, certifications, partners or biographies were invented.
- Security and partner pages explicitly state what is not claimed.

## 5. Deferred or externally blocked

| Item | Reason | Next owner |
| --- | --- | --- |
| Real product screenshots | No approved, privacy-safe assets supplied | Products + Owner |
| Individual named authors | No approved bios/photos | Owner |
| `/company/leadership/` | Approval-gated; no approved biographies | Owner |
| `/company/careers/` | No approved roles or policy content | Owner |
| Industry resource directory | Not justified yet; risk of low-value directory | Editorial |
| LinkedIn company page and publishing | External account and content ownership | Marketing |
| Research distribution and partnerships | External relationships | Owner / Marketing |
| Search Console verification (4 domains) | Requires account access | Growth |
| Analytics provider keys and baseline | Requires provider decision and access | Growth |
| 30/60/90-day KPI comparison | Depends on the baseline and traffic data | Growth |

## 6. KPI status

No traffic baseline was captured before implementation, so the KPI table in `08-measurement.md` cannot yet be reported. The analytics event layer is ready; once a provider is connected, the following should be tracked from launch:

- organic impressions and non-branded keywords per domain;
- referring domains and earned citations;
- product referral traffic and downstream registrations;
- case-study engagement and contact enquiries;
- branded search growth.

## 7. Scope decisions

1. **Resources is not in primary navigation.** It remains in the footer and is linked from Insights and the resources hub. This avoids crowding the primary nav until content volume and traffic justify it.
2. **The industry resource directory is deferred.** A directory is only useful when it is maintained and genuinely differentiated. Our existing resources hub already indexes our own guides and research.
3. **Leadership and careers are deferred.** Publishing them without approved people or roles would create thin or misleading pages.
4. **Backlinks were not manufactured.** Cross-domain links are contextual and limited to relevant product/company references. No reciprocal footer blocks were added.

## 8. Recommendations for the next quarter

1. Connect an analytics provider and verify all four domains in Search Console; capture a baseline.
2. Supply approved, privacy-safe product screenshots and add them to the product and case-study pages.
3. Approve individual author profiles and bylines.
4. Publish two researched articles per month, prioritising procurement technology and AI/data clusters.
5. Distribute the three research reports to relevant South African publications and track earned citations.
6. Review keyword boundaries and product referral traffic after 60 days of data.
7. Revisit the resource directory only if there is capacity to maintain it.

## 9. Definition-of-done status

- [x] All planned routes exist with complete content or are deliberately deferred and unlinked.
- [x] Three product pages and three product case studies live.
- [x] Insights section with six categories and eleven original articles live.
- [x] Three original research reports live.
- [x] Unique metadata, canonical URLs and structured data on every public page.
- [x] Sitemap and robots correct; legacy URL redirected.
- [x] Accessibility basics implemented (semantic structure, focus, reduced motion, labels).
- [ ] Full WCAG 2.2 AA audit.
- [ ] Analytics provider connected and baseline captured.
- [ ] Owner review of all factual claims.
