# dsh-contract-stance

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **Deprecated (2026-12-06)**: This plugin is deprecated and hidden from default bundle listings (`dsh.bundle.listedByDefault: false`). Kept for legacy compatibility only; new users should migrate to **[dsh-legal-clause](https://github.com/PerryLink/dsh-legal-clause)**.

Check contract clause stance ledgers for completeness and internal consistency against a versioned rule pack (CS-001…CS-007) before negotiation.

![dsh-contract-stance tool card](docs/assets/dsh-contract-stance-tool-card-2026-12-13.png)

## Overview

`dsh-contract-stance` is a local, read-only DeepSeek Harness (DSH) checker plugin for legal counsel and contract managers. It parses JSON/YAML contract stance ledgers (contract header + clause rows) against `rules/contract-stance.yaml` to flag missing clause text, out-of-vocabulary stance or risk labels, must-keep clauses lacking fallback/owner fields, duplicate clause numbers, missing headers, and leftover placeholders.

## Quick Start

### 1. Install the plugin

```bash
dsh plugin --profile <name> add dsh-contract-stance
```

### Try this first after install

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

*(Bundled sample: `samples/quickstart/input/CS-001-unsafe.json`)*


### 2. Run with the bundled sample

Ask DeepSeek Harness in chat:

> Run this check on the bundled sample and tell me how many issues were found and their severity levels.

Or run the bundled script:

```bash
node samples/quickstart/run.mjs
```

The plugin evaluates `samples/quickstart/input/CS-001-unsafe.json` and returns findings (1 `warn`, `skipped: 2`) plus structured `reportJson`.

![dsh-contract-stance quickstart example](docs/assets/quickstart.png)

## Core Capabilities

- **7 ledger consistency rules (CS-001…CS-007)**: Checks clause text extraction, stance and risk-level vocabularies, must-keep fallback & owner fields, clause ID uniqueness, contract/party headers, and template placeholders.
- **Dual read-only input**: `contract_stance` accepts either a local `file` path or inline `material` (JSON/YAML) and fails explicitly if both are omitted.
- **No silent passes**: `CS-002` (stance values) and `CS-003` (risk values) ship empty and report `skipped` until configured.
- **Wording guard & capped severities**: All rules cap at `warn` or `info`, with a mandatory disclaimer rendered on every report.

## How It Works

Running purely locally as read-only ESM with zero network or LLM calls, the plugin evaluates `CS-001…CS-007` and emits `markdown` and `reportJson` with stable issue IDs, locators, and rule citations.

![dsh-contract-stance workflow](docs/assets/dsh-contract-stance-flow-v5-light.svg)

## Commands, Tools & UI

| Tool | Risk Level | Purpose |
|---|---|---|
| `contract_stance` | R0 (Read-only) | Evaluates contract stance ledgers (`file` or `material`) against CS-001…CS-007 and returns Markdown + JSON reports |

See [docs/configuration.md](docs/configuration.md) for all 7 rules, rule-level parameters (`values`, `conditionValues`, `terms`), and citation notes.

## Configuration

Works out of the box with `rules/contract-stance.yaml`. Override `rulesFile`, `disabledRules`, `onlyRules`, `skipNotes`, or `timeoutMs` (default `120000`) in `cordis.patch.yml`. Full details are in [docs/configuration.md](docs/configuration.md).

## Security Boundaries, Permissions & Known Limitations

- **Read-only & offline**: Never modifies source ledgers, writes no files, makes zero network calls, and keeps confidential contract terms local.
- **Ledger check only**: Does not evaluate legal validity, commercial acceptability, or limitation-period date arithmetic (which depends on factual discovery and tolling).
- **Deprecated status**: Deprecated on 2026-12-06; migrate new workflows to [dsh-legal-clause](https://github.com/PerryLink/dsh-legal-clause).

## Compatibility

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode) · Node.js `^24.22.3 || >=26.13.1` · Offline read-only rule checker
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm total downloads: **5,675** (2026-10-07 to 2026-12-21, [official API](https://api.npmjs.org/downloads/point/2026-10-07:2026-12-21/dsh-contract-stance); raw npm count incl. CI/mirrors/bots)
<!-- /automd:npm-downloads -->

## Extensions & Advanced Usage

- Populate `CS-002` (`[坚持, 可谈, 接受, 须删除]`) and `CS-003` (`[高, 中, 低]`) in `rules/contract-stance.yaml` to activate institutional vocabulary checks.
- Migrate to [dsh-legal-clause](https://github.com/PerryLink/dsh-legal-clause) for active maintenance.

## FAQ

**Q: Why is this plugin hidden from default listings?**
A: It was deprecated on 2026-12-06 (`listedByDefault: false`); use [dsh-legal-clause](https://github.com/PerryLink/dsh-legal-clause) for new workflows.

**Q: Why are `CS-002` and `CS-003` skipped by default?**
A: Both require your organization's stance and risk vocabularies (`values`), which ship empty until configured.

**Q: Does it judge whether a clause violates the Civil Code?**
A: No. It only checks completeness and internal consistency of your stance ledger.

## Ecosystem & Interoperability

- **Recommended replacement**: [dsh-legal-clause](https://github.com/PerryLink/dsh-legal-clause).
- Part of the `legal` domain pack in [dsh-check-pack](https://github.com/PerryLink/dsh-check-pack).
- Browse all 99 PerryLink DSH plugins in [docs/family.md](docs/family.md).

## Development & License

```bash
pnpm install
pnpm run check
```

`pnpm run check` executes `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`.

Licensed under [Apache-2.0](LICENSE).

<!-- automd:footer -->
