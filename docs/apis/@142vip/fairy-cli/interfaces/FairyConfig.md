[API 参考](../../../index.md) / [@142vip/fairy-cli](../index.md) / FairyConfig

# 接口: FairyConfig

定义于: [fairy-cli/src/config.ts:97](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/config.ts#L97)

`fairy.config.*` 根配置（cosmiconfig 模块名 `fairy`）。
`commit` / `release` / `ai` 可选。写上之后可直接跑对应命令，不必每次重复参数。

## 属性

### ai? %{#ai}%

> `optional` **ai?**: [`FairyAiConfig`](FairyAiConfig.md)

定义于: [fairy-cli/src/config.ts:104](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/config.ts#L104)

***

### commit? %{#commit}%

> `optional` **commit?**: [`FairyCommitConfig`](FairyCommitConfig.md)

定义于: [fairy-cli/src/config.ts:102](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/config.ts#L102)

***

### hooks? %{#hooks}%

> `optional` **hooks?**: [`FairyHooksConfig`](FairyHooksConfig.md)

定义于: [fairy-cli/src/config.ts:98](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/config.ts#L98)

***

### install? %{#install}%

> `optional` **install?**: [`FairyInstallConfig`](FairyInstallConfig.md)

定义于: [fairy-cli/src/config.ts:101](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/config.ts#L101)

***

### release? %{#release}%

> `optional` **release?**: [`FairyReleaseConfig`](FairyReleaseConfig.md)

定义于: [fairy-cli/src/config.ts:103](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/config.ts#L103)

***

### scripts? %{#scripts}%

> `optional` **scripts?**: [`FairyScriptsConfig`](../type-aliases/FairyScriptsConfig.md)

定义于: [fairy-cli/src/config.ts:100](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/config.ts#L100)

项目脚本；与 `fairyDefaultConfig.scripts` 合并，且低于 `package.json` → `scripts`
