[API 参考](../../../index.md) / [@142vip/utils](../index.md) / VipGit

# 变量: VipGit

> `const` **VipGit**: `object`

定义于: [packages/utils/src/core/git.ts:252](https://github.com/142vip/core-x/blob/next/packages/utils/src/core/git.ts#L252)

Git业务相关

## 类型声明

### convertEmoji %{#convertemoji}%

> **convertEmoji**: (`content`, `withSpace?`) => `string`

git emoji表情转换
参考：https://www.npmjs.com/package/convert-gitmoji

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `content` | `string` |
| `withSpace?` | `boolean` \| `"leading"` \| `"trailing"` \| `"both"` |

#### 返回

`string`

### execCommit %{#execcommit}%

> **execCommit**: (`args`) => `void`

提交操作

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `args` | `string`[] |

#### 返回

`void`

### execPush %{#execpush}%

> **execPush**: (`args`) => `void`

推送操作
- 推送分支
- 推送tag标签  --tags

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `args` | `string`[] |

#### 返回

`void`

### execTag %{#exectag}%

> **execTag**: (`args`) => `void`

标签操作

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `args` | `string`[] |

#### 返回

`void`

### getCommitFirstLineMsg %{#getcommitfirstlinemsg}%

> **getCommitFirstLineMsg**: () => `string`

获取commit信息中的第一行内容
- 去除空行
- 去除换行符

#### 返回

`string`

### getCommitLogs %{#getcommitlogs}%

> **getCommitLogs**: (`latestTag`, `branch?`) => `string`[]

获取某个分支上的commit日志

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `latestTag` | `string` |
| `branch?` | `string` |

#### 返回

`string`[]

### getCommitTrimMsg %{#getcommittrimmsg}%

> **getCommitTrimMsg**: () => `string`

获取commit信息
- 去除空行

#### 返回

`string`

### getCurrentBranch %{#getcurrentbranch}%

> **getCurrentBranch**: () => `string`

获取当前分支

#### 返回

`string`

### getGitHubRepo %{#getgithubrepo}%

> **getGitHubRepo**: (`baseUrl`) => `string`

获取github仓库

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `baseUrl` | `string` |

#### 返回

`string`

### getLastMatchingTag %{#getlastmatchingtag}%

> **getLastMatchingTag**: (`inputTag`) => `string` \| `undefined`

获取最近一次tag标签

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `inputTag` | `string` |

#### 返回

`string` \| `undefined`

### getRecentCommit %{#getrecentcommit}%

> **getRecentCommit**: () => [`GitInfo`](../interfaces/GitInfo.md)

获取最近一次Git提交信息【包含merge信息】
- 短哈希值
- 提交信息

#### 返回

[`GitInfo`](../interfaces/GitInfo.md)

### getRecentCommitHash %{#getrecentcommithash}%

> **getRecentCommitHash**: () => `string`

获取最近一次提交的完整哈希值

#### 返回

`string`

### getRecentCommitsByScope %{#getrecentcommitsbyscope}%

> **getRecentCommitsByScope**: (`gitScope`) => `string`[]

获取分支最近的一次GitTag标记到Head标记之间的git commit信息

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `gitScope` | `string` |

#### 返回

`string`[]

### getRecentCommitShortHash %{#getrecentcommitshorthash}%

> **getRecentCommitShortHash**: () => `string`

获取最近一次提交的短哈希值

#### 返回

`string`

### getRemoteNames %{#getremotenames}%

> **getRemoteNames**: () => `string`[]

列出所有的remote信息

#### 返回

`string`[]

### getTagInHead %{#gettaginhead}%

> **getTagInHead**: () => `string` \| `null`

获取指向当前提交（HEAD）的所有标签

#### 返回

`string` \| `null`

### getTags %{#gettags}%

> **getTags**: () => `string`[]

获取所有tag标签

#### 返回

`string`[]

### isPrerelease %{#isprerelease}%

> **isPrerelease**: (`version`) => `boolean`

是否预发布

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `version` | `string` |

#### 返回

`boolean`

### isRepoShallow %{#isreposhallow}%

> **isRepoShallow**: () => `boolean`

判断仓库是否克隆太浅

#### 返回

`boolean`

### parseCommitMsg %{#parsecommitmsg}%

> **parseCommitMsg**: (`message`) => [`GitCommit`](../interfaces/GitCommit.md) \| `null`

解析Git提交信息

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `message` | `string` |

#### 返回

[`GitCommit`](../interfaces/GitCommit.md) \| `null`

### validateBranch %{#validatebranch}%

> **validateBranch**: (`allowBranch?`) => `void`

检测当前分支，是否允许操作的分支，默认：main|next|master

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `allowBranch?` | `string` \| `string`[] |

#### 返回

`void`
