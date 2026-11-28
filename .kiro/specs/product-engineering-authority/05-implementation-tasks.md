# 05 - Implementation Tasks and Validation

**Status:** Phase 1-2 implemented and validated on 28 November 2026. Phase 3 insight articles and Phase 4 measurement remain pending.

**Depends on:** `02`, `03`, `04`.

The checkboxes below are retained as the acceptance record. Each phase must be independently complete and publishable.

---

## 1. Preconditions and approvals

- [ ] Owner approves the positioning statement in `README.md`.
- [ ] Owner confirms the four product names, statuses and external platform URLs.
- [ ] Owner approves the Tenders-SA traction claim and its September 2026 date context.
- [ ] Owner confirms that no new address, phone number, leadership profile, customer, partner or certification is to be published.
- [ ] Owner confirms that the four capability pages are an accurate description of current commercial offers.
- [ ] Google Search Console and analytics access is available for a baseline.
- [ ] Existing public URLs are recorded before edits.

**Gate 0:** Approvals recorded. No page changes before this gate.

---

## 2. Phase 1 - Positioning and product representation

**Goal:** The site consistently presents Custom Logic as a software product engineering company, and all four products receive comparable representation.

### 2.1 Homepage

- [ ] Update the homepage title, meta description, H1, eyebrow and lead using `04-content-briefs.md`.
- [ ] Update the hero CTAs to "Explore our products" and "Build with us".
- [ ] Rewrite the proof strip to reference all four products.
- [ ] Add a "What product engineering means" section linking to Approach and Engineering.
- [ ] Rebuild the owned-products section with four identical card structures.
- [ ] Add external platform links to each product card where the platform is live.
- [ ] Keep the Tenders-SA traction metric with its date context.
- [ ] Add a capabilities section covering all six capabilities and link to each page.
- [ ] Add links to all four case studies, not only Tenders-SA.
- [ ] Verify the homepage does not describe Custom Logic primarily as a website development company.
- [ ] Verify the homepage does not duplicate product-page capability lists.

### 2.2 Company and services messaging

- [ ] Update `/company/` title, meta, H1 and intro to product-engineering positioning.
- [ ] Update `/company/about/` title, meta, H1 and background copy.
- [ ] Update `/company/approach/` to describe the product engineering method.
- [ ] Update `/engineering/` intro to make the product-engineering practice explicit.
- [ ] Update `/services/` title, meta, H1 and intro.
- [ ] Correct the services hub owned-products sentence to include UniLedger.
- [ ] Add six capability cards with problem, outcome and link.
- [ ] Do not create `/about`, `/technology` or any root-level duplicate.

### 2.3 Product pages

For each of the four product pages:

- [ ] Add the six required sections from the product standard.
- [ ] Add an explicit "Who uses it" section.
- [ ] Add an explicit "What makes it different" section.
- [ ] Make the Custom Logic relationship explicit.
- [ ] Keep the external platform link and the case-study link where one exists.
- [ ] Add links to two relevant capability pages.
- [ ] Remove or avoid any paragraph that duplicates the case study.
- [ ] Update title, meta, H1 and product-at-a-glance where needed.
- [ ] Add `BreadcrumbList` schema.
- [ ] Keep `SoftwareApplication` schema accurate and aligned to visible content.

### 2.4 Structural SEO

- [ ] Add visible breadcrumbs and `BreadcrumbList` schema to all non-home pages.
- [ ] Verify every public page has exactly one title, meta description, canonical and H1.
- [ ] Verify titles are near 50-60 characters and descriptions near 140-160.
- [ ] Verify no two pages share a primary query target.
- [ ] Verify internal links use descriptive anchors.
- [ ] Update `sitemap.xml` `lastmod` only for materially changed pages.
- [ ] Do not add new URLs in this phase.

**Gate 1:** Homepage, company pages, services hub and all four product pages meet the authority gate and contain no duplicated sections.

---

## 3. Phase 2 - Missing capability pages

**Goal:** Publish the four genuine capability gaps with distinct intent and complete evidence.

### 3.1 Create pages

- [ ] Create `/services/data-platforms/index.html`.
- [ ] Create `/services/business-automation/index.html`.
- [ ] Create `/services/enterprise-software/index.html`.
- [ ] Create `/services/cloud-engineering/index.html`.

Each page must include:

- [ ] Unique title, meta description, canonical and H1 from `03`.
- [ ] Buyer problem and intended client.
- [ ] Outcomes and deliverables.
- [ ] Engineering approach.
- [ ] First-hand evidence linked to a product, case study or research.
- [ ] Boundaries and exclusions.
- [ ] Related capabilities.
- [ ] Visible FAQ where useful.
- [ ] Contact CTA.
- [ ] `Service` schema with `provider` referencing the Organization `@id`.
- [ ] `BreadcrumbList` schema.
- [ ] At least 1,000 words of substantive, non-padded content.
- [ ] No duplicated paragraphs from another page.

### 3.2 Hub and internal links

- [ ] Add all four pages to the `/services/` hub.
- [ ] Link each new page from at least one product page and one case study or insight article.
- [ ] Add links from new pages to two related capabilities.
- [ ] Add links from new pages to at least one product, case study or deep dive.
- [ ] Add the four URLs to `sitemap.xml`.
- [ ] Confirm no page is orphaned.

### 3.3 Prevent duplication

- [ ] Confirm `/services/automation/` was not created.
- [ ] Confirm `/services/data-intelligence/` was not created.
- [ ] Confirm `/services/digital-transformation/` was not created.
- [ ] Confirm `/software-development` and `/ai-development` were not created as pages.
- [ ] Confirm `/about` and `/technology` were not created as pages.

**Gate 2:** Four new capability pages are live, indexed in the sitemap, internally linked and have distinct search intent.

---

## 4. Phase 3 - Insight taxonomy and supporting content

**Goal:** Make the recommended editorial themes discoverable without creating duplicate category hubs.

### 4.1 Taxonomy and cross-links

- [ ] Update `/insights/` to explain the three editorial themes and their mapped categories.
- [ ] Add a 150-250 word original introduction to each relevant category hub.
- [ ] Add a "Related capability" link to each category hub.
- [ ] Add a related product or case-study link to each category hub.
- [ ] Add curated series or related-reading blocks.
- [ ] Confirm `/insights/ai-and-automation/`, `/insights/product-engineering/` and `/insights/industry-software/` were not created.
- [ ] Ensure existing article URLs are unchanged.

### 4.2 Supporting articles

Publish two articles first, then measure before publishing more. Candidate briefs are in `04-content-briefs.md`.

- [ ] Check existing article inventory for overlap before drafting.
- [ ] Approve the article angle and target query.
- [ ] Draft with original examples and first-hand evidence.
- [ ] Add author or approved organizational byline.
- [ ] Add publication and updated dates.
- [ ] Add sources where applicable.
- [ ] Add links to at least one capability or product page and one related article.
- [ ] Add `Article` and `BreadcrumbList` schema.
- [ ] Add the article to the correct category hub and sitemap.
- [ ] Apply the authority gate.

**Gate 3:** Existing insight hubs are stronger, no duplicate hubs exist, and at least two new authoritative articles are published.

---

## 5. Phase 4 - Measurement and iteration

- [ ] Submit the updated sitemap in Google Search Console.
- [ ] Request reindexing for the homepage, product pages, services hub and new capability pages.
- [ ] Capture baseline and post-launch impressions, clicks and average position for primary queries.
- [ ] Track product referral clicks and contact intents.
- [ ] Review page-level performance at 30 days.
- [ ] Revise titles or descriptions for pages with impressions and low CTR.
- [ ] Consolidate or improve pages with no impressions and no internal engagement.
- [ ] Review at 60 and 90 days.
- [ ] Document decisions and next actions.

**Gate 4:** Measurement baseline and review cadence are active.

---

## 6. Validation checklist

### 6.1 URL and canonical checks

- [ ] Sitemap has 54 URLs after Phase 2.
- [ ] All sitemap URLs resolve.
- [ ] Every public page has exactly one canonical tag.
- [ ] No page is reachable at two canonical URLs.
- [ ] No root-level duplicate capability pages exist.
- [ ] No duplicate insight category hubs exist.
- [ ] Legacy redirects, if any, return 301 to a live target.

### 6.2 Metadata checks

- [ ] No duplicate title tags.
- [ ] No duplicate meta descriptions.
- [ ] No duplicate H1s within a page.
- [ ] Titles are near 50-60 characters.
- [ ] Descriptions are near 140-160 characters.
- [ ] Every page has Open Graph and Twitter metadata.
- [ ] Every page has a unique primary query recorded in the metadata matrix.

### 6.3 Content checks

- [ ] Homepage meets content depth target.
- [ ] All four product pages answer the six questions.
- [ ] Four new capability pages meet content depth and evidence requirements.
- [ ] Every commercial page has at least one first-party evidence link.
- [ ] Every product metric is date-stamped.
- [ ] No invented people, customers, logos, ratings, awards or metrics.
- [ ] No duplicated paragraphs across pages.
- [ ] No keyword stuffing or city-spam pages.
- [ ] Every new page passes the authority gate in `03`.

### 6.4 Internal linking checks

- [ ] Services hub links to all six capability pages.
- [ ] Homepage links to all four product pages.
- [ ] Each product page links to two capabilities and its case study where available.
- [ ] Each capability page links to two capabilities and one evidence page.
- [ ] Each new page receives at least one contextual link outside the hub.
- [ ] No orphan pages.
- [ ] External platform links appear contextually, not in a sitewide footer block.

### 6.5 Structured data checks

- [ ] Organization schema remains valid sitewide.
- [ ] WebSite schema remains on the homepage.
- [ ] `SoftwareApplication` schema on all four product pages matches visible facts.
- [ ] `Service` schema on all six capability pages references the Organization `@id`.
- [ ] `BreadcrumbList` is present on all non-home pages.
- [ ] `Article` schema is present on articles and case studies.
- [ ] JSON-LD parses without errors.
- [ ] No fake offers, ratings or reviews are marked up.

### 6.6 Accessibility and performance checks

- [ ] Keyboard navigation works on new and modified pages.
- [ ] Visible focus is preserved.
- [ ] Heading order is logical.
- [ ] Images have descriptive alt text.
- [ ] Reduced-motion preference is respected.
- [ ] Contrast meets WCAG 2.2 AA expectations.
- [ ] Core Web Vitals are preserved or improved.
- [ ] No new framework or build dependency was introduced.

---

## 7. Dependencies and risks

| Dependency or risk | Impact | Mitigation |
| --- | --- | --- |
| Unapproved product claims | High | Gate 0 approval; use only verified facts |
| Product screenshots unavailable | Medium | Do not invent imagery; use diagrams or omit |
| Capability offers are not truly distinct | High | Confirm commercial offers before writing; merge or defer a page if it would be thin |
| New pages cannibalise existing pages | High | Use the keyword map and boundary rules in `03` |
| Insight categories duplicate existing hubs | High | Enforce the mapping decision; do not create new hubs |
| Content depth becomes padding | Medium | Require evidence, examples and useful sections; no filler |
| New URLs are added before content is complete | High | Keep incomplete pages out of nav, sitemap and internal links |
| Search Console access is delayed | Medium | Publish valid work; capture baseline as soon as access exists |
| Owner availability for approvals | Medium | Batch approvals at Gate 0 and Gate 1 |

---

## 8. Definition of done

- [ ] Positioning is consistently product-engineering led.
- [ ] All four products have comparable homepage representation.
- [ ] All four product pages meet the six-question standard.
- [ ] Four new capability pages are live, distinct and internally linked.
- [ ] No duplicate capability or insight hub pages were created.
- [ ] All affected pages meet the authority gate.
- [ ] Metadata, breadcrumbs and structured data validate.
- [ ] Sitemap has 54 canonical URLs.
- [ ] Internal links resolve; no orphan pages.
- [ ] Search Console and analytics measurement are active.
- [ ] Owner has approved all factual claims.
