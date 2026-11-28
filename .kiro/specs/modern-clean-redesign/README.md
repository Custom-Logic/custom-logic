# Modern Clean Redesign — Specifications

**Project:** Redesign `customlogic.tech` to be visibly modern and clean, and to clearly position Custom Logic as a technology company delivering software development projects and artificial intelligence work.

**Status:** Specification. Not yet implemented.
**Owner:** Custom Logic SA Pty Ltd.
**Supersedes:** The visual direction in `../custom-logic-authority-platform/04-design-and-experience.md` where the two conflict (dark-first canvas, 20px radius, oversized display type). This redesign retains that document's accessibility, performance, content-integrity and evidence rules, and preserves the architecture and SEO rules in `03` and `06` of the authority-platform suite.

---

## 1. Why this redesign

The current site is credible but visually heavier than it needs to be: a dark-first canvas, very large display type, lime/teal/blue competing accents, blurred glows and a decorative system map. It reads as "editorial technology" rather than "modern software and AI company".

This redesign makes the site cleaner, calmer and more current while sharpening the two things the company most wants to be known for:

1. **Software development projects** — building web apps, platforms, APIs, business systems and integrations.
2. **Artificial intelligence** — applied AI, document intelligence, assistants, agents and automation.

## 2. Document map

| Document | Purpose |
| --- | --- |
| `README.md` | Scope, decisions and document map (this file) |
| `requirements.md` | Goals, non-goals and testable requirements |
| `design.md` | Visual system, tokens, layouts, components and page direction |
| `tasks.md` | Phased implementation and QA plan |

## 3. Core decisions

| Decision | Choice |
| --- | --- |
| Visual mood | Clean, modern, calm, confident, technical |
| Canvas | Light-first; warm ivory/white canvas, black or dark-green anchor bands |
| Palette | Gold, Dark Green, Green and Black, used with discipline; no off-palette accents |
| Typography | Inter for UI/body; DM Mono for small technical labels; retire Manrope unless brand continuity is explicitly preferred |
| Display scale | Reduced; confident but not oversized |
| Surfaces | Flat cards, 1px borders, 12px radius, subtle shadows only |
| Effects | No neon glows, blurred gradients, rotated cards or busy backgrounds |
| Hero visual | A clean software + AI capability panel, not a decorative glow map |
| AI | A first-class section, service page and case-study/research link |
| Software development | A first-class section and service page |
| Deployment | Keep the existing dependency-free static site on the `custom-logic` Worker |

## 4. Scope

**In scope**

- Visual redesign of all public pages.
- Design tokens, typography, spacing, surfaces, buttons, cards and navigation.
- Homepage restructure with explicit software-development and AI sections.
- New or expanded `/services/software-development/` and `/services/artificial-intelligence/` pages (priority), plus the other solution pages if included in the implementation slice.
- Content and positioning updates that make software development and AI explicit.
- Accessibility, performance and responsive quality.
- SEO-preserving changes.

**Out of scope**

- New brand name, logo redesign or new product names.
- Rebuilding Tenders-SA, AI Tenders SA or PSiRA Security.
- Inventing clients, testimonials, certifications, metrics or screenshots.
- Changing the Worker/static deployment model or introducing a framework/CMS.
- Rewriting research content.

## 5. How to use these specifications

1. Read `requirements.md` for the testable outcomes.
2. Use `design.md` as the visual and component source of truth.
3. Execute `tasks.md` in phases.
4. Preserve the route architecture in `../custom-logic-authority-platform/03-information-architecture.md` and the SEO rules in `06`.
5. Do not publish claims or imagery that are not approved.
