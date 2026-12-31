[API 参考](../../../index.md) / [@142vip/fairy-cli](../index.md) / resolveAppliedCommitScopeGlobs

# 函数: resolveAppliedCommitScopeGlobs()

> **resolveAppliedCommitScopeGlobs**(`fileConfig`, `cliScopeGlobs`): `string`[]

定义于: [fairy-cli/src/utils/commit.util.ts:204](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/utils/commit.util.ts#L204)

本次实际用于 `pnpm ls --filter` 的 glob：CLI `-s` 优先；单包仓不套用配置里的 Monorepo 默认 glob。

## 参数

| 参数 | 类型 |
| ------ | ------ |
| `fileConfig` | [`VipCommitLinterConfig`](../../commit-linter/interfaces/VipCommitLinterConfig.md) |
| `cliScopeGlobs` | `string`[] |

## 返回

`string`[]
