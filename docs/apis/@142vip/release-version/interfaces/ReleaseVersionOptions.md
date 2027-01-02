[API 参考](../../../index.md) / [@142vip/release-version](../index.md) / ReleaseVersionOptions

# 接口: ReleaseVersionOptions

定义于: [release-version/src/releasex.interface.ts:19](https://github.com/142vip/core-x/blob/next/packages/release-version/src/releasex.interface.ts#L19)

`releaseVersion` / CLI 入参

## 属性

### all? %{#all}%

> `optional` **all?**: `boolean`

定义于: [release-version/src/releasex.interface.ts:40](https://github.com/142vip/core-x/blob/next/packages/release-version/src/releasex.interface.ts#L40)

`git commit --all`（提交全部变更，不仅版本文件）

***

### changelog? %{#changelog}%

> `optional` **changelog?**: `boolean`

定义于: [release-version/src/releasex.interface.ts:23](https://github.com/142vip/core-x/blob/next/packages/release-version/src/releasex.interface.ts#L23)

是否生成 `CHANGELOG.md`

***

### changelogPrerelease? %{#changelogprerelease}%

> `optional` **changelogPrerelease?**: `boolean`

定义于: [release-version/src/releasex.interface.ts:25](https://github.com/142vip/core-x/blob/next/packages/release-version/src/releasex.interface.ts#L25)

覆盖 `@142vip/changelog` 的 GitHub Release 预发布标记

***

### commit? %{#commit}%

> `optional` **commit?**: `string` \| `boolean`

定义于: [release-version/src/releasex.interface.ts:32](https://github.com/142vip/core-x/blob/next/packages/release-version/src/releasex.interface.ts#L32)

是否创建 git commit；可为自定义 message
- `%s` 替换为新版本号；无 `%s` 时追加版本号

***

### commitPackageOnly? %{#commitpackageonly}%

> `optional` **commitPackageOnly?**: `boolean`

定义于: [release-version/src/releasex.interface.ts:42](https://github.com/142vip/core-x/blob/next/packages/release-version/src/releasex.interface.ts#L42)

只提交 cwd 中的 package.json，保留其他已暂存文件。

***

### confirm? %{#confirm}%

> `optional` **confirm?**: `boolean`

定义于: [release-version/src/releasex.interface.ts:44](https://github.com/142vip/core-x/blob/next/packages/release-version/src/releasex.interface.ts#L44)

`true` 时发版前交互确认，默认 `true`

***

### currentVersion? %{#currentversion}%

> `optional` **currentVersion?**: `string`

定义于: [release-version/src/releasex.interface.ts:27](https://github.com/142vip/core-x/blob/next/packages/release-version/src/releasex.interface.ts#L27)

指定当前版本（跳过从 `package.json` 读取）

***

### cwd? %{#cwd}%

> `optional` **cwd?**: `string`

定义于: [release-version/src/releasex.interface.ts:48](https://github.com/142vip/core-x/blob/next/packages/release-version/src/releasex.interface.ts#L48)

工作目录，默认 `process.cwd()`

***

### execute? %{#execute}%

> `optional` **execute?**: `string`

定义于: [release-version/src/releasex.interface.ts:52](https://github.com/142vip/core-x/blob/next/packages/release-version/src/releasex.interface.ts#L52)

写入新版本号后、git commit 前执行的 shell 命令

***

### ignoreScripts? %{#ignorescripts}%

> `optional` **ignoreScripts?**: `boolean`

定义于: [release-version/src/releasex.interface.ts:50](https://github.com/142vip/core-x/blob/next/packages/release-version/src/releasex.interface.ts#L50)

忽略 `preversion` / `version` / `postversion` 脚本

***

### preid? %{#preid}%

> `optional` **preid?**: `string`

定义于: [release-version/src/releasex.interface.ts:21](https://github.com/142vip/core-x/blob/next/packages/release-version/src/releasex.interface.ts#L21)

预发布标识（如 `alpha`），默认 CLI 为 `alpha`

***

### push? %{#push}%

> `optional` **push?**: `boolean`

定义于: [release-version/src/releasex.interface.ts:38](https://github.com/142vip/core-x/blob/next/packages/release-version/src/releasex.interface.ts#L38)

是否 push commit / tag 到远程，默认 `true`

***

### recursive? %{#recursive}%

> `optional` **recursive?**: `boolean`

定义于: [release-version/src/releasex.interface.ts:56](https://github.com/142vip/core-x/blob/next/packages/release-version/src/releasex.interface.ts#L56)

递归处理子目录 `package.json`（根发版场景）

***

### scopeName? %{#scopename}%

> `optional` **scopeName?**: `string`

定义于: [release-version/src/releasex.interface.ts:54](https://github.com/142vip/core-x/blob/next/packages/release-version/src/releasex.interface.ts#L54)

Monorepo 子包 npm 名（CHANGELOG scope 过滤）

***

### skipGitVerify? %{#skipgitverify}%

> `optional` **skipGitVerify?**: `boolean`

定义于: [release-version/src/releasex.interface.ts:46](https://github.com/142vip/core-x/blob/next/packages/release-version/src/releasex.interface.ts#L46)

`git commit --no-verify`

***

### tag? %{#tag}%

> `optional` **tag?**: `string` \| `boolean`

定义于: [release-version/src/releasex.interface.ts:36](https://github.com/142vip/core-x/blob/next/packages/release-version/src/releasex.interface.ts#L36)

是否创建 git tag；可为自定义 tag 模板（如 `v%s`）
