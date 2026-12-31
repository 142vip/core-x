[API 参考](../../../index.md) / [@142vip/fairy-cli](../index.md) / loadCommitLinterConfigForCli

# 函数: loadCommitLinterConfigForCli()

> **loadCommitLinterConfigForCli**(`cliConfigPath?`): [`VipCommitLinterConfig`](../../commit-linter/interfaces/VipCommitLinterConfig.md)

定义于: [fairy-cli/src/utils/commit.util.ts:109](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/utils/commit.util.ts#L109)

加载 commit-linter 配置。优先级：
`fa commit -f`（含 `fairy.config` → `commit.config`）\>
`fairy.config` → `commit` 的校验字段 \>
`commit-linter.config` \> 内置默认。
校验字段存在时不再读取 `commit-linter.config`。

## 参数

| 参数 | 类型 |
| ------ | ------ |
| `cliConfigPath?` | `string` |

## 返回

[`VipCommitLinterConfig`](../../commit-linter/interfaces/VipCommitLinterConfig.md)
