[API 参考](../../../index.md) / [@142vip/fairy-cli](../index.md) / formatCommitRuntimeParams

# 函数: formatCommitRuntimeParams()

> **formatCommitRuntimeParams**(`input`): [`VipCliDryRunParam`](../../utils/interfaces/VipCliDryRunParam.md)[]

定义于: [fairy-cli/src/utils/commit.util.ts:369](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/utils/commit.util.ts#L369)

`fa commit --dry-run` 要打印的生效参数（与 `formatCommitConfigTrace` + `formatCommitValidationTrace` 同源）。

## 参数

| 参数 | 类型 |
| ------ | ------ |
| `input` | \{ `cliScopeGlobs`: `string`[]; `fileConfig?`: [`VipCommitLinterConfig`](../../commit-linter/interfaces/VipCommitLinterConfig.md); `message?`: `string`; `push?`: `boolean`; `quiet?`: `boolean`; `runtime`: [`CommitLinterRuntime`](../interfaces/CommitLinterRuntime.md); `source`: `string`; \} |
| `input.cliScopeGlobs` | `string`[] |
| `input.fileConfig?` | [`VipCommitLinterConfig`](../../commit-linter/interfaces/VipCommitLinterConfig.md) |
| `input.message?` | `string` |
| `input.push?` | `boolean` |
| `input.quiet?` | `boolean` |
| `input.runtime` | [`CommitLinterRuntime`](../interfaces/CommitLinterRuntime.md) |
| `input.source` | `string` |

## 返回

[`VipCliDryRunParam`](../../utils/interfaces/VipCliDryRunParam.md)[]
