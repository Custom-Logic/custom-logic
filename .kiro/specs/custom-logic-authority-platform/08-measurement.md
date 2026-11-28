# 08 — Measurement

**Status:** Specification. **Depends on:** `01`, `05`, `06`. **Informs:** `09`.

Do not measure success by indexed-page count or "domain authority" alone. Measure whether Custom Logic becomes a meaningful source of traffic, trust and commercial opportunity.

## 1. KPI framework

| Metric | Definition | What we want | Direction |
| --- | --- | --- | --- |
| Organic impressions | GSC impressions, all four domains | Increasing visibility | ↑ |
| Non-branded keywords | Queries excluding "custom logic" | Discovery beyond the company name | ↑ |
| Referring domains | Genuine, independent linking sites | Earned references | ↑ |
| Product referral traffic | Clicks from Custom Logic to the three product domains | Visitors moving to platforms | ↑ |
| Case-study engagement | Scroll/read engagement on `/work/*` | Evidence of commercial interest | ↑ |
| Contact enquiries | Qualified submissions via `/contact/` | Development and partnership leads | ↑ |
| Branded searches | Queries containing "Custom Logic" | Company recognition | ↑ |
| Indexed quality pages | Canonical, complete, indexed pages | Growing useful footprint | ↑ |
| Product conversions from referral | Registrations/customers attributed to Custom Logic | Downstream commercial impact | ↑ |

## 2. Domain-level tracking

- Verify and track each domain **separately** in Google Search Console:
  - `customlogic.tech`
  - `tenders-sa.org`
  - `aitenderssa.co.za`
  - `psirasecurity.co.za`
- Maintain a shared reporting view for the group while keeping per-domain data intact.
- Capture baseline metrics before launch (or at programme start) so 30/60/90-day comparisons are possible.

## 3. Analytics event taxonomy

Track meaningful actions, not page views alone:

| Event | Trigger |
| --- | --- |
| `product_case_study_opened` | Opens `/work/<slug>/` |
| `external_product_click` | Clicks a canonical product domain link |
| `service_selected` | Selects a service intent/CTA |
| `project_enquiry_started` | Begins the contact form |
| `project_enquiry_submitted` | Successful project enquiry |
| `partnership_enquiry_submitted` | Successful partnership enquiry |
| `enterprise_enquiry_submitted` | Successful enterprise product enquiry |
| `insight_to_product` | Article → product click |
| `insight_to_service` | Article → service click |
| `research_download` | Downloads a research report |
| `newsletter_signup` | If/when introduced |

Do **not** send form contents, personal information or confidential project descriptions to analytics.

## 4. Attribution

- Add UTM parameters on intentional outbound campaigns: `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`.
- Use cross-domain attribution/referrer tracking where the analytics provider supports it.
- Measure how many visitors discover a product through Custom Logic and go on to register or become customers.
- Capture landing page, referrer, campaign parameters and selected enquiry intent (privacy-respecting).

## 5. Reporting cadence

| Cadence | Report |
| --- | --- |
| Weekly | Traffic, enquiries, product referral clicks |
| Monthly | GSC impressions/clicks, non-branded keywords, referring domains, content performance |
| 30/60/90 days | Programme review against baseline and roadmap gates |
| Quarterly | Research citations, product conversions from referral, commercial pipeline |

## 6. Content performance review

- Identify strongest-performing clusters and expand them (Phase 4).
- Identify underperforming assets and improve, consolidate or retire them.
- Track which articles drive product and service clicks.
- Track which research earns external references.

## 7. Guardrails

- No PII in analytics.
- No fabricated metrics in reporting.
- Time-bound metrics always carry their date context.
- Distinguish correlation from attribution; be explicit about limits of cross-domain measurement.

## 8. Acceptance for this document

- [ ] KPI baseline captured before launch.
- [ ] GSC verified for all four domains.
- [x] Event taxonomy implemented and validated. `site.js` emits the taxonomy to `dataLayer`, `gtag` or `plausible` when present, and as a `cl:analytics` DOM event for local validation. Events cover external product clicks, case-study opens, insight-to-product/service, enquiry intents and research print/download.
- [ ] Cross-domain attribution configured. UTM discipline is documented; provider configuration pending.
- [ ] Reporting cadence agreed and owned.

**Implementation status (2026-11-28):** Event layer implemented with no PII captured. Remaining work requires external accounts and access: analytics provider keys, Search Console verification for all four domains, UTM tagging on intentional outbound campaigns, and a reporting owner.
