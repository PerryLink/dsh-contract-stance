# 合同立场核对（`dsh-contract-stance`）

> **已弃用（2026-12-06）**：本插件已标记弃用且默认不在插件列表展示（`dsh.bundle.listedByDefault: false`），保留仅为存量兼容；新用户请迁移至 **`dsh-legal-clause`**。

## 核心价值

在合同谈判前，按随包版本化规则包（`CS-001`…`CS-007`）对 JSON/YAML 合同条款立场台账执行纯本地只读核查，逐行定位缺失条款原文、越界立场/风险口径、必保条款缺退让底线或责任人、重复条款号与模板占位符残留。

## 适用场景

- **存量法务台账兼容核查**：继续维护既有使用 `contract_stance` 工作流的团队。
- **谈判前立场台账自检**：通过文件路径 `file` 或内联文本 `material` 一次性排查台账自洽差异。
- **新项目迁移建议**：新流程与持续维护需求请直接选用替代插件 `dsh-legal-clause`。

## 核心能力与边界

- **7 条台账自洽规则（`CS-001`…`CS-007`）**：覆盖条款原文摘录、立场词表（`CS-002`）、风险等级词表（`CS-003`）、必保条款底线与责任人、条款号唯一性、表头声明与占位符排查。
- **空词表显式 `skipped`**：`CS-002` 与 `CS-003` 出厂为空，未配置时自报 `skipped` 而不静默放行。
- **纯本地只读（R0）与严格边界**：全部规则封顶 `warn` 或 `info`；不作法律或商业裁决，亦刻意不包含诉讼时效日期算术。

## 快速试用

安装插件：

```bash
dsh plugin --profile <name> add dsh-contract-stance
```

在 DeepSeek Harness 对话中直接输入：

> 用自带样例跑一次这项检查，告诉我发现了几条问题、分别是什么级别。

也可运行 `node samples/quickstart/run.mjs`，插件将读取 `samples/quickstart/input/CS-001-unsafe.json`，输出 1 条 `warn` 与 `skipped: 2` 报告。

## 关键配置

支持在 `cordis.patch.yml` 中覆盖 `rulesFile`、`disabledRules`、`onlyRules`、`skipNotes` 与 `timeoutMs`（默认 `120000`）。详见 `docs/configuration.md`。
