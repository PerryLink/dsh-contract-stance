# dsh-contract-stance

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **已棄用（2026-12-06）**：本外掛已標記棄用且預設不在外掛清單展示（`dsh.bundle.listedByDefault: false`），保留僅為存量相容；新使用者請遷移至 **`dsh-legal-clause`**。

核對合約條款立場台帳的齊備與自洽，按版本化規則包（CS-001…CS-007）在談判前定位缺失原文、越界立場、必保條款缺底線與範本佔位符殘留。

![dsh-contract-stance 工具卡片](docs/assets/dsh-contract-stance-tool-card-2026-12-13.png)

## 簡介

`dsh-contract-stance` 是面向企業法務與合約管理員的 DeepSeek Harness（DSH）純本地核查外掛。它唯讀解析 JSON/YAML 合約條款立場台帳（合約表頭 + 每條款一行），依據隨包規則包 `rules/contract-stance.yaml` 核對條款原文摘錄、本方立場口徑、風險等級口徑、必保條款退讓底線與責任人、條款號唯一性、表頭合約與本方主體及佔位符殘留，輸出可逐行覆核的差異清單。

## 快速上手

### 1. 安裝外掛

```bash
dsh plugin --profile <name> add dsh-contract-stance
```

### 2. 使用自帶範例試跑

在 DeepSeek Harness 對話中直接輸入：

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

或在本倉庫執行快速驗證腳本：

```bash
node samples/quickstart/run.mjs
```

外掛將讀取 `samples/quickstart/input/CS-001-unsafe.json`，輸出命中差異（1 條 `warn`、`skipped: 2`）及結構化 `reportJson`。

![dsh-contract-stance 快速上手範例](docs/assets/quickstart.png)

## 核心能力

- **7 條台帳自洽規則（CS-001…CS-007）**：涵蓋條款原文摘錄、立場詞表、風險等級詞表、必保條款底線與責任人、條款號唯一性、表頭聲明與佔位符排查。
- **雙入口唯讀輸入**：`contract_stance` 支援傳入絕對路徑 `file` 或內聯 JSON/YAML 文字 `material`，兩者皆空時明確報錯而不猜測。
- **空詞表顯式 `skipped`**：立場清單（`CS-002`）與風險等級清單（`CS-003`）出廠為空，未配置時自報 `skipped` 而不靜默通過。
- **措辭守衛與嚴格邊界**：全部規則封頂 `warn` 或 `info`，渲染層強制附帶免責聲明，僅在台帳層面標註缺漏與自洽差異。

## 工作原理

工具以純 ESM 本地唯讀方式執行，無網路請求、不呼叫外部模型：解析台帳後依序執行 `CS-001…CS-007`，並由共享渲染層輸出帶穩定 `id`、`locator`、`found`、`expected`、`basis` 的 `markdown` 與 `reportJson`。

![dsh-contract-stance 工作流程圖](docs/assets/dsh-contract-stance-flow-v5-light.svg)

## 命令、工具與介面

| 工具名 | 風險等級 | 作用 |
|---|---|---|
| `contract_stance` | R0（唯讀） | 讀取合約條款立場台帳（`file` 或 `material`），執行 CS-001…CS-007 並回傳 Markdown 與 JSON 報告 |

7 條規則詳情、規則級參數（`values`、`conditionValues`、`terms`）與依據說明見 [docs/configuration.md](docs/configuration.md)。

## 配置

預設開箱即用，載入 `rules/contract-stance.yaml`。可在 `cordis.patch.yml` 中依需求覆寫 `rulesFile`、`disabledRules`、`onlyRules`、`skipNotes` 與 `timeoutMs`（預設 `120000`）。完整參數表見 [docs/configuration.md](docs/configuration.md)。

## 安全邊界、權限與已知限制

- **純本地唯讀**：不修改輸入台帳、不寫入磁碟、不連網、不呼叫模型，保障合約機密不出本地。
- **不作法律或商業裁決**：不判定條款是否應當接受、風險是否可承受或是否簽署合約；亦刻意不包含訴訟時效日期算術（起算點與中止/中斷屬事實認定）。
- **生命週期狀態**：本外掛已於 2026-12-06 棄用，新專案建議直接使用 `dsh-legal-clause`。

## 相容性

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已適配 `0.4.1-alpha.1` PTC 預設模式） · Node.js `^24.22.3 || >=26.13.1` · 純本地唯讀規則核查

## 擴充與進階

- 在 `rules/contract-stance.yaml` 中配置 `CS-002`（如 `[坚持, 可谈, 接受, 须删除]`）與 `CS-003`（如 `[高, 中, 低]`）的 `values`，即可啟用企業專屬立場與風險詞表校驗。
- 如需持續維護的合約條款審查能力，請遷移至 `dsh-legal-clause`。

## FAQ

**Q：為什麼安裝後在預設清單中看不到該外掛？**
A：因本外掛已於 2026-12-06 棄用並設定 `listedByDefault: false`，建議新流程使用 `dsh-legal-clause`。

**Q：為什麼 `CS-002` 和 `CS-003` 預設出現在 `skipped` 中？**
A：兩者依賴本機構自訂的立場與風險等級詞表，出廠為空以避免預設企業口徑，配置後即可生效。

**Q：會幫我自動判斷合約條款是否違反民法典嗎？**
A：不會，本外掛僅核對立場台帳自身的齊備與口徑自洽，法律實體判斷由法務人員完成。

## 生態與互通

- **官方替代外掛**：`dsh-legal-clause`。
- 屬於 `dsh-check-pack` 的 `legal`（法律合規）分域成員之一。
- 瀏覽全部 PerryLink 外掛請見 [docs/family.md](docs/family.md)。

## 開發與授權條款

```bash
pnpm install
pnpm run check
```

`pnpm run check` 將依序執行 `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`。

本倉庫採用 [Apache-2.0](LICENSE) 授權條款開源。
