# Contract Stance Check (`dsh-contract-stance`)

> **Deprecated (2026-12-06)**: This plugin is deprecated and hidden from default bundle listings (`dsh.bundle.listedByDefault: false`). Kept for legacy compatibility only; new users should migrate to **`dsh-legal-clause`**.

## Value Proposition

Run a local, read-only consistency check on JSON/YAML contract clause-stance ledgers before negotiation against a versioned 7-rule pack (`CS-001`…`CS-007`). Flag missing clause excerpts, out-of-vocabulary stance or risk labels, must-keep clauses missing fallback or owner fields, duplicate clause IDs, and leftover placeholders.

## Key Scenarios

- **Legacy workflow compatibility**: Maintain existing pipelines that already invoke `contract_stance`.
- **Pre-negotiation register QA**: Check either a local `file` path or inline `material` (JSON/YAML) for internal consistency gaps.
- **Migration path**: For active maintenance and new contract review workflows, migrate directly to `dsh-legal-clause`.

## Capabilities & Boundaries

- **7 declarative rules (`CS-001`…`CS-007`)**: Covers clause text, stance vocabulary (`CS-002`), risk vocabulary (`CS-003`), must-keep fallback/owner, clause ID uniqueness, headers, and placeholders.
- **No silent passes**: `CS-002` and `CS-003` ship empty and explicitly report `skipped` until configured.
- **Offline & read-only (R0)**: All rules cap at `warn` or `info`; never makes legal/commercial rulings and intentionally excludes limitation-period date arithmetic.

## Quick Trial

Install the plugin:

```bash
dsh plugin --profile <name> add dsh-contract-stance
```

Ask DeepSeek Harness in chat:

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

Or run `node samples/quickstart/run.mjs` against `samples/quickstart/input/CS-001-unsafe.json` to inspect the 1 `warn` finding and `skipped: 2` output.

## Configuration

Override `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes`, or `timeoutMs` (default `120000`) in `cordis.patch.yml`. See `docs/configuration.md` for details.
