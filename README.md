# dsh-contract-stance

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> **已弃用（2026-12-06）**：本插件已标记弃用且默认不在插件列表展示（`dsh.bundle.listedByDefault: false`），保留仅为存量兼容；新用户请迁移至 **[dsh-legal-clause](https://github.com/PerryLink/dsh-legal-clause)**。

核对合同条款立场台账的齐备与自洽，按版本化规则包（CS-001…CS-007）在谈判前定位缺失原文、越界立场、必保条款缺底线与模板占位符残留。

![dsh-contract-stance 工具卡片](docs/assets/dsh-contract-stance-tool-card-2026-12-13.png)


### 装完后第一句试试

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

## 简介

`dsh-contract-stance` 是面向企业法务与合同管理员的 DeepSeek Harness（DSH）纯本地核查插件。它只读解析 JSON/YAML 合同条款立场台账（合同表头 + 每条款一行），依据随包规则包 `rules/contract-stance.yaml` 核对条款原文摘录、本方立场口径、风险等级口径、必保条款退让底线与责任人、条款号唯一性、表头合同与本方主体及占位符残留，输出可逐行复核的差异清单。

## 快速上手

### 1. 安装插件

```bash
dsh plugin --profile <name> add dsh-contract-stance
```

### 2. 使用自带样例试跑

在 DeepSeek Harness 对话中直接输入：

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

或在本仓库运行快速验证脚本：

```bash
node samples/quickstart/run.mjs
```

插件将读取 `samples/quickstart/input/CS-001-unsafe.json`，输出命中差异（1 条 `warn`、`skipped: 2`）及结构化 `reportJson`。

![dsh-contract-stance 快速上手示例](docs/assets/quickstart.png)


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **7 条台账自洽规则（CS-001…CS-007）**：覆盖条款原文摘录、立场词表、风险等级词表、必保条款底线与责任人、条款号唯一性、表头声明与占位符排查。
- **双入口只读输入**：`contract_stance` 支持传入绝对路径 `file` 或内联 JSON/YAML 文本 `material`，两者皆空时明确报错而不猜测。
- **空词表显式 `skipped`**：立场清单（`CS-002`）与风险等级清单（`CS-003`）出厂为空，未配置时自报 `skipped` 而不静默通过。
- **措辞守卫与严格边界**：全部规则封顶 `warn` 或 `info`，渲染层强制附带免责声明，仅在台账层面标注缺漏与自洽差异。

## 工作原理

工具以纯 ESM 本地只读方式运行，无网络请求、不调用外部模型：解析台账后依次运行 `CS-001…CS-007`，并由共享渲染层输出带稳定 `id`、`locator`、`found`、`expected`、`basis` 的 `markdown` 与 `reportJson`。

![dsh-contract-stance 工作流程图](docs/assets/dsh-contract-stance-flow-v5-light.svg)

## 命令、工具与界面

| 工具名 | 风险等级 | 作用 |
|---|---|---|
| `contract_stance` | R0（只读） | 读取合同条款立场台账（`file` 或 `material`），运行 CS-001…CS-007 并返回 Markdown 与 JSON 报告 |

7 条规则详情、规则级参数（`values`、`conditionValues`、`terms`）与依据说明见 [docs/configuration.md](docs/configuration.md)。

## 配置

默认开箱即用，加载 `rules/contract-stance.yaml`。可在 `cordis.patch.yml` 中按需覆盖 `rulesFile`、`disabledRules`、`onlyRules`、`skipNotes` 与 `timeoutMs`（默认 `120000`）。完整参数表见 [docs/configuration.md](docs/configuration.md)。

## 安全边界、权限与已知限制

- **纯本地只读**：不修改输入台账、不写入磁盘、不联网、不调用模型，保障合同机密不出本地。
- **不作法律或商业裁决**：不判定条款是否应当接受、风险是否可承受或是否签署合同；亦刻意不包含诉讼时效日期算术（起算点与中止/中断属事实认定）。
- **生命周期状态**：本插件已于 2026-12-06 弃用，新项目建议直接使用 [dsh-legal-clause](https://github.com/PerryLink/dsh-legal-clause)。

## 兼容性

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式） · Node.js `^24.22.3 || >=26.13.1` · 纯本地只读规则核查
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**5,675**（2026-10-07 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-10-07:2026-12-21/dsh-contract-stance)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

## 扩展与进阶

- 在 `rules/contract-stance.yaml` 中配置 `CS-002`（如 `[坚持, 可谈, 接受, 须删除]`）与 `CS-003`（如 `[高, 中, 低]`）的 `values`，即可启用企业专属立场与风险词表校验。
- 如需持续维护的合同条款审查能力，请迁移至 [dsh-legal-clause](https://github.com/PerryLink/dsh-legal-clause)。

## FAQ

**Q：为什么安装后在默认列表中看不到该插件？**
A：因本插件已于 2026-12-06 弃用并设置 `listedByDefault: false`，建议新流程使用 [dsh-legal-clause](https://github.com/PerryLink/dsh-legal-clause)。

**Q：为什么 `CS-002` 和 `CS-003` 默认出现在 `skipped` 中？**
A：两者依赖本机构自定义的立场与风险等级词表，出厂为空以避免预设企业口径，配置后即可生效。

**Q：会帮我自动判断合同条款是否违反《民法典》吗？**
A：不会，本插件仅核对立场台账自身的齐备与口径自洽，法律实体判断由法务人员完成。

## 生态与互操作

- **官方替代插件**：[dsh-legal-clause](https://github.com/PerryLink/dsh-legal-clause)。
- 属于 [dsh-check-pack](https://github.com/PerryLink/dsh-check-pack) 的 `legal`（法律合规）分域成员之一。
- 浏览全部 99 个 PerryLink 插件请见 [docs/family.md](docs/family.md)。

## 开发与许可证

```bash
pnpm install
pnpm run check
```

`pnpm run check` 将依次执行 `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile`。

本仓库采用 [Apache-2.0](LICENSE) 许可证开源。

<!-- automd:footer -->
<!-- /automd:footer -->
