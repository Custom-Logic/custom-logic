# Custom Logic

The public site for [Custom Logic](https://customlogic.tech/), a software company building focused digital products, business systems and automation.

## Deployment

The site is a dependency-free static site deployed as a Cloudflare Worker with static assets.

- Worker name: `custom-logic`
- Live domain: `customlogic.tech` (Workers Custom Domain, declared in `wrangler.toml`)
- Configuration: `wrangler.toml` (assets directory `.`)
- Upload exclusions: `.assetsignore` (keeps tooling, docs and development artefacts out of the upload)
- Redirects: `_redirects` is processed by Workers static assets
- Deploy command: `wrangler deploy`

The `custom-logic` Worker now serves `customlogic.tech` directly. The `workers.dev` URL is disabled by default; set `workers_dev = true` in `wrangler.toml` if a preview URL is required.

Custom Logic is presented as the parent technology company behind three products: [Tenders-SA](https://www.tenders-sa.org/), [AI Tenders SA](https://aitenderssa.co.za/) and [PSiRA Security](https://psirasecurity.co.za/). The development plan and specifications live in `.kiro/specs/custom-logic-authority-platform/`.
