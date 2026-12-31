[API 参考](../../../index.md) / [@142vip/commit-linter](../index.md) / VipCommitLinterConfig

# 接口: VipCommitLinterConfig

定义于: [commit-linter/src/config.ts:10](https://github.com/142vip/core-x/blob/next/packages/commit-linter/src/config.ts#L10)

配置文件形态：`commitLinter` 字段 + Monorepo 扫描 glob（仅 `fa commit` 使用）。

## 继承

- [`CommitLinterOptions`](CommitLinterOptions.md)

## 属性

### commit? %{#commit}%

> `optional` **commit?**: `string`

定义于: [commit-linter/src/commit.interface.ts:103](https://github.com/142vip/core-x/blob/next/packages/commit-linter/src/commit.interface.ts#L103)

待校验 commit 首行。
省略时读取当前仓库 `.git/COMMIT_EDITMSG` 首行（commit-msg 钩子场景）。

#### 继承自

[`CommitLinterOptions`](CommitLinterOptions.md).[`commit`](CommitLinterOptions.md#commit)

***

### scopeGlobs? %{#scopeglobs}%

> `optional` **scopeGlobs?**: `string`[]

定义于: [commit-linter/src/config.ts:15](https://github.com/142vip/core-x/blob/next/packages/commit-linter/src/config.ts#L15)

Monorepo 包路径 glob；由 fairy-cli 在存在 `pnpm-workspace.yaml` 时扫描 npm 包名并写入运行时 `scopes`。
不传入 `commitLinter`。单包仓库可省略。

***

### scopes? %{#scopes}%

> `optional` **scopes?**: `string`[]

定义于: [commit-linter/src/commit.interface.ts:98](https://github.com/142vip/core-x/blob/next/packages/commit-linter/src/commit.interface.ts#L98)

允许的 scope；与内置默认 scope 合并去重

#### 继承自

[`CommitLinterOptions`](CommitLinterOptions.md).[`scopes`](CommitLinterOptions.md#scopes)

***

### types? %{#types}%

> `optional` **types?**: `string`[]

定义于: [commit-linter/src/commit.interface.ts:96](https://github.com/142vip/core-x/blob/next/packages/commit-linter/src/commit.interface.ts#L96)

允许的 type；与内置默认 type 合并去重

#### 继承自

[`CommitLinterOptions`](CommitLinterOptions.md).[`types`](CommitLinterOptions.md#types)

***

### verify? %{#verify}%

> `optional` **verify?**: (`gitCommit`) => `boolean` \| `void`

定义于: [commit-linter/src/commit.interface.ts:108](https://github.com/142vip/core-x/blob/next/packages/commit-linter/src/commit.interface.ts#L108)

额外校验（在格式与白名单通过后执行）。
返回 `false` 或抛错视为不通过（进程 exit 1）。

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `gitCommit` | [`GitCommitLinter`](GitCommitLinter.md) |

#### 返回

`boolean` \| `void`

#### 继承自

[`CommitLinterOptions`](CommitLinterOptions.md).[`verify`](CommitLinterOptions.md#verify)
