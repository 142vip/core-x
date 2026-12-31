[API 参考](../../../index.md) / [@142vip/fairy-cli](../index.md) / formatCommitValidationTrace

# 函数: formatCommitValidationTrace()

> **formatCommitValidationTrace**(`linterOptions`): `Record`\<`string`, `string`\>

定义于: [fairy-cli/src/utils/commit.util.ts:352](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/utils/commit.util.ts#L352)

`--trace`：`commit: 校验` 段，列出与 `commitLinter` 一致的 type / scope 白名单（未启用白名单时为「不适用」）。

## 参数

| 参数 | 类型 |
| ------ | ------ |
| `linterOptions` | [`CommitLinterOptions`](../../commit-linter/interfaces/CommitLinterOptions.md) |

## 返回

`Record`\<`string`, `string`\>
