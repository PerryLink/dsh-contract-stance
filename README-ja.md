# dsh-contract-stance

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **非推奨（2026-12-06）**：本プラグインは非推奨となり、既定のバンドル一覧では非表示（`dsh.bundle.listedByDefault: false`）です。既存環境互換のためのみ残存しており、新規利用者は **`dsh-legal-clause`** へ移行してください。

バージョン管理されたルールパック（CS-001…CS-007）に基づき、交渉前に契約条項スタンス台帳の網羅性と整合性をチェックします。

![dsh-contract-stance ツールカード](docs/assets/dsh-contract-stance-tool-card-2026-12-13.png)

## 概要

`dsh-contract-stance` は企業法務および契約管理者向けの DeepSeek Harness（DSH）ローカル読み取り専用プラグインです。JSON/YAML 形式の契約スタンス台帳を `rules/contract-stance.yaml` に照らして解析し、条文抜粋の欠落、スタンス／リスク語彙の逸脱、必須防衛条項の譲歩下限・担当者欠落、条項番号重複、ヘッダ不足、プレースホルダ残存を検出します。

## クイックスタート

### 1. プラグインをインストール

```bash
dsh plugin --profile <name> add dsh-contract-stance
```

### 2. 同梱サンプルで試す

DeepSeek Harness のチャットで次のように入力します：

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

または同梱スクリプトを実行します：

```bash
node samples/quickstart/run.mjs
```

`samples/quickstart/input/CS-001-unsafe.json` を評価し、結果（`warn` 1 件、`skipped: 2`）と構造化 `reportJson` を出力します。

![dsh-contract-stance クイックスタート例](docs/assets/quickstart.png)

## 主な機能

- **7 つの台帳整合性ルール（CS-001…CS-007）**：条文抜粋、スタンス語彙、リスク語彙、必須条項の譲歩下限・担当者、条項番号の一意性、契約・当事者ヘッダ、プレースホルダ残存を網羅。
- **2 系統の読み取り専用入力**：`contract_stance` はローカルパス `file` またはインライン JSON/YAML `material` を受け付け、両方空の場合は推測せず明示的にエラーを返します。
- **未設定語彙の明示的な `skipped`**：`CS-002`（スタンス語彙）と `CS-003`（リスク語彙）は初期状態で空であり、設定されるまで `skipped` を報告します。
- **表現ガードと上限付き重大度**：全ルールが `warn` または `info` を上限とし、すべてのレポートに免責事項を付与します。

## 仕組み

ネットワーク通信や外部 LLM 呼び出しを行わない純粋なローカル ESM として `CS-001…CS-007` を評価し、安定した `id`・`locator`・根拠付きの `markdown` と `reportJson` を返します。

![dsh-contract-stance ワークフロー](docs/assets/dsh-contract-stance-flow-v5-light.svg)

## コマンド・ツール・UI

| ツール名 | リスクレベル | 用途 |
|---|---|---|
| `contract_stance` | R0（読み取り専用） | 契約スタンス台帳（`file` または `material`）に CS-001…CS-007 を実行し Markdown + JSON レポートを返却 |

7 ルールとルール別パラメータ（`values`、`conditionValues`、`terms`）の詳細は [docs/configuration.md](docs/configuration.md) を参照してください。

## 設定

既定で `rules/contract-stance.yaml` を読み込みます。必要に応じて `cordis.patch.yml` で `rulesFile`、`disabledRules`、`onlyRules`、`skipNotes`、`timeoutMs`（既定 `120000`）を上書きできます。詳細は [docs/configuration.md](docs/configuration.md) をご覧ください。

## セキュリティ境界・権限・既知の制限

- **完全ローカル・読み取り専用**：元台帳を変更せず、書き込みや外部通信を一切行わないため契約機密をローカルに保てます。
- **台帳チェックに限定**：法的有効性・商務上の受容可否や消滅時効の日付計算（起算点や中断は事実認定）は意図的に対象外としています。
- **非推奨ステータス**：2026-12-06 に非推奨化済み。新規ワークフローは `dsh-legal-clause` を使用してください。

## 互換性

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` PTC 既定モード対応） · Node.js `^24.22.3 || >=26.13.1` · オフライン読み取り専用ルールチェッカー

## 拡張と応用

- `rules/contract-stance.yaml` に `CS-002`（例：`[坚持, 可谈, 接受, 须删除]`）および `CS-003`（例：`[高, 中, 低]`）の `values` を設定して組織固有の語彙チェックを有効化できます。
- 継続的な保守を受ける契約条項審査には `dsh-legal-clause` へ移行してください。

## FAQ

**Q：インストール後に既定の一覧へ表示されないのはなぜですか？**
A：2026-12-06 に非推奨となり `listedByDefault: false` が設定されているためです。新規ワークフローでは `dsh-legal-clause` をご利用ください。

**Q：`CS-002` と `CS-003` が既定で `skipped` になる理由は？**
A：組織固有のスタンス・リスク語彙（`values`）が必要なため初期値は空になっており、設定すると有効化されます。

**Q：契約条項が民法典に違反しているか自動判定しますか？**
A：いいえ。スタンス台帳自体の網羅性と整合性のみを確認します。

## エコシステムと相互運用

- **推奨後継プラグイン**：`dsh-legal-clause`。
- `dsh-check-pack` の `legal` ドメインパックに所属しています。
- PerryLink プラグイン一覧は [docs/family.md](docs/family.md) を参照してください。

## 開発とライセンス

```bash
pnpm install
pnpm run check
```

`pnpm run check` は `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile` を実行します。

[Apache-2.0](LICENSE) ライセンスの下で公開されています。
