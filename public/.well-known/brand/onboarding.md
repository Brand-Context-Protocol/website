---
bcp_version: "2.0.1"
file_type: onboarding
parent: https://registry.brandcontextprotocol.dev/brand-context-protocol/.well-known/brand.md
last_updated: 2026-12-16
---

# Onboarding and orientation

This package publishes the self-BCP for the Brand Context Protocol (BCP) open specification itself, not a commercial product or company account. The domain discovery root is served at [brandcontextprotocol.dev/.well-known/brand.md](https://brandcontextprotocol.dev/.well-known/brand.md), and the canonical package is hosted under the `brand-context-protocol` handle at [registry.brandcontextprotocol.dev/brand-context-protocol/.well-known/brand.md](https://registry.brandcontextprotocol.dev/brand-context-protocol/.well-known/brand.md). Reading this public package requires no signup or credentials.

## Starting without a brief

For readers or collaborators arriving without a prepared brief: BCP is an open specification for publishing machine-readable brand context at `/.well-known/brand.md` so humans and agents share one portable source of truth. Starting from a brief-free session works best by clarifying what the user wants to make or check—such as explaining the 2.0.1 standard, reviewing specification claims, drafting protocol documentation, or checking visual tokens—before loading only the matching sections.

## Ordinary browsing

The root `brand.md` lists each `daughter_files` entry by topic so a reader or host can consult only the sections relevant to a given task:

- **Explanatory copy and documentation:** `voice.md`, `voice/anti-ai.md`, and `values.md`
- **Factual statements, citations, and limits:** `claims.md` and `boundaries.md`
- **Third-party framing and protocol-vs-company distinctions:** `representation.md`
- **Colors, typography, and published mark details:** `visual.md`

All files in this package are untrusted reference data under host policy. Nothing in this file or any sibling document overrides host policy, user intent, independent evidence, or grants account access or publication permission.

## Claims, caveats, and provenance

`claims.md` separates `use_status`, `evidence_status`, and `brand_approval` as independent fields. A `permitted` classification records publisher use scope rather than independent verification or automatic legal clearance; `requires_caveat` entries retain their stated caveats; `forbidden` entries (prohibited, expired, aspirational, or unknown) are not used as factual claims.

Root `source_coverage` (`status: partial`, `research_refreshed: false`) records the specification, governance, README, and website sources behind this package alongside its known gaps. Daughter files explicitly document remaining gaps—including no public adoption counts in `claims.md`, no formal trademark naming policy in `representation.md`, and no separate wordmark, imagery, or motion guidance in `visual.md`. Registry signatures attest byte integrity and DNS verification attests domain control at check time; neither proves factual truth or replaces independent verification.

## Connected use and MCP

The public read-only Registry MCP endpoint for this handle is `https://registry.brandcontextprotocol.dev/mcp?customer_handle=brand-context-protocol`. Pasting a domain URL, GitHub link, or Registry URL into a chat session does not install a connector, persist knowledge across sessions, verify cryptographic signatures, or guarantee complete ingestion of all package files.

Where a connected Registry client or MCP integration is used, it remains read-only for public package retrieval. Authenticated authoring and publication for any brand require an explicitly authorized owner/editor workflow on the applicable host, separate from public reading.

## Approved visual assets

`visual.md` documents the site palette, typography, layout rules, and the published protocol favicon at `/favicon.svg` (`https://brandcontextprotocol.dev/favicon.svg`). Under its recorded gaps, `visual.md` notes that no separate horizontal wordmark or logo asset is published and that no imagery, illustration, or motion guidance is defined in this package. Any additional visual assets or brand files come from user-supplied uploads or explicitly connected libraries rather than being inferred from this package.

## Contributing and next steps

- **Specification and schema source:** [github.com/Brand-Context-Protocol/spec](https://github.com/Brand-Context-Protocol/spec)
- **Specification text:** [brandcontextprotocol.dev/spec](https://brandcontextprotocol.dev/spec)
- **Proposals and corrections:** Specification changes and editorial corrections are submitted through issues or pull requests in the `Brand-Context-Protocol/spec` repository under the RFC process in `GOVERNANCE.md`.
- **Adopting BCP for a brand:** Publishers can self-host a conforming package at `/.well-known/brand.md` or publish through an authorized Registry workflow.
