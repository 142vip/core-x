[API 参考](../../../index.md) / [@142vip/fairy-cli](../index.md) / resolveCommitLinterRuntime

# 函数: resolveCommitLinterRuntime()

> **resolveCommitLinterRuntime**(`fileConfig`, `options`): [`CommitLinterRuntime`](../interfaces/CommitLinterRuntime.md)

定义于: [fairy-cli/src/utils/commit.util.ts:233](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/utils/commit.util.ts#L233)

合并 cosmiconfig 与用户 CLI：`-s` 或配置 `scopeGlobs` 时扫描 Monorepo 包名写入 `scopes`。
CLI `-s` 优先于配置文件中的 `scopeGlobs`。
单包仓库自动跳过内置 Monorepo `scopeGlobs`，只做 Conventional Commits 格式校验（除非配置了 `types` / `scopes` / `verify`）。

## 参数

| 参数 | 类型 |
| ------ | ------ |
| `fileConfig` | [`VipCommitLinterConfig`](../../commit-linter/interfaces/VipCommitLinterConfig.md) |
| `options` | \{ `scopeGlobs`: `string`[]; \} |
| `options.scopeGlobs` | `string`[] |

## 返回

[`CommitLinterRuntime`](../interfaces/CommitLinterRuntime.md)
