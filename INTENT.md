# Intent

Project status: Active (repostatus.org), as of 2026-12-10.

## Status

Knowledge-as-Code is an internal-first open utility maintained by PAICE.work PBC. It is used inside the PAICE and Snap Synapse portfolios and published under MIT so others can inspect, reuse, and improve it.

The project is not pursuing broad developer mindshare as an end in itself. Public adoption is useful when it demonstrates that the generator transfers to a new domain without maintainer interpretation.

## Purpose

Maintain a small, portable generator for evidence-backed structured references that need:

- Git-tracked source files readable without proprietary tooling
- a configurable Primary, Container, Authority, and Secondary entity model
- deterministic validation, drift detection, and reproducible output
- a static human-readable site and JSON API from the same source
- an optional local MCP interface

## Intended users

The narrow primary audience is a technically capable maintainer who owns a reference dataset, needs evidence and review dates to remain visible, and wants to publish without a database or hosted application runtime.

The project is a poor fit for collaborative editing by nontechnical teams, transactional applications, high-volume ingestion, or knowledge domains without a stable ontology.

## Operating model

- Internal portfolio use funds the maintenance floor.
- The clean initializer is the supported adoption path.
- The example is a testable teaching fixture, not an authoritative security reference.
- Public support is best effort with no response-time commitment.
- Correctness, security, portability, and the supported golden path take priority over feature breadth.
- Integrations belong behind documented provider-independent contracts.

## Viable open-repository end state

The repository is sustainable when it remains useful internally even if external adoption is zero, while an independent user can still understand, initialize, verify, build, and deploy it from public documentation alone.

A mature end state has:

- one stable 1.x generator and initializer
- zero required runtime dependencies beyond supported Node.js
- a bounded compatibility and security policy
- reproducible tests for the public golden path
- a small release surface driven by internal needs, security findings, and independently reproduced user problems
- documented extension contracts instead of bundled vendor integrations
- no implied service-level agreement, fixed roadmap dates, or obligation to accept features

## Adoption evidence

Repository traffic, stars, social engagement, and maintainer-assisted demos are weak signals. The meaningful gate is an external pilot completed without live maintainer help. See `ADOPTION.md`.

As of 2026-12-27 no pilot report appears in this repository's issues, so there is no recorded pass.

Until that gate is passed, claims should say the project is used internally and available for external reuse. They should not imply independent adoption.

## Roadmap

Closeout, 2026-12-27: nothing in this section has been built, nothing is in progress, and nothing is scheduled. The generator, initializer, validation, static site, JSON API and MCP server in 1.2.0 are complete without it. The items stay here as design notes for whoever picks the project up next. They are not commitments.

### GuideCheck implementation

State: not built. Only this canonical repository carries a guide, and it is maintained by hand. The idea was to make GuideCheck a first-class generated implementation, not only a conformance profile adopted here.

- Generate the canonical assistant guide, root compatibility copy, and integrity sidecar for initialized Knowledge-as-Code projects.
- Derive project-specific guide content from validated configuration instead of copying canonical-repository instructions.
- Validate guide discovery, byte identity, integrity metadata, action boundaries, and the highest truthfully supported GuideCheck level.
- Include GuideCheck output in the build, initializer, documentation, eval suite, and compatibility policy.
- Keep Level 5 reserved for deployments that provide and verify the required runtime behavior.

### Voluntary implementation registry

State: not built. No submission path or library exists. The three implementations named in the README are maintainer-operated. The idea was to provide an opt-in way for independent maintainers to report how they use Knowledge-as-Code and, with explicit permission, appear in a public library of implementations.

- Add a structured submission path for project name, public URL, repository when public, domain, short use-case description, maintainer identity or organization, and Knowledge-as-Code version.
- Require explicit consent before displaying a submission and provide a clear update or removal path.
- Verify that a submitted public implementation exposes a recognizable Knowledge-as-Code source or generated surface before listing it.
- Distinguish maintainer-operated examples, independent implementations, experiments, and completed adoption pilots.
- Publish the library from reviewable repository data so additions, corrections, provenance, and removal history remain auditable.
- Do not add telemetry, phone-home behavior, or automatic usage reporting to the generator.

### Citation, supply-chain evidence, and signing

State: not built. There is no `CITATION.cff`, no published Scorecard result, no DOI and no signing policy in force.

This template is both a reusable MIT template and the canonical site for the Knowledge-as-Code pattern. Decisions recorded 2026-10-09 from the processed 2026-09-01 signing, Scorecard and citation handoff:

- Citation must not collapse the template and the canonical pattern. Decide whether the preferred citation names the pattern, the template implementation, or both through a preferred-citation relationship before publishing metadata.
- OpenSSF Scorecard runs with a zero-dependency annotation. Dependency-related checks are handled with justified N/A or maintainer annotations; no dependencies are added to improve a score. Publish a result only after material findings are resolved or documented. Defer a Best Practices application until the GuideCheck pilot sets a reusable pattern.
- CITATION.cff: add and validate a root file (creator, title, version, date, license, repository) and confirm GitHub shows "Cite this repository".
- OpenSSF Scorecard: run read-only, review action pinning, token permissions, branch protection, SAST applicability, dangerous workflows and signed releases.
- Zenodo/DOI decision: choose whether the archived object is the reusable template release or the canonical pattern/site record; do not archive generated demo output; add a DOI only after the immutable record resolves.
- Signing: sign future commits and future annotated release tags; do not replace v1.1.2 solely to add a signature.

## Reserved direction: Canon Map public home

Recorded 2026-06-09, migrated from a session disposition note on 2026-08-28.
This is a record, not a work order.

A portfolio competitive review on 2026-06-09 found docs-as-code to be a
saturated pattern; the durable novelty identified for this project is the
Canon Map scheme (a typed source-of-truth model: kind / scope / canonical
home / pointer convention / maintained by; pointers are one-line links, never
paraphrases; snapshots carry verified dates; append-only handoffs with
supersedes chains). It passed its acceptance gate at v0.0.3 in the ob1-paice
pilot on 2026-06-06.

knowledge-as-code.com is the staked term reserved as the eventual public home
of that pattern. The promotion path requires a second Canon Map pilot
(paice-foundation) and an explicit maintainer decision before any public
write-up lands here; external interest accelerates the promotion question but
does not bypass it. The 2026-07-21 recalibration to internal-first open
utility supersedes the "dormant" status the original note carried; this
reservation is unaffected by that change.

## Recalibration gates

- If the initializer cannot create a working project from a clean checkout, stop feature work and restore the golden path.
- If internal users stop using the generator, reassess whether the repository should enter maintenance-only status.
- If three independent pilots complete the golden path and request the same extension, consider it for the core.
- If an extension benefits only one deployment, keep it outside the core behind a documented contract.
- If maintenance cost exceeds internal value, preserve the last working release and archive the repository transparently.

## Non-goals

- Becoming a general-purpose knowledge-management platform
- Bundling an AI provider or hosted verification service
- Maintaining domain data on behalf of downstream users
- Optimizing for stars, launch traffic, or speculative integrations
- Promising a fixed release cadence

## Exceptions to Repo Standards

- GitHub Pages publishes from `main` at the repository root, not `/docs`. This repository is a template whose default build output is `docs/`, which is ignored here and regenerated by every build and eval, so the landing site cannot live there without changing that contract. The root source also serves the raw `data/examples/` files that the landing page links to as "see the source". Consequence: repository documents such as `INTENT.md` and `README.md` are fetchable on the product domain. They are already public on GitHub, and `robots.txt` asks crawlers to skip them. Changing the Pages source is a settings decision for the maintainer.
- No `/agents.json` at the site root. The generated one is served at `/demo/agents.json`, and `/llms.txt` links to it.

## Changelog

- 2026-12-27: Closed out the roadmap in writing as not built and not scheduled, recorded that no adoption pilot report exists in the issues, and recorded the root-published Pages exception.
- 2026-08-28: Migrated the Canon Map public-home reservation from the 2026-06-09 session disposition note; processed and removed both session handoffs.
- 2026-07-25: Added GuideCheck generation and a voluntary, consent-based implementation registry to the roadmap.
- 2026-07-21: Recalibrated the project from adoption-seeking template to internal-first open utility; made independent transfer the public adoption gate.
