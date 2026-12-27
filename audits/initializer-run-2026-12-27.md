# Initializer run: source to site and API

Date: 2026-12-27

This is a maintainer-side technical check. It is not an independent adoption pilot and does not pass the gate in [ADOPTION.md](../ADOPTION.md).

## What was run

- Source: `main` at `a55fc87` plus the 2026-12-27 changes listed under Unreleased in [CHANGELOG.md](../CHANGELOG.md). `scripts/build.js` is unchanged from `a55fc87`; `scripts/init.js` differs only by one paragraph in the README it generates.
- Runtime: Node.js v26.15.1 on macOS, with an empty scratch home directory. Node.js 18 and 20 are covered by CI, not by this run.
- Fixture: a synthetic garden reference with 2 practices, 1 guide, 1 club and 2 mappings. It uses reserved example domains and makes no real claims.

The project was created with this command, run twice with only the target directory changed.

Literal
```bash
node scripts/init.js ../garden-practice --defaults --name "Garden Practice Reference" --short-name garden-practice --url https://garden.example.com/ --repo https://github.com/example/garden-practice --primary Practices --container Guides --authority Clubs --secondary Recommendations
```

## Results

| Step | validate | build | check-links | verify |
|---|---|---|---|---|
| Untouched teaching example | 0 | 0 | 0 | 1, all 7 records past the 90-day window |
| Synthetic data copied in, `project.yml` groups not yet edited | 1, unknown groups `soil` and `water` | not run | not run | not run |
| Groups edited in `project.yml` | 0 | 0 | 0 | 0 |

- The final project generated 34 files under `docs/`. `docs/api/v1/primaries.json` held exactly the two practices, and `docs/api/v1/mappings.json` the two mappings.
- No ISO or NIST example content remained in `docs/` or `project.yml`.
- Two runs into separate directories produced byte-identical projects, including `docs/`.
- The MCP server listed tools named from the new labels, such as `list_practices` and `get_guide`.

## Manual steps

1. Delete the example records and write your own entity files and `mapping/index.yml`.
2. Edit `entities.primary.groups` in `project.yml`, and `entities.container.statuses` if yours differ. The initializer does not ask for either. Validation names each unknown value.
3. Review the evidence and set `last_verified` yourself. Nothing advances it for you.
4. Create the repository, choose the Pages source, configure any custom domain and push. The initializer runs no Git commands and publishes nothing.

## Limits that stay

- Data directories keep the names `requirements/`, `frameworks/` and `organizations/` until you rename them in `project.yml` and on disk. The mapping keys `regulation` and `obligations` are fixed for 1.x.
- The initializer copies `check-search.mjs` and `check-production-search.mjs` but no `search-audit.config.json`. Both scripts stop with a setup error until you write one. No generated workflow calls them.
- Deployment was not exercised.
