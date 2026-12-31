[API 参考](../../../index.md) / [@142vip/fairy-cli](../index.md) / runCommitMessageVerify

# 函数: runCommitMessageVerify()

> **runCommitMessageVerify**(`options`): [`GitCommitLinter`](../../commit-linter/interfaces/GitCommitLinter.md)

定义于: [fairy-cli/src/utils/commit.util.ts:400](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/utils/commit.util.ts#L400)

`--quiet`：校验 commit 首行（commit-msg 钩子）

## 参数

| 参数 | 类型 |
| ------ | ------ |
| `options` | \{ `linterOptions`: [`CommitLinterOptions`](../../commit-linter/interfaces/CommitLinterOptions.md); `message?`: `string`; \} |
| `options.linterOptions` | [`CommitLinterOptions`](../../commit-linter/interfaces/CommitLinterOptions.md) |
| `options.message?` | `string` |

## 返回

[`GitCommitLinter`](../../commit-linter/interfaces/GitCommitLinter.md)
