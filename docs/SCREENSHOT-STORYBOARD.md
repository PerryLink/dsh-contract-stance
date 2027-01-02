# Screenshot Storyboard — `dsh-contract-stance`

> **Deprecated (2026-12-06)**: Retained for legacy compatibility (`listedByDefault: false`). New deployments should use `dsh-legal-clause`.

## Existing Visual Assets

- `docs/assets/dsh-contract-stance-tool-card-2026-12-13.png` — Tool card showcase.
- `docs/assets/quickstart.png` — Quickstart check output on `samples/quickstart/input/CS-001-unsafe.json`.
- `docs/assets/dsh-contract-stance-flow-v5-light.svg` — Read-only rule evaluation workflow diagram.

## Recommended Capture Frames (1440×900, Sanitized)

1. **Frame 1 — Deprecation Notice & Quickstart Check**: Run `contract_stance` on `samples/quickstart/input/CS-001-unsafe.json` showing the 1 `warn` finding, `skipped: 2` (`CS-002`, `CS-003`), and migration pointer to `dsh-legal-clause`.
2. **Frame 2 — Must-Keep Fallback & Owner Check**: Show a sanitized contract register triggering `CS-004` / `CS-007` with exact row locators and non-binding disclaimer.
