[API 参考](../../../index.md) / [@142vip/fairy-cli](../index.md) / formatCommitConfigTrace

# 函数: formatCommitConfigTrace()

> **formatCommitConfigTrace**(`input`): `Record`\<`string`, `string`\>

定义于: [fairy-cli/src/utils/commit.util.ts:294](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/utils/commit.util.ts#L294)

`--trace` / `--dry-run`：`commit: 配置` 段，只展示解析后仍相关的项。

## 参数

| 参数 | 类型 |
| ------ | ------ |
| `input` | \{ `cliScopeGlobs`: `string`[]; `fileCommit?`: `string`; `message?`: `string`; `push?`: `boolean`; `quiet?`: `boolean`; `runtime`: [`CommitLinterRuntime`](../interfaces/CommitLinterRuntime.md); `source`: `string`; \} |
| `input.cliScopeGlobs` | `string`[] |
| `input.fileCommit?` | `string` |
| `input.message?` | `string` |
| `input.push?` | `boolean` |
| `input.quiet?` | `boolean` |
| `input.runtime` | [`CommitLinterRuntime`](../interfaces/CommitLinterRuntime.md) |
| `input.source` | `string` |

## 返回

`Record`\<`string`, `string`\>
