# AGENTS.md

## Repository scope

This repository is the source for customlogic.tech. It is a static site deployed as a Cloudflare Worker with static assets.

## Cross-repository access

- You may read other repositories on this machine for context, verification or reference.
- You must never write to another repository. Do not edit, create, move, rename or delete files outside this repository. Approval to work in another repository will not be granted.
- If a change is needed in another repository, do not edit it. Ask for approval to write a self-contained prompt in this repository, then create that prompt so the user can run it in the target repository. Report the target repository, files and intended change.

## Commands

- `npm run check` runs typecheck and tests.
- `npm run build` regenerates SEO heads and OG assets.
- `npm run deploy` deploys the Cloudflare Worker.
