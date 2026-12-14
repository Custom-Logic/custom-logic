# 01 — Page Audit

**Status:** Audit input for `02`, `03`, `04`, `05`.

**Audit date:** 14 December 2026.

---

## 1. Method

- **Route list:** all 64 URLs in `sitemap.xml`. A file-vs-sitemap and `seo-data.mjs`-vs-sitemap comparison found no missing routes and no orphan pages.
- **Word count:** visible text inside `<main>` after stripping `<script>`, `<style>`, HTML tags and entities. Counts include headings, card copy, metadata blocks and calls to action; prose-only totals are lower.
- **Manual review:** headings, section structure, copy, internal links, breadcrumbs, JSON-LD types and cross-page duplication were checked for every page.
- **Thresholds:** the page-type floors in `README.md` section 5.
- **Exclusions:** untracked development artefacts and `404.html` are not public canonical pages.
- **Limit:** no Search Console or analytics data was available. Search demand and performance are not assessed here.

## 2. Summary by section

| Section | Pages | Below floor | Severe (<300) | Notes |
| --- | ---: | ---: | ---: | --- |
| Home | 1 | 1 | 0 | Borderline: 952 words vs 1,200 floor |
| Company | 6 | 6 | 2 | All six below; partners and security severely thin |
| Solutions | 7 | 7 | 0 | Hub thin; six capability pages borderline at 935–968 words |
| Products | 5 | 5 | 0 | All four product pages 537–690 words vs 1,000 floor |
| Case Studies | 6 | 5 | 0 | Four older studies 380–512 words; UniLedger 2,297 words is the benchmark |
| Insights | 27 | 18 | 6 | Insights hub OK; all 7 category hubs thin; 11 legacy articles below floor |
| Resources & Research | 7 | 7 | 1 | Three hubs, three reports and citation guide all below floor |
| Engineering | 1 | 1 | 0 | 455 words for an authority page |
| Contact | 1 | 1 | 1 | Functional form, minimal guidance |
| Legal | 2 | 2 | 2 | Privacy 77 words; terms 94 words |
| Hosting | 1 | 0 | 0 | Meets functional offer intent (exempt) |
| **Total** | **64** | **53** | **12** | **46 clearly below floor; 7 borderline (home + six capability pages)** |

## 3. Benchmark pages (already at or above floor)

| URL | Words | Why it is the benchmark |
| --- | ---: | --- |
| `/work/uniledger/` | 2,297 | Concrete problem framing, scope boundaries, architecture diagram, step table, roles and operational detail |
| `/insights/tenders-sa-engineering/jv-suite-partner-matching-architecture/` | 2,074 | Technical depth tied to real engineering decisions |
| `/insights/tenders-sa-engineering/ai-tender-document-analysis-architecture/` | 1,984 | Architecture detail without exposing sensitive infrastructure |
| `/insights/software-engineering/custom-software-cost-south-africa/` | 1,939 | Decision-useful commercial investigation content |
| `/insights/software-engineering/uniledger-bank-statement-parsing-architecture/` | 1,801 | Concrete system design and implementation evidence |
| `/insights/software-engineering/software-development-company-south-africa/` | 1,626 | Evaluation guidance with checklists |
| `/insights/procurement-technology/tender-alerts-watchlist-south-africa/` | 1,577 | Practical, task-focused guidance |
| `/insights/software-engineering/vat-bookkeeping-workflow-south-africa/` | 1,449 | Workflow-level explanation with related product evidence |
| `/insights/digital-innovation/psira-compliance-checklist/` | 1,442 | Checklist format with concrete compliance steps |
| `/insights/` | 935 | Meets hub floor; remove phase-named hooks during cleanup |
| `/hosting/` | 530 | Exempt: concise affiliate offer page with disclosure and FAQ |

## 4. Full page inventory

### Home

| URL | Type | Words | Floor | Status | Issue |
| --- | --- | ---: | ---: | --- | --- |
| `/` | Home | 952 | 1,200 | Borderline | TC-11 |

### Company

| URL | Type | Words | Floor | Status | Issue |
| --- | --- | ---: | ---: | --- | --- |
| `/company/` | Hub | 452 | 800 | Below | TC-07 |
| `/company/about/` | Company | 590 | 800 | Below | TC-07 |
| `/company/approach/` | Company | 345 | 800 | Below | TC-07 |
| `/company/technology/` | Company | 315 | 800 | Below | TC-07 |
| `/company/security/` | Company | 285 | 800 | Severe | TC-07 |
| `/company/partners/` | Company | 217 | 600 | Severe | TC-07 |

### Solutions

| URL | Type | Words | Floor | Status | Issue |
| --- | --- | ---: | ---: | --- | --- |
| `/services/` | Hub | 439 | 600 | Below | TC-08 |
| `/services/software-development/` | Service | 968 | 1,200 | Borderline | TC-10 |
| `/services/artificial-intelligence/` | Service | 945 | 1,200 | Borderline | TC-10 |
| `/services/data-platforms/` | Service | 943 | 1,200 | Borderline | TC-10 |
| `/services/business-automation/` | Service | 946 | 1,200 | Borderline | TC-10 |
| `/services/enterprise-software/` | Service | 935 | 1,200 | Borderline | TC-10 |
| `/services/cloud-engineering/` | Service | 950 | 1,200 | Borderline | TC-10 |

### Products

| URL | Type | Words | Floor | Status | Issue |
| --- | --- | ---: | ---: | --- | --- |
| `/products/` | Hub | 374 | 600 | Below | TC-08 |
| `/products/tenders-sa/` | Product | 690 | 1,000 | Below | TC-09 |
| `/products/ai-tenders-sa/` | Product | 579 | 1,000 | Below | TC-09 |
| `/products/psira-security/` | Product | 537 | 1,000 | Below | TC-09 |
| `/products/uniledger/` | Product | 685 | 1,000 | Below | TC-09 |

### Case Studies

| URL | Type | Words | Floor | Status | Issue |
| --- | --- | ---: | ---: | --- | --- |
| `/work/` | Hub | 320 | 600 | Below | TC-08 |
| `/work/tenders-sa/` | Case study | 512 | 1,200 | Below | TC-03 |
| `/work/ai-tenders-sa/` | Case study | 439 | 1,200 | Below | TC-03 |
| `/work/psira-security/` | Case study | 380 | 1,200 | Below | TC-03 |
| `/work/procurement-data-pipeline/` | Case study | 427 | 1,200 | Below | TC-03 |
| `/work/uniledger/` | Case study | 2,297 | 1,200 | OK | — |

### Insights

| URL | Type | Words | Floor | Status | Issue |
| --- | --- | ---: | ---: | --- | --- |
| `/insights/` | Hub | 935 | 600 | OK | TC-14 (hook cleanup) |
| `/insights/artificial-intelligence/` | Category hub | 208 | 500 | Severe | TC-05 |
| `/insights/artificial-intelligence/ai-government-procurement-sa/` | Article | 638 | 1,200 | Below | TC-06 |
| `/insights/artificial-intelligence/document-workflows-human-review/` | Article | 520 | 1,200 | Below | TC-06 |
| `/insights/software-engineering/` | Category hub | 311 | 500 | Below | TC-05 |
| `/insights/software-engineering/uniledger-bank-statement-parsing-architecture/` | Article | 1,801 | 1,200 | OK | — |
| `/insights/software-engineering/scalable-saas-south-africa/` | Article | 517 | 1,200 | Below | TC-06 |
| `/insights/software-engineering/reliability-lessons-live-platform/` | Article | 494 | 1,200 | Below | TC-06 |
| `/insights/software-engineering/custom-software-cost-south-africa/` | Article | 1,939 | 1,200 | OK | — |
| `/insights/software-engineering/software-development-company-south-africa/` | Article | 1,626 | 1,200 | OK | — |
| `/insights/software-engineering/vat-bookkeeping-workflow-south-africa/` | Article | 1,449 | 1,200 | OK | — |
| `/insights/procurement-technology/` | Category hub | 259 | 500 | Severe | TC-05 |
| `/insights/procurement-technology/how-procurement-intelligence-works/` | Article | 540 | 1,200 | Below | TC-06 |
| `/insights/procurement-technology/preparing-returnable-documents/` | Article | 562 | 1,200 | Below | TC-06 |
| `/insights/procurement-technology/evaluating-procurement-intelligence-platform/` | Article | 590 | 1,200 | Below | TC-06 |
| `/insights/procurement-technology/tender-alerts-watchlist-south-africa/` | Article | 1,577 | 1,200 | OK | — |
| `/insights/business-automation/` | Category hub | 149 | 500 | Severe | TC-05 |
| `/insights/business-automation/automating-compliance-checks/` | Article | 558 | 1,200 | Below | TC-06 |
| `/insights/data-intelligence/` | Category hub | 173 | 500 | Severe | TC-05 |
| `/insights/data-intelligence/public-procurement-data-intelligence/` | Article | 528 | 1,200 | Below | TC-06 |
| `/insights/data-intelligence/data-quality-checks-procurement/` | Article | 519 | 1,200 | Below | TC-06 |
| `/insights/digital-innovation/` | Category hub | 131 | 500 | Severe | TC-05 |
| `/insights/digital-innovation/security-workforce-compliance/` | Article | 520 | 1,200 | Below | TC-06 |
| `/insights/digital-innovation/psira-compliance-checklist/` | Article | 1,442 | 1,200 | OK | — |
| `/insights/tenders-sa-engineering/` | Category hub | 213 | 500 | Severe | TC-05 |
| `/insights/tenders-sa-engineering/ai-tender-document-analysis-architecture/` | Article | 1,984 | 1,200 | OK | — |
| `/insights/tenders-sa-engineering/jv-suite-partner-matching-architecture/` | Article | 2,074 | 1,200 | OK | — |

### Resources & Research

| URL | Type | Words | Floor | Status | Issue |
| --- | --- | ---: | ---: | --- | --- |
| `/resources/` | Hub | 319 | 600 | Below | TC-08 |
| `/resources/guides/` | Hub | 373 | 600 | Below | TC-08 |
| `/resources/research/` | Hub | 303 | 600 | Below | TC-08 |
| `/resources/research/digital-public-procurement-sa/` | Research report | 590 | 1,500 | Below | TC-04 |
| `/resources/research/ai-business-operations-sa/` | Research report | 527 | 1,500 | Below | TC-04 |
| `/resources/research/security-compliance-infrastructure-sa/` | Research report | 487 | 1,500 | Below | TC-04 |
| `/resources/research/citation/` | Utility | 221 | 400 | Severe | TC-13 |

### Engineering, Contact, Legal, Hosting

| URL | Type | Words | Floor | Status | Issue |
| --- | --- | ---: | ---: | --- | --- |
| `/engineering/` | Engineering | 455 | 800 | Below | TC-12 |
| `/contact/` | Contact | 116 | 400 | Severe | TC-02 |
| `/privacy/` | Legal | 77 | Completeness | Severe | TC-01 |
| `/terms/` | Legal | 94 | Completeness | Severe | TC-01 |
| `/hosting/` | Offer | 530 | Exempt | OK | — |

## 5. Qualitative findings behind the numbers

1. **Case-study template compression.** Four case studies use seven required headings (`1. The problem` to `7. Lessons learned`) but average 64–73 words per section. Only UniLedger shows concrete system flow, scope boundaries and a diagram.
2. **Research reports are closer to research briefs.** Each report has an abstract, method, five short findings, limitations and a source list, but 487–590 words is too little evidence for the "original research" positioning and `Report` schema. Source lists lack full citations/links and there is no detailed method discussion.
3. **Category hubs list articles rather than frame a subject.** The seven hubs are 131–311 words and mostly card grids. Several contain two overlapping introductions under `data-hub-intro="phase6"` and `data-hub-intro2="phase9"`.
4. **Two content generations coexist.** Eight new articles (1,442–2,074 words) sit beside eleven older articles (494–638 words) on the same topics. The older articles have generic two-paragraph sections and a shared author line; the gap is visible to readers and crawlers.
5. **Company pages are assertions without operating detail.** Approach has four short stage cards, technology has six short discipline cards, security has six principle cards and partners has four partnership cards. None explains inputs, outputs, roles, cadence, controls or realistic fit in enough depth.
6. **Product pages meet the six-question structure but not evaluation depth.** They range 537–690 words; buyers cannot easily see use cases, boundaries, access/pricing path, implementation/onboarding, data handling or visible FAQs.
7. **Hubs are orientation-light.** `/products/`, `/services/`, `/work/`, `/resources/`, `/resources/guides/` and `/resources/research/` repeat intros or list cards without enough guidance on how to choose, what evidence exists or what to read first.
8. **Trust and legal pages are incomplete.** Privacy omits the data categories, lawful basis, retention, third parties/processors, cookies/analytics, data-subject rights and complaints path expected under POPIA. Terms omit acceptable use, disclaimers/limitation, changes, governing law and full external-service treatment.
9. **Contact is a bare form.** It has no response expectations, what-happens-next steps, alternative channels, FAQ or privacy link, and relies on generic help text.
10. **Metadata/schema consistency is good but inventory is stale.** All 64 pages have unique titles, descriptions, canonicals, H1s, breadcrumbs and sensible schema types; no broken internal links were found. However `seo-keyword-map.md` still states a scope of 55 pages and omits the newer articles and services, and capability/product/case pages do not use `FAQPage` where visible FAQs exist.
11. **Capability pages are structurally solid.** The six service pages are 935–968 words with problem, deliverables, approach, evidence, boundaries and a visible FAQ. They are borderline rather than thin; expansion should deepen specifics, not pad.
12. **Hosting is intentionally concise.** Its 530 words cover the offer, steps, caveats, FAQ and disclosure; it is exempt from the depth programme.
