[API 参考](../../../index.md) / [@142vip/agent-skills](../index.md) / VipAgentSkillSyncOptions

# 接口: VipAgentSkillSyncOptions

定义于: [agent-skills/src/core/sync.ts:40](https://github.com/142vip/core-x/blob/next/packages/agent-skills/src/core/sync.ts#L40)

`syncAgentSkills` 入参。
可选布尔在边界用默认参数收口为 `false`，调用方勿再包一层 `Boolean()`。

## 属性

### check? %{#check}%

> `optional` **check?**: `boolean`

定义于: [agent-skills/src/core/sync.ts:51](https://github.com/142vip/core-x/blob/next/packages/agent-skills/src/core/sync.ts#L51)

只比对包内 skills 与目标 `.agents/skills`，不写盘。
不一致时 `ok === false`（由 CLI 以非 0 退出）；默认 false

***

### dryRun? %{#dryrun}%

> `optional` **dryRun?**: `boolean`

定义于: [agent-skills/src/core/sync.ts:44](https://github.com/142vip/core-x/blob/next/packages/agent-skills/src/core/sync.ts#L44)

只打印将执行的动作，不写盘；默认 false

***

### force? %{#force}%

> `optional` **force?**: `boolean`

定义于: [agent-skills/src/core/sync.ts:46](https://github.com/142vip/core-x/blob/next/packages/agent-skills/src/core/sync.ts#L46)

目标无 package.json 时仍继续；默认 false

***

### target %{#target}%

> **target**: `string`

定义于: [agent-skills/src/core/sync.ts:42](https://github.com/142vip/core-x/blob/next/packages/agent-skills/src/core/sync.ts#L42)

下游项目根目录（绝对或相对路径，内部会 pathResolve）
