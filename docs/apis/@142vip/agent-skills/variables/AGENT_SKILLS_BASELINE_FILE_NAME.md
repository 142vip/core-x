[API 参考](../../../index.md) / [@142vip/agent-skills](../index.md) / AGENT\_SKILLS\_BASELINE\_FILE\_NAME

# 变量: AGENT\_SKILLS\_BASELINE\_FILE\_NAME

> `const` **AGENT\_SKILLS\_BASELINE\_FILE\_NAME**: `"agent-skills.json"` = `'agent-skills.json'`

定义于: [agent-skills/src/core/constants.ts:43](https://github.com/142vip/core-x/blob/next/packages/agent-skills/src/core/constants.ts#L43)

同步基线文件名（隐含文件：点开头 + 业务命名 `agent-skills`）。

用途：记录「本次从包内 skills/ 同步到下游 .agents/skills/ 的基线」，
      供 `agent-skills:check` 比对漂移（包名/版本/synced skills 列表）。
命名约定：
  - `agent-skills` 明确这是 agent-skills 工具的产物，而非其它系统生成
  - 单一基线文件，涵盖原 `.agent-skills-baseline.json` + `.sync-manifest.json` 的全部信息
每次 `apply` 成功后覆写；上游包版本变更或 skill 列表变更后必须重新 apply。

⚠️ 历史：
  - v0.0.1-alpha.0 早期版本同时生成 `.agent-skills-baseline.json` 与 `.sync-manifest.json` 两份
  - 现合并为单一 `agent-skills.json`，避免双文件语义重复 / 漂移
