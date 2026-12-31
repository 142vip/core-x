[API 参考](../../../index.md) / [@142vip/fairy-cli](../index.md) / commitLinter

# 函数: commitLinter()

> **commitLinter**(`options?`): [`GitCommitLinter`](../../commit-linter/interfaces/GitCommitLinter.md)

定义于: [commit-linter/src/commit-linter.ts:131](https://github.com/142vip/core-x/blob/next/packages/commit-linter/src/commit-linter.ts#L131)

校验 Git Commit 信息（Conventional Commits）。

- 省略 `options`：仅解析首行格式；
- 传入 `options` 且配置了 `types` / `scopes` / `verify` 之一：启用对应白名单校验；
- 仅传入 `commit` 等、未配置上述白名单字段：仍只做格式解析（单包仓 `fa commit --quiet` 等场景）。

## 参数

| 参数 | 类型 |
| ------ | ------ |
| `options?` | [`CommitLinterOptions`](../../commit-linter/interfaces/CommitLinterOptions.md) |

## 返回

[`GitCommitLinter`](../../commit-linter/interfaces/GitCommitLinter.md)
