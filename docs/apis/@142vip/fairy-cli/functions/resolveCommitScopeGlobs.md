[API 参考](../../../index.md) / [@142vip/fairy-cli](../index.md) / resolveCommitScopeGlobs

# 函数: resolveCommitScopeGlobs()

> **resolveCommitScopeGlobs**(`scopeGlobs`): `string`[]

定义于: [fairy-cli/src/utils/commit.util.ts:38](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/utils/commit.util.ts#L38)

解析用于 `pnpm ls --filter` 的 glob 列表。
单包仓库（cwd 下无 `pnpm-workspace.yaml`）返回空数组，无需在 `fairy.config` 写 `scopeGlobs: []`。

## 参数

| 参数 | 类型 |
| ------ | ------ |
| `scopeGlobs` | `string`[] |

## 返回

`string`[]
