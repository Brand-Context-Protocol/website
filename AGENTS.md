# Brand Context Protocol Website

Public Astro site for `brandcontextprotocol.dev`, serving versioned specification pages (`src/pages/spec/v*.md`), JSON schemas (`public/schema/2.0/`), discovery pointers (`public/_redirects`, `public/llms.txt`), and the protocol's own BCP (`public/.well-known/`).
Read `README.md` (if present) and your host instructions before editing.

## Branch Flow (`main`-first)
- Branch from `origin/main` and open a PR to `main` (one branch per change; never push directly to `main`).

## Boundaries
- **Immutable published spec pages:** Never overwrite a published `src/pages/spec/v*.md` file unless `scripts/same-version-corrections.json` allowlists the exact `SPEC.md` `sha256` or `SPEC.md` bumps its `Version`.
- **Schema parity:** Keep `public/schema/2.0/*.json` byte-identical (`sha256`) to `Brand-Context-Protocol/spec` `schema/2.0/*.json`.
- **Current-version defaults:** Keep `public/_redirects` (`/spec` -> `/spec/v2.0.1/`) and `public/llms.txt` aligned with the active published spec version.
- **Self-BCP & neutrality:** Keep `public/.well-known/` valid (`npm run validate:bcp`) and preserve open-standard vendor neutrality. Never commit secrets or internal company details.

## Verification (Serial Only)
Run checks one command at a time from the repo root:

```bash
node --test --test-concurrency=1 scripts/sync-spec.test.mjs
npm run validate:bcp
npm run build
```
