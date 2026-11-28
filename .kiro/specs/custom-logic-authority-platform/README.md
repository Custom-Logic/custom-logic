# Custom Logic Authority Platform — Development Plan

**Project:** Turn `customlogic.tech` into the parent technology company's authority website, with Tenders-SA, AI Tenders SA and PSiRA Security presented as products built and operated by the company.

**Document type:** Program plan expressed as a set of specifications.
**Status:** Approved for planning. Not yet implemented.
**Owner:** Custom Logic SA Pty Ltd.
**Supersedes / extends:** `.kiro/specs/website-expansion/` (adds product breadth, research, cross-domain strategy and a 90-day programme).

---

## 1. What this plan is

A multi-document development plan. Each document specifies one concern of the programme and is written so that a designer, writer, engineer or implementation agent can execute it without re-reading the others in full. Documents reference each other by number.

The plan is deliberately **architecture-first**. It defines positioning, requirements, information architecture, content, SEO and measurement before any code changes, so that the rebuild is not merely a visual redesign.

## 2. What this plan is not

- It is not the implementation. No routes, templates or copy are created by this plan.
- It does not authorise invented claims, team members, customers, logos, certifications, partnerships or metrics.
- It does not authorise manufacturing backlinks between the four domains. Cross-domain links are earned through genuine, contextual relevance only.

## 3. Core strategic distinction

> **Tenders-SA, AI Tenders SA and PSiRA Security are the company's proof of execution. Custom Logic is the authority behind that execution.**

Custom Logic must not become another tender website, another AI-tools website or another security-compliance website. It owns the corporate, engineering, research and innovation subject area. The products own their operational subject areas.

## 4. Document map

| # | Document | Purpose |
| --- | --- | --- |
| — | `README.md` | This index: scope, principles, document map, how to use |
| 01 | `01-strategy.md` | Positioning, capabilities, audiences, priorities, risks |
| 02 | `02-requirements.md` | Functional and non-functional requirements with acceptance criteria |
| 03 | `03-information-architecture.md` | Full sitemap, every route, navigation, content model, migrations |
| 04 | `04-design-and-experience.md` | Visual direction, tokens, components, motion, accessibility, performance |
| 05 | `05-content-strategy.md` | Content pillars, first 30 assets, editorial standards, authors |
| 06 | `06-seo-and-cross-domain.md` | Four-domain SEO architecture, linking rules, structured data, guardrails |
| 07 | `07-research-programme.md` | Custom Logic Research & Intelligence division |
| 08 | `08-measurement.md` | KPIs, analytics model, cross-domain attribution, review cadence |
| 09 | `09-delivery-roadmap.md` | 90-day phased roadmap, workstreams, gates, dependencies, risks |
| 10 | `10-implementation-prompt.md` | Repository-aware prompt to execute the plan in this codebase |
| 11 | `11-90-day-review.md` | Programme review, verification results, deferred items and next-quarter recommendations |

**Suggested reading order for implementers:** 01 → 03 → 02 → 05 → 06 → 04 → 09 → 10. Documents 07 and 08 can be read in parallel.

## 5. Guiding principles

1. **Authority behind execution.** Corporate site leads with engineering, research and product ownership, not with resale of the products' own subject matter.
2. **Evidence over adjectives.** Every claim is traceable to a product, screenshot, metric or source. Nothing is invented.
3. **Distinct search identities.** Four domains, four subject areas. No keyword cannibalisation.
4. **Useful before promotional.** The knowledge centre must stand on its own value to a reader who never buys anything.
5. **Contextual links, not link schemes.** Cross-domain links appear inside relevant content with descriptive anchors only.
6. **Static-first and dependency-free.** Preserve the existing Cloudflare Pages model unless a documented need justifies a change.
7. **Architecture before code.** No implementation slice begins before its route, content and SEO target are specified.

## 6. Scope boundaries

**In scope**

- `customlogic.tech` corporate site: positioning, architecture, design, content, SEO, analytics.
- Product landing pages and engineering case studies for the three products.
- An insights/research programme and its publication model.
- The cross-domain linking and SEO architecture between the four owned domains.
- A 90-day delivery programme and an implementation prompt.

**Out of scope**

- Rebuilding Tenders-SA, AI Tenders SA or PSiRA Security themselves.
- Purchasing backlinks, paid link networks or directory spam.
- Paid advertising strategy (may be referenced but not specified).
- Inventing metrics, biographies or partnerships.

## 7. Source alignment

This plan operationalises the strategic brief "Custom Logic as the parent technology company's authority website". It preserves the verified, time-bound proof already used on the site (Tenders-SA live, 2,000+ registered users as of September 2026) and does **not** replace it with unverified numbers.

Where the source brief lists the same destination twice (for example a top-level "Partners & Careers" and `/company/partners/`, `/company/careers/`), this plan chooses a single canonical location and records the decision in `03-information-architecture.md`.

## 8. How to use this plan

1. Read `01-strategy.md` and confirm the positioning and priority ranking.
2. Confirm the route decisions and migrations in `03-information-architecture.md`.
3. Validate the requirements and acceptance criteria in `02-requirements.md`.
4. Sequence work using `09-delivery-roadmap.md`.
5. Hand `10-implementation-prompt.md` to the implementation agent for each phase.
6. Report progress against `08-measurement.md`.

Each phase must be independently complete and publishable. Do not delay publication of a finished phase for optional content in a later phase.
