# Custom Logic Product Engineering Authority - Priority 4 Specification

**Project:** Strengthen `customlogic.tech` as the authority of the parent technology company and make the four owned products equal, credible evidence of product engineering capability.

**Document type:** Delta specification. It extends `.kiro/specs/custom-logic-authority-platform/` and does not replace the existing programme.

**Status:** Approved and implemented for Phases 1-2 on 28 November 2026. Phase 3 insight articles and ongoing measurement remain pending.

**Owner:** Custom Logic SA Pty Ltd.

**Analysis date:** 28 November 2026.

---

## 1. Purpose

This specification operationalises the Priority 4 brief: build the authority of the parent technology company.

It defines:

- the positioning the site must consistently express;
- how the four owned products are represented;
- the capability architecture, including four genuinely missing pages;
- how the recommended insight themes are mapped to existing hubs without duplicating them;
- the SEO, structured-data, internal-linking and authority standards every page must meet;
- page-level content briefs and an implementation sequence.

## 2. Core positioning

> **Custom Logic is a South African software product engineering company that builds, owns and operates intelligent platforms, data systems and workflow automation products for complex industries.**

Supporting message:

> We do not only deliver software projects. We take products from concept through development, launch and live operation. The four platforms we own are the evidence.

The site must not position Custom Logic primarily as a website builder, a generic digital agency, a tender company, or an AI-tools reseller.

## 3. Relationship to existing specifications

| Existing document | Relationship |
| --- | --- |
| `custom-logic-authority-platform/01-strategy.md` | The strategic objective and audiences remain valid. This specification sharpens the product-engineering positioning. |
| `custom-logic-authority-platform/02-requirements.md` | Requirements remain in force. This specification adds positioning, product-representation and capability-page requirements. |
| `custom-logic-authority-platform/03-information-architecture.md` | Existing live URLs are preserved. This specification replaces only the **unimplemented** planned service routes where the Priority 4 brief defines a stronger slug. |
| `custom-logic-authority-platform/05-content-strategy.md` | Editorial standards remain in force. This specification adds page-level briefs and authority gates. |
| `custom-logic-authority-platform/06-seo-and-cross-domain.md` | Keyword boundaries and cross-domain rules remain in force. |
| `website-expansion/` and `modern-clean-redesign/` | Historical implementation context; superseded where this specification is more specific. |

## 4. Decisions recorded

These decisions resolve conflicts between the recommended architecture in the brief and the current codebase.

| Decision | Choice | Reason |
| --- | --- | --- |
| Root-level capability URLs such as `/software-development` | **Do not create.** Keep `/services/software-development/`. | The page is live and indexed. A root-level copy would duplicate content and split equity. A 301 alias is optional, not a new page. |
| `/ai-development` | **Do not create.** Keep `/services/artificial-intelligence/`; its title already targets "AI development South Africa". | Same reason. The URL is live and indexed. |
| `/data-platforms`, `/business-automation`, `/enterprise-software`, `/cloud-engineering` | **Create under `/services/`** as `/services/data-platforms/`, `/services/business-automation/`, `/services/enterprise-software/`, `/services/cloud-engineering/`. | These capabilities do not yet have dedicated pages. Keeping them under the existing `/services/` hub preserves a single canonical architecture. |
| Unimplemented `/services/automation/` and `/services/data-intelligence/` from the earlier plan | **Superseded** by `/services/business-automation/` and `/services/data-platforms/`. | The new slugs describe the commercial offer more precisely. Neither old route is live, so no redirect is needed. |
| `/services/digital-transformation/` from the earlier plan | **Deferred.** Do not create until a distinct, evidence-backed offer exists. | A generic transformation page would overlap existing capability pages and invite thin content. |
| `/insights/ai-and-automation/`, `/insights/product-engineering/`, `/insights/industry-software/` | **Do not create new category hubs.** Map the themes to existing categories. | The existing six category hubs already cover these subjects. New hubs would duplicate content and create empty or cannibalising destinations. |
| `/about` | **Do not create.** Canonical is `/company/about/`. | Preserve existing equity and one canonical location. |
| Homepage product representation | **Update the existing section, do not create new product pages.** | All four product pages already exist; the gap is consistency, equal treatment and proof. |
| Product page structure | **Standardise all four existing product pages** around the six required questions. | The pages exist but do not all make audience, differentiation and Custom Logic relationship explicit in the same structure. |

## 5. Scope

### In scope

- Homepage positioning and owned-products section.
- Existing product pages for Tenders-SA, AI Tenders SA, PSiRA Security and UniLedger.
- Existing `/services/` hub and the two live capability pages.
- Four new capability pages: data platforms, business automation, enterprise software, cloud engineering.
- Company, engineering and insights cross-links that support the product-engineering position.
- Metadata, structured data, breadcrumbs, internal linking, sitemap and authority standards.
- Page-level content briefs and implementation tasks.

### Out of scope

- Rebuilding any product platform.
- Creating a new design system or framework.
- Creating duplicate root-level service pages or duplicate insight hubs.
- Inventing customers, testimonials, logos, ratings, certifications, partnerships or metrics.
- Manufacturing backlinks or creating location-spam pages.
- Writing final production copy in this session.

## 6. Document map

| # | Document | Purpose |
| --- | --- | --- |
| - | `README.md` | Scope, decisions, document map and guardrails |
| 01 | `01-current-state-audit.md` | Evidence-based audit of the existing site and true content gaps |
| 02 | `02-requirements.md` | Testable requirements and acceptance criteria |
| 03 | `03-architecture-seo-and-authority.md` | Route map, metadata matrix, schema, internal linking and authority standards |
| 04 | `04-content-briefs.md` | Page-by-page briefs for updates and new pages |
| 05 | `05-implementation-tasks.md` | Phased implementation plan and validation gates |

## 7. Non-negotiable guardrails

1. **No duplicate pages.** Reuse an existing URL when the intent already exists.
2. **No thin pages.** A new route appears only when it has a distinct search intent, original evidence and complete content.
3. **No unverified claims.** Product status, metrics and capabilities must be approved and date-stamped.
4. **No keyword stuffing.** Target queries appear naturally in titles, headings and body copy.
5. **No city-spam pages.** South Africa is the market context, not a template variable.
6. **No invented authority.** E-E-A-T signals come from real operating experience, named or approved authorship, original research and transparent evidence.
7. **No orphan pages.** Every new page is linked from its hub, sitemap and at least one contextual page.
8. **No content duplication between a product page and its case study.** The product page sells the outcome; the case study proves the engineering.
9. **No sitewide reciprocal footer blocks to the four external product domains.** External platform links stay contextual.
10. **Preserve the static, dependency-free Cloudflare deployment model.**

## 8. Definition of success

- The homepage immediately communicates software product engineering, not web design.
- All four products receive comparable, credible representation.
- The four missing capability pages exist, rank for distinct commercial queries and do not cannibalise each other.
- The recommended insight themes are covered by existing hubs with improved cross-linking, not duplicate hubs.
- Every page meets the authority gate in `03-architecture-seo-and-authority.md`.
- New and updated pages are indexed after deployment and begin earning impressions for their target queries.
