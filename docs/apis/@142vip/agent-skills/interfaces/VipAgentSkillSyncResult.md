[API 参考](../../../index.md) / [@142vip/agent-skills](../index.md) / VipAgentSkillSyncResult

# 接口: VipAgentSkillSyncResult

定义于: [agent-skills/src/core/sync.ts:58](https://github.com/142vip/core-x/blob/next/packages/agent-skills/src/core/sync.ts#L58)

`syncAgentSkills` 返回值。
check 模式下看 `ok` / `drifts`；sync 模式 `ok` 恒为 true。

## 属性

### check %{#check}%

> **check**: `boolean`

定义于: [agent-skills/src/core/sync.ts:70](https://github.com/142vip/core-x/blob/next/packages/agent-skills/src/core/sync.ts#L70)

***

### dest %{#dest}%

> **dest**: `string`

定义于: [agent-skills/src/core/sync.ts:66](https://github.com/142vip/core-x/blob/next/packages/agent-skills/src/core/sync.ts#L66)

实际写入 / 比对的 skills 目录

***

### drifts %{#drifts}%

> **drifts**: `string`[]

定义于: [agent-skills/src/core/sync.ts:74](https://github.com/142vip/core-x/blob/next/packages/agent-skills/src/core/sync.ts#L74)

不一致的相对路径（相对 dest），如 `code-dev/SKILL.md`

***

### dryRun %{#dryrun}%

> **dryRun**: `boolean`

定义于: [agent-skills/src/core/sync.ts:69](https://github.com/142vip/core-x/blob/next/packages/agent-skills/src/core/sync.ts#L69)

***

### ok %{#ok}%

> **ok**: `boolean`

定义于: [agent-skills/src/core/sync.ts:72](https://github.com/142vip/core-x/blob/next/packages/agent-skills/src/core/sync.ts#L72)

check 模式下是否一致；sync 模式恒为 true

***

### package %{#package}%

> **package**: `string`

定义于: [agent-skills/src/core/sync.ts:60](https://github.com/142vip/core-x/blob/next/packages/agent-skills/src/core/sync.ts#L60)

本包 npm name（来自 package.json）

***

### synced %{#synced}%

> **synced**: `string`[]

定义于: [agent-skills/src/core/sync.ts:68](https://github.com/142vip/core-x/blob/next/packages/agent-skills/src/core/sync.ts#L68)

本轮处理的 skill 目录名

***

### target %{#target}%

> **target**: `string`

定义于: [agent-skills/src/core/sync.ts:64](https://github.com/142vip/core-x/blob/next/packages/agent-skills/src/core/sync.ts#L64)

解析后的下游项目根

***

### version %{#version}%

> **version**: `string`

定义于: [agent-skills/src/core/sync.ts:62](https://github.com/142vip/core-x/blob/next/packages/agent-skills/src/core/sync.ts#L62)

本包 version
