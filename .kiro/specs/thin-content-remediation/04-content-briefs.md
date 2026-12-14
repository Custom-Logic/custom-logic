# 04 — Page Content Briefs

**Status:** Specification briefs. **Depends on:** `01-page-audit.md`, `02-requirements.md`, `03-issue-specifications.md`. **Execution:** `05-implementation-plan.md`.

These are briefs, not final copy. Every brief lists the floor, what the page must cover, evidence inputs and required links. Copy must stay within existing positioning and guardrails: no invented claims, metrics, people, customers, partners or certifications.

---

## 1. Homepage

### `/` — floor 1,200 · issue TC-11
- **Purpose:** Explain software product engineering, prove it with four owned platforms and show how to start a conversation.
- **Must cover:** existing positioning; the four-product evidence index; what product engineering means in practice; six capabilities with links; a concise "how we work" summary; who fits and who does not; proof map to case studies, engineering and research; three next-step routes (build a product, enterprise/platform access, partnership).
- **Evidence inputs:** approved engagement/fit statements; existing product facts.
- **Links:** `/products/`, `/work/`, `/services/`, `/engineering/`, `/resources/research/`, `/company/approach/`, `/contact/` intents.
- **Avoid:** repeating full hub intros or listing unverifiable metrics.

---

## 2. Company pages (TC-07)

### `/company/` — floor 800
- **Must cover:** operating model; how owned products and client engagements relate; evidence map (products, case studies, engineering, research); company facts; ways to engage.
- **Links:** all company children, products, work, services, contact.
- **Avoid:** phase hooks; generic "about us" filler.

### `/company/about/` — floor 800
- **Must cover:** verified founding/operating story; ownership and product operation model; principles; legal and operating context (registration 2024/853353/07, South Africa); editorial/how writing is produced; how the company works in public (use existing README/GitHub facts only if approved).
- **Evidence inputs:** owner-approved founder/company facts and bio if published.
- **Avoid:** invented biographies, team members or history.

### `/company/approach/` — floor 800
- **Must cover:** four stages (Understand, Shape, Build, Improve) each with inputs, activities, outputs/artefacts, decision gates and client involvement; engagement models (full product build, phased system, improve existing platform); discovery-to-operation lifecycle; what happens after launch; one product-backed example (Tenders-SA or UniLedger).
- **Evidence inputs:** approved delivery method and engagement terms.
- **Links:** `/services/`, `/work/`, `/contact/?intent=build-product`.

### `/company/technology/` — floor 800
- **Must cover:** how technology is chosen for operations; confirmed stack across languages/frameworks/platforms (TypeScript, Python, PHP, HTML/CSS, Astro, React/Next.js, FastAPI, Cloudflare Workers, D1, REST APIs, WordPress — confirm current use); architecture patterns; data/search/document/AI practice; security and non-disclosure boundaries; production operations.
- **Evidence inputs:** owner confirmation of current stack and shared practices.
- **Links:** `/engineering/`, product case studies, `/company/security/`.

### `/company/security/` — floor 800
- **Must cover:** practical controls for access/least privilege, data minimisation, secure defaults, monitoring/recovery, privacy by design and responsible disclosure; how these show up in products; POPIA-supporting practices without claiming certification; what is explicitly not claimed; how to report a concern.
- **Evidence inputs:** owner-approved actual practices; disclosure contact/process.
- **Links:** `/privacy/`, `/contact/`, `/engineering/`, product pages.
- **Avoid:** ISO/SOC 2 or other certification claims; security architecture that increases risk.

### `/company/partners/` — floor 600
- **Must cover:** partnership types (technology integration, distribution/resale, joint delivery, enterprise collaboration) with fit criteria, what each side brings, commercial/operating models; qualification and process; confidentiality; what is not offered; how to start.
- **Evidence inputs:** approved partnership terms and fit criteria.
- **Links:** `/contact/?intent=partnership`, products, services.
- **Avoid:** invented partner names or logos.

---

## 3. Solutions hub and capability pages (TC-08, TC-10)

### `/services/` — floor 600
- **Must cover:** how to choose among six capabilities, difference boundaries, what a first engagement looks like, how proof links to products/case studies/engineering, next steps.
- **Avoid:** duplicated phase6/phase9 intros.

### Shared capability-page pattern (each floor 1,200; currently ~935–968)
Add per capability: two concrete buyer scenarios; specific deliverables/artefacts; engagement models; success measures; out-of-scope boundaries; evidence links; capability-specific FAQ (keep visible; add `FAQPage` schema only if implemented).

| Route | Capability-specific deep-dive additions |
| --- | --- |
| `/services/software-development/` | New platform vs improving legacy vs multi-release delivery; release/handover artefacts; how estimates are shaped; product examples (Tenders-SA, UniLedger). |
| `/services/artificial-intelligence/` | Document intelligence pipeline stages; grounding/review design; when not to use AI; evaluation criteria; AI Tenders SA evidence. |
| `/services/data-platforms/` | Ingestion/normalisation/search/reporting stages; data quality checks; provenance; Tenders-SA data pipeline evidence. |
| `/services/business-automation/` | Process selection, approvals/exceptions, integrations, audit trail; automation vs AI boundary; compliance workflow examples. |
| `/services/enterprise-software/` | Integration-heavy systems, permissions/governance, legacy connections, phased migration; when enterprise differs from software development. |
| `/services/cloud-engineering/` | Deployment, monitoring, recovery, cost/observability, operations handover; live product operational examples. |

---

## 4. Products hub and product pages (TC-08, TC-09)

### `/products/` — floor 600
- **Must cover:** how to compare the four products by problem, audience, status and primary workflow; how product ownership informs client work; what "live" means; proof map to case studies/platforms; enterprise/partnership route.
- **Avoid:** phase hooks and repeated intro paragraphs.

### Shared product-page pattern (each floor 1,000; six-question standard)
Keep what it does, problem, audience, differentiation, Custom Logic relationship and where the platform is. Add concrete workflow scenarios, fit/non-fit boundaries, onboarding/first-use path, data handling/permissions summary, approved access/commercial path, visible FAQ and links (case study, platform, capability, related insight).

| Route | Product-specific brief |
| --- | --- |
| `/products/tenders-sa/` | Discovery-to-response workflow; authoritative OCPO/OCDS data; readiness/application; human-review AI; supplier and procurement-team use cases; approved access/subscription path; link to Tenders-SA case study and engineering deep dives. |
| `/products/ai-tenders-sa/` | Tender document analysis, readiness checks, returnable tools; grounding and human review; supplier bid-team use cases; relationship to Tenders-SA; approved access path; case study link. |
| `/products/psira-security/` | Personnel records, verification, compliance management and tender readiness; security-company use cases; privacy/access controls; relationship to PSiRA research and compliance guide; approved access path. |
| `/products/uniledger/` | Bank statement import (five SA banks), clean books, VAT schedules, review/approvals, accountant collaboration; business/accountant use cases; scope boundaries (not full accounting/payroll/VAT201); approved access path; link to UniLedger case study. |

---

## 5. Case studies and work hub (TC-03, TC-08)

### `/work/` — floor 600
- **Must cover:** how to read a case study; evidence standard (what is verified vs omitted); map of studies to products and supporting technical material; why results are stated honestly; next step.
- **Avoid:** phase hooks.

### Shared case-study pattern (each floor 1,200; keep seven-part frame)
Deepen each of: problem/users; engineering challenge/constraints; architecture/approach with flow/table/diagram; technologies and rationale; implementation sequence and scope/exclusions; results/outcomes (or explicit no-metrics statement); lessons. Add "what is deliberately private" note. Do not duplicate product-page copy.

| Route | Case-study-specific brief and evidence inputs |
| --- | --- |
| `/work/tenders-sa/` | End-to-end platform architecture (ingestion, search, document processing, accounts/permissions, subscriptions, notifications); approved scale facts only (2,000+ users Sep 2026); operating/lesson detail. Evidence: approved Tenders-SA architecture facts, metrics, redaction review. |
| `/work/ai-tenders-sa/` | Document-analysis workflow with deterministic extraction + grounded AI + human review; scope boundaries; readiness/returnable preparation flow; lessons on trust/grounding. Evidence: approved AI product architecture and feature facts. |
| `/work/psira-security/` | Compliance record model, verification lifecycle, evidence assembly, access control/privacy; public regulatory context; lessons on traceability. Evidence: approved product flow, security/privacy constraints. |
| `/work/procurement-data-pipeline/` | Stage-by-stage pipeline table/flow (ingestion, validation, normalisation, storage, search, intelligence); data quality/reprocessing detail; freshness/duplicate handling; Tenders-SA evidence. Evidence: approved pipeline architecture facts. |

---

## 6. Insight category hubs (TC-05)

### Shared hub pattern (each floor 500; currently 131–311)
One coherent intro covering scope, South African relevance, audience, key questions; "start here" reading path; curated article cards; connection to relevant product/capability/research; remove phase hooks and overlapping intros.

| Hub | Category-specific focus | Related links |
| --- | --- | --- |
| `/insights/artificial-intelligence/` | Grounding, human review, document intelligence; current articles (2); link AI capability, AI Tenders SA, document workflow insight. |
| `/insights/software-engineering/` | Production engineering, architecture, reliability, cost/selection; current 6 articles; link Engineering, software development, products/case studies. |
| `/insights/procurement-technology/` | Digital procurement, tender data, returnables, platform evaluation, alerts; current 4 articles; link Tenders-SA, procurement data pipeline, procurement capability evidence. |
| `/insights/business-automation/` | Safe automation, evidence/approval flows; only 1 article now — add framing and plan more; link business automation capability, PSiRA/UniLedger examples. |
| `/insights/data-intelligence/` | Public data, normalisation, quality; current 2 articles; link data platforms, Tenders-SA, research. |
| `/insights/digital-innovation/` | Regulated industries, compliance/workforce systems; current 2 articles; link PSiRA Security, research report. |
| `/insights/tenders-sa-engineering/` | Platform deep dives; current 2 articles plus supporting work/insights; link engineering, Tenders-SA. |

---

## 7. Legacy insight articles (TC-06)

Shared requirements: ≥1,200 words; preserve URL/H1 intent; topic-specific examples/checklists/tables; improved specific references; update date; link product/capability and related articles; no copies from newer articles.

| Route | Brief and evidence inputs |
| --- | --- |
| `/insights/artificial-intelligence/ai-government-procurement-sa/` | Procurement lifecycle where AI helps/risk arises; risk/control table; grounded implementation and human-review workflow; South African adoption path; sources. Evidence: public procurement context + approved product practice. |
| `/insights/artificial-intelligence/document-workflows-human-review/` | Extraction→interpretation separation; review queue design; failure modes; acceptance/confidence rules; worked example; implementation checklist. Evidence: AI Tenders SA/Tenders-SA approved workflow facts. |
| `/insights/software-engineering/scalable-saas-south-africa/` | SA constraints (connectivity/cost/payments/support); architecture decision table; scaling stages; anti-patterns; observability/cost; product-backed example. Evidence: approved stack/architecture facts. |
| `/insights/software-engineering/reliability-lessons-live-platform/` | Observability/freshness, data-quality checks, recovery/backfill, notification reliability; incident-lesson framing only with approved facts; checklist. Evidence: approved Tenders-SA reliability practices. |
| `/insights/procurement-technology/how-procurement-intelligence-works/` | Data vs intelligence; four-layer detail; OCPO/OCDS provenance; search/readiness; evaluation metrics; limitations; Tenders-SA example. Evidence: approved pipeline/product facts. |
| `/insights/procurement-technology/preparing-returnable-documents/` | Returnable categories; checklist table; roles/responsibilities; common rejection risks; document-AI assistance/human review; pack assembly and QA. Evidence: approved AI Tenders SA workflow; careful statutory wording. |
| `/insights/procurement-technology/evaluating-procurement-intelligence-platform/` | Scoring rubric/table; demo test scripts; data provenance/freshness questions; readiness vs discovery; AI claim interrogation; commercial/support checks; red flags. Evidence: approved evaluation criteria. |
| `/insights/business-automation/automating-compliance-checks/` | Automation fit matrix; evidence trail; exception handling; data-quality constraint; staged rollout; metrics; product examples. Evidence: approved compliance/PsiRA workflow facts. |
| `/insights/data-intelligence/public-procurement-data-intelligence/` | Data model/normalisation/entity resolution; coverage/context; privacy/responsible use; decision workflow; worked example. Evidence: approved Tenders-SA data facts. |
| `/insights/data-intelligence/data-quality-checks-procurement/` | Six checks explained with purpose/threshold/response; failure handling; dashboard visibility; backfill/reprocessing; examples. Evidence: approved pipeline quality practices. |
| `/insights/digital-innovation/security-workforce-compliance/` | Compliance evidence chain; roles/records/verification lifecycle; privacy/access; tender-readiness mapping; checklist; product/research links. Evidence: approved PSiRA Security facts and public regulatory summary. |

---

## 8. Research reports and citation guide (TC-04, TC-13)

### Shared report pattern (each floor 1,500)
Executive summary → research question/scope/audience → detailed method/evidence status → expanded findings with supporting analysis and at least one structured table/framework where useful → implications/recommendations → limitations → specific full references → citation block.

| Route | Report-specific brief and evidence inputs |
| --- | --- |
| `/resources/research/digital-public-procurement-sa/` | Deepen fragmentation, SME barriers, early AI adoption, transparency/data quality, workflow-integration opportunity; add verified public references and OCPO/OCDS context. Evidence: research lead source pack + verified public sources; no unverified market statistics. |
| `/resources/research/ai-business-operations-sa/` | Deepen document-heavy entry points, grounded assistance vs autonomy, compliance evidence, data quality, trust/skills constraints; add use-case/evidence table and named sources. Evidence: research lead source pack; only approved product examples. |
| `/resources/research/security-compliance-infrastructure-sa/` | Deepen records fragmentation, traceability, compliance/tender overlap, privacy/design, human judgement; cite specific regulatory/public sources; add evidence/role framework. Evidence: research lead source pack; regulatory references. |

### `/resources/research/citation/` — floor 400
- **Must cover:** plain, APA-style and in-text formats for all three reports; reuse/attribution rules; limitations caveat; corrections process; figures/data guidance; contact; links to reports.
- **Evidence inputs:** final report titles, dates, URLs.

---

## 9. Remaining hubs (TC-08)

| Route | Floor | Brief |
| --- | ---: | --- |
| `/resources/` | 600 | Explain the resource system: guides vs research vs engineering; how to choose; editorial/evidence standards; start here; links to all three subsections. Remove phase hooks. |
| `/resources/guides/` | 600 | Explain task-first guide series, how items connect, suggested sequences by role/task, evidence standard, links to research/insights; remove phase hooks. |
| `/resources/research/` | 600 | Explain research programme, method standards, evidence status, how to cite, current report map, contact for research questions; remove phase hooks and overlapping intros. |

---

## 10. Engineering, contact, legal (TC-12, TC-02, TC-01)

### `/engineering/` — floor 800
- **Must cover:** production engineering practices (data quality, observability/recovery, permissions, document processing, AI human review, integration); how practices appear in live products; public repositories and founder GitHub record (existing site facts only); technical reading map.
- **Evidence inputs:** approved engineering practices; existing public repo facts.
- **Links:** `/services/`, `/work/`, `/company/technology/`, deep-dive articles.

### `/contact/` — floor 400
- **Must cover:** who the page is for by enquiry intent; helpful details to include; what happens next and response expectations; approved direct channels; privacy notice link; visible FAQ; routing guidance for product support vs new projects vs partnerships.
- **Evidence inputs:** monitored channels; approved response commitment; routing rules.
- **Keep:** existing accessible form, validation and intent values.

### `/privacy/` — completeness (owner approval)
- **Must cover:** controller identity/contact; data collected; purposes/lawful basis; cookies/analytics only if deployed; sharing/operators; cross-border transfer; retention; security; data-subject rights and exercise route; children; Information Regulator complaint route; changes; last updated.
- **Evidence inputs:** actual data-processing and deployed-services inventory; owner approval.

### `/terms/` — completeness (owner approval)
- **Must cover:** acceptance; permitted use; IP; product/external links (include all four products); disclaimers; limitation of liability; user communications; changes; severability; governing law; contact.
- **Evidence inputs:** owner approval.
