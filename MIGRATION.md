# Migration & Consolidation Notice (`dsh-contract-stance` → `dsh-legal-clause`)

> **Status**: Planned consolidation under the PerryLink DSH `0.4.0-alpha.1` A/B/C Three-Tier Operating Model (`listedByDefault: false` is already active in `package.json`).

## 中文说明

`dsh-contract-stance` 的合同条款立场与退让底线核对能力将统一收敛至主力包 **`dsh-legal-clause`**（配合 **`dsh-contract-suite`** 一键安装）。

- **现有用户**：当前已安装版本可继续离线运行，无需立即卸载；在下一次 `dsh-check-pack` 大版本切换后，建议迁移至 `dsh-legal-clause`。
- **新用户**：请直接安装 `dsh-legal-clause` 或 `dsh-contract-suite`。

## English Summary

Contract stance and fallback-line checking from `dsh-contract-stance` is being consolidated into **`dsh-legal-clause`** (bundled in **`dsh-contract-suite`**). Existing installations continue to work offline; new installations should use `dsh-legal-clause`.
