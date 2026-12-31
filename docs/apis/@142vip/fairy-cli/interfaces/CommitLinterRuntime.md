[API 参考](../../../index.md) / [@142vip/fairy-cli](../index.md) / CommitLinterRuntime

# 接口: CommitLinterRuntime

定义于: [fairy-cli/src/utils/commit.util.ts:217](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/utils/commit.util.ts#L217)

## 属性

### appliedGlobs %{#appliedglobs}%

> **appliedGlobs**: `string`[]

定义于: [fairy-cli/src/utils/commit.util.ts:222](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/utils/commit.util.ts#L222)

实际参与扫描的 glob（`-s` 或 Monorepo 下配置 `scopeGlobs`）

***

### configScopeGlobs %{#configscopeglobs}%

> **configScopeGlobs**: `string`[] \| `undefined`

定义于: [fairy-cli/src/utils/commit.util.ts:220](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/utils/commit.util.ts#L220)

配置文件中的 `scopeGlobs` 原文（单包仓 trace 不展示）

***

### isMonorepo %{#ismonorepo}%

> **isMonorepo**: `boolean`

定义于: [fairy-cli/src/utils/commit.util.ts:218](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/utils/commit.util.ts#L218)

***

### linterOptions %{#linteroptions}%

> **linterOptions**: [`CommitLinterOptions`](../../commit-linter/interfaces/CommitLinterOptions.md)

定义于: [fairy-cli/src/utils/commit.util.ts:225](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/utils/commit.util.ts#L225)

***

### scopesFromConfig %{#scopesfromconfig}%

> **scopesFromConfig**: `string`[]

定义于: [fairy-cli/src/utils/commit.util.ts:223](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/utils/commit.util.ts#L223)

***

### scopesFromScan %{#scopesfromscan}%

> **scopesFromScan**: `string`[]

定义于: [fairy-cli/src/utils/commit.util.ts:224](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/utils/commit.util.ts#L224)
