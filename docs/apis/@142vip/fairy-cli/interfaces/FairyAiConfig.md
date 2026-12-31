[API 参考](../../../index.md) / [@142vip/fairy-cli](../index.md) / FairyAiConfig

# 接口: FairyAiConfig

定义于: [fairy-cli/src/config.ts:82](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/config.ts#L82)

`fairy.config` → `ai`：`fa ai` 的默认参数。命令行显式传入优先

## 属性

### check? %{#check}%

> `optional` **check?**: `boolean`

定义于: [fairy-cli/src/config.ts:86](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/config.ts#L86)

`--check`

***

### dryRun? %{#dryrun}%

> `optional` **dryRun?**: `boolean`

定义于: [fairy-cli/src/config.ts:90](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/config.ts#L90)

`--dry-run`

***

### force? %{#force}%

> `optional` **force?**: `boolean`

定义于: [fairy-cli/src/config.ts:88](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/config.ts#L88)

`--force`

***

### target? %{#target}%

> `optional` **target?**: `string`

定义于: [fairy-cli/src/config.ts:84](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/config.ts#L84)

`-t,--target`；未写时仍可用 `AGENT_SKILLS_TARGET`，再回退 cwd
