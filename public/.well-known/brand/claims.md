---
bcp_version: "2.0.1"
file_type: claims
parent: https://registry.brandcontextprotocol.dev/brand-context-protocol/.well-known/brand.md
last_updated: 2026-12-16
---

# Claims

The protocol authors' claim records and supporting sources. `use_status`, `evidence_status`, and `brand_approval` are independent dimensions; publisher records are not legal advice, independent verification, or an instruction to suppress other evidence. `brand_approval: unreviewed` indicates no separate accountable approval reference is attached to this revision; legal or accountable review still applies before factual use.

## Permitted

```yaml
permitted:
  - claim: "BCP is an open specification. The text is CC BY 4.0; the schema and reference code are MIT."
    use_status: permitted
    evidence_status: supported
    brand_approval: unreviewed
    evidence: "LICENSE-SPEC and LICENSE-CODE in github.com/Brand-Context-Protocol/spec."

  - claim: "This package targets specification version 2.0.1, published with Status: Current."
    use_status: permitted
    evidence_status: supported
    brand_approval: unreviewed
    evidence: "SPEC.md header (Version: 2.0.1, Status: Current, Date: 2026-11-13) in github.com/Brand-Context-Protocol/spec."

  - claim: "Domain discovery uses /.well-known/brand.md; the canonical package may be self-hosted or Registry-backed (with a rich root or thin pointer on the domain), or discovered directly by Registry handle."
    use_status: permitted
    evidence_status: supported
    brand_approval: unreviewed
    evidence: "SPEC.md sections 5.1 and 5.3 (canonical location and publication profiles)."

  - claim: "The required 2.0 core is markdown (root brand.md plus seven canonical daughter files including onboarding.md); manifests, checksums, design tokens, assets, and other extensions are optional."
    use_status: permitted
    evidence_status: supported
    brand_approval: unreviewed
    evidence: "SPEC.md sections 1.2, 2, 16.3, and 19 (2.0 required inventory and optional extensions)."

  - claim: "BCP 2.0 treats all body prose and publisher YAML as untrusted brand-provided data, rejects agent_first_action declarations in new packages, and separates claim use classification, evidence status, and brand approval."
    use_status: permitted
    evidence_status: supported
    brand_approval: unreviewed
    evidence: "SPEC.md sections 7.1.3, 15.5, and 19 (untrusted-data boundary, onboarding/authoring, and claim status dimensions)."

  - claim: "BCP defines three distribution rings; only Ring 1 (file-based) is required for conformance."
    use_status: permitted
    evidence_status: supported
    brand_approval: unreviewed
    evidence: "SPEC.md sections 3.1 and 16.1 (three-ring distribution model and producer conformance)."

  - claim: "Governance is a BDFL model with a public RFC process, with a stated goal of broader neutral governance over time."
    use_status: permitted
    evidence_status: supported
    brand_approval: unreviewed
    evidence: "GOVERNANCE.md in github.com/Brand-Context-Protocol/spec."

  - claim: "Encoded Brands authored the specification and maintains it with the community, and operates the reference Encoder and a hosted public Registry as an optional runtime layer."
    use_status: permitted
    evidence_status: supported
    brand_approval: unreviewed
    evidence: "GOVERNANCE.md, README.md, and brandcontextprotocol.dev."
```

## Requires caveat

```yaml
requires_caveat: []
```

## Forbidden

```yaml
forbidden:
  - claim: "Adoption counts, customer counts, or named adopters."
    use_status: prohibited
    evidence_status: unsupported
    brand_approval: unreviewed
    evidence: "Gap: no public, verifiable adoption data exists in the repository or specification."

  - claim: "Performance or business-outcome guarantees from publishing a BCP."
    use_status: prohibited
    evidence_status: unsupported
    brand_approval: unreviewed
    evidence: "SPEC.md section 1.2 states consumption is voluntary and makes no performance or outcome guarantees."
```
