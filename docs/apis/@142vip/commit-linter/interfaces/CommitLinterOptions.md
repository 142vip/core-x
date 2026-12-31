[API 参考](../../../index.md) / [@142vip/commit-linter](../index.md) / CommitLinterOptions

# 接口: CommitLinterOptions

定义于: [commit-linter/src/commit.interface.ts:94](https://github.com/142vip/core-x/blob/next/packages/commit-linter/src/commit.interface.ts#L94)

`commitLinter` 入参：白名单、待校验首行与自定义 `verify`。

## 派生类型

- [`VipCommitLinterConfig`](VipCommitLinterConfig.md)

## 属性

### commit? %{#commit}%

> `optional` **commit?**: `string`

定义于: [commit-linter/src/commit.interface.ts:103](https://github.com/142vip/core-x/blob/next/packages/commit-linter/src/commit.interface.ts#L103)

待校验 commit 首行。
省略时读取当前仓库 `.git/COMMIT_EDITMSG` 首行（commit-msg 钩子场景）。

***

### scopes? %{#scopes}%

> `optional` **scopes?**: `string`[]

定义于: [commit-linter/src/commit.interface.ts:98](https://github.com/142vip/core-x/blob/next/packages/commit-linter/src/commit.interface.ts#L98)

允许的 scope；与内置默认 scope 合并去重

***

### types? %{#types}%

> `optional` **types?**: `string`[]

定义于: [commit-linter/src/commit.interface.ts:96](https://github.com/142vip/core-x/blob/next/packages/commit-linter/src/commit.interface.ts#L96)

允许的 type；与内置默认 type 合并去重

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
