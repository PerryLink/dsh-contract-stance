# dsh-contract-stance 配置与规则参考

> **已弃用提示**：`dsh-contract-stance` 已于 2026-12-06 标记弃用（`dsh.bundle.listedByDefault: false`），新项目请优先使用 [`dsh-legal-clause`](https://github.com/PerryLink/dsh-legal-clause)。

## 插件配置项（Schemastery `Config`）

在 `cordis.patch.yml` 或宿主配置中覆盖以下字段（定义于 `src/config.ts`）：

| 键 | 类型 | 默认值 | 说明 |
|---|---|---|---|
| `rulesFile` | `string` | `rules/contract-stance.yaml` | 规则库文件路径（相对插件根目录） |
| `disabledRules` | `string[]` | `[]` | 停用的规则 ID 列表；停用项会显式列入 `skipped` |
| `onlyRules` | `string[]` | `[]` | 仅执行指定的规则 ID；留空表示执行全部规则 |
| `skipNotes` | `string` | `""` | 附加到每条 `skipped` 说明后的备注文本 |
| `timeoutMs` | `number` | `120000` | 工具协作式超时预算（毫秒） |

## 规则一览（CS-001…CS-007）

| 规则 | 核对内容 | 严重级 | 依据类别 | 规则级参数 / 说明 |
|---|---|---|---|---|
| `CS-001` | 每条条款摘录条款原文（`text`） | `warn` | `derived-from-principle` | 仅核对是否摘录 |
| `CS-002` | 本方立场取自本机构取值清单 | `info` | `derived-from-principle` | `values` 出厂为空（如 `[坚持, 可谈, 接受, 须删除]`），默认 `skipped` |
| `CS-003` | 风险等级取自本机构取值清单 | `info` | `direct` | `values` 出厂为空（如 `[高, 中, 低]`），默认 `skipped` |
| `CS-004` | 必保条款同时写明退让底线与谈判责任人 | `warn` | `direct` | `conditionValues` 默认 `[是, Y, yes, true, 必保, √]` |
| `CS-005` | 条款号在台账内唯一（忽略空白字符） | `warn` | `derived-from-principle` | 防止条款重复或错编 |
| `CS-006` | 表头写明合同名称与本方主体 | `warn` | `direct` | 保障审核可追溯性 |
| `CS-007` | 条款原文不残留未替换占位符 | `warn` | `derived-from-principle` | `terms` 可按企业合同模板调整 |

## 依据说明

- 引文参考《中华人民共和国民法典》合同编相关条款（核验记录见 `rules/evidence/clause-verification.md`）；合同编规范合同订立与履行而非谈判台账，因此全部规则封顶 `warn` 或 `info`。
- 本插件刻意不包含诉讼时效日期算术规则，避免将需事实认定的起算点与中止/中断情形简化为机械计算。
