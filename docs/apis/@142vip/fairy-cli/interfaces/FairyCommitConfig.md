[API 参考](../../../index.md) / [@142vip/fairy-cli](../index.md) / FairyCommitConfig

# 接口: FairyCommitConfig

定义于: [fairy-cli/src/config.ts:31](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/config.ts#L31)

`fairy.config` → `commit`：`fa commit` 的默认参数。
命令行显式传入的同名参数优先；Commander 未传入时的内置默认值不会挡住这里。
`types` / `scopes` / `scopeGlobs` / `verify` 仍是校验规则：写了其中任一字段就不再读 `commit-linter.config`。
单包仓库（无 `pnpm-workspace.yaml`）一般只需 `quiet` 等命令参数，不必配置 `scopeGlobs`。

## 继承

- `Omit`\<[`VipCommitLinterConfig`](../../commit-linter/interfaces/VipCommitLinterConfig.md), `"commit"`\>

## 属性

### config? %{#config}%

> `optional` **config?**: `string`

定义于: [fairy-cli/src/config.ts:33](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/config.ts#L33)

`-f,--config`：`commit-linter` 配置文件。有此字段时优先于本对象里的校验字段

***

### dryRun? %{#dryrun}%

> `optional` **dryRun?**: `boolean`

定义于: [fairy-cli/src/config.ts:43](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/config.ts#L43)

`--dry-run`

***

### message? %{#message}%

> `optional` **message?**: `string`

定义于: [fairy-cli/src/config.ts:39](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/config.ts#L39)

`-m,--message`

***

### push? %{#push}%

> `optional` **push?**: `boolean`

定义于: [fairy-cli/src/config.ts:37](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/config.ts#L37)

`-p,--push`

***

### quiet? %{#quiet}%

> `optional` **quiet?**: `boolean`

定义于: [fairy-cli/src/config.ts:35](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/config.ts#L35)

`-q,--quiet`

***

### scope? %{#scope}%

> `optional` **scope?**: `string`[]

定义于: [fairy-cli/src/config.ts:41](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/config.ts#L41)

`-s,--scope`，可多条；有值时优先于 `scopeGlobs`

***

### scopeGlobs? %{#scopeglobs}%

> `optional` **scopeGlobs?**: `string`[]

定义于: [commit-linter/src/config.ts:15](https://github.com/142vip/core-x/blob/next/packages/commit-linter/src/config.ts#L15)

Monorepo 包路径 glob；由 fairy-cli 在存在 `pnpm-workspace.yaml` 时扫描 npm 包名并写入运行时 `scopes`。
不传入 `commitLinter`。单包仓库可省略。

#### 继承自

`Omit.scopeGlobs`

***

### scopes? %{#scopes}%

> `optional` **scopes?**: `string`[]

定义于: [commit-linter/src/commit.interface.ts:98](https://github.com/142vip/core-x/blob/next/packages/commit-linter/src/commit.interface.ts#L98)

允许的 scope；与内置默认 scope 合并去重

#### 继承自

`Omit.scopes`

***

### types? %{#types}%

> `optional` **types?**: `string`[]

定义于: [commit-linter/src/commit.interface.ts:96](https://github.com/142vip/core-x/blob/next/packages/commit-linter/src/commit.interface.ts#L96)

允许的 type；与内置默认 type 合并去重

#### 继承自

`Omit.types`

***

### verify? %{#verify}%

> `optional` **verify?**: (`gitCommit`) => `boolean` \| `void`

定义于: [commit-linter/src/commit.interface.ts:108](https://github.com/142vip/core-x/blob/next/packages/commit-linter/src/commit.interface.ts#L108)

额外校验（在格式与白名单通过后执行）。
返回 `false` 或抛错视为不通过（进程 exit 1）。

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `gitCommit` | [`GitCommitLinter`](../../commit-linter/interfaces/GitCommitLinter.md) |

#### 返回

`boolean` \| `void`

#### 继承自

`Omit.verify`

***

### vip? %{#vip}%

> `optional` **vip?**: `boolean`

定义于: [fairy-cli/src/config.ts:45](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/config.ts#L45)

`--vip`
