[API 参考](../../../index.md) / [@142vip/changelog](../index.md) / GithubAPI

# 类: GithubAPI

定义于: [changelog/src/core/apis/github.api.ts:288](https://github.com/142vip/core-x/blob/next/packages/changelog/src/core/apis/github.api.ts#L288)

GitHub REST 与 Release 相关 API

## 构造函数

### constructor

> **new GithubAPI**(): `GithubAPI`

#### 返回

`GithubAPI`

## 属性

### buildGithubReleaseRequestBody %{#buildgithubreleaserequestbody}%

> **buildGithubReleaseRequestBody**: (`options`) => `Record`\<`string`, `unknown`\>

定义于: [changelog/src/core/apis/github.api.ts:292](https://github.com/142vip/core-x/blob/next/packages/changelog/src/core/apis/github.api.ts#L292)

构建 GitHub Release API 请求体
- 非预发布时附带 `make_latest: true`

#### 参数

| 参数 | 类型 | 说明 |
| ------ | ------ | ------ |
| `options` | \{ `content`: `string`; `draft?`: `boolean`; `includeMakeLatest?`: `boolean`; `name`: `string`; `prerelease?`: `boolean`; `tag`: `string`; \} | - |
| `options.content` | `string` | - |
| `options.draft?` | `boolean` | - |
| `options.includeMakeLatest?` | `boolean` | 仅 POST 新建 Release 时可传 `make_latest`；PATCH 携带会触发 422 |
| `options.name` | `string` | - |
| `options.prerelease?` | `boolean` | - |
| `options.tag` | `string` | - |

#### 返回

`Record`\<`string`, `unknown`\>

***

### createGithubRelease %{#creategithubrelease}%

> **createGithubRelease**: (`options`) => `Promise`\<`void`\>

定义于: [changelog/src/core/apis/github.api.ts:297](https://github.com/142vip/core-x/blob/next/packages/changelog/src/core/apis/github.api.ts#L297)

创建或更新 GitHub Release

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `options` | \{ `baseUrlApi`: `string`; `content`: `string`; `draft?`: `boolean`; `name`: `string`; `prerelease?`: `boolean`; `repo`: `string`; `tag`: `string`; `token`: `string`; \} |
| `options.baseUrlApi` | `string` |
| `options.content` | `string` |
| `options.draft?` | `boolean` |
| `options.name` | `string` |
| `options.prerelease?` | `boolean` |
| `options.repo` | `string` |
| `options.tag` | `string` |
| `options.token` | `string` |

#### 返回

`Promise`\<`void`\>

***

### fetchGitHubJson %{#fetchgithubjson}%

> **fetchGitHubJson**: \<`T`\>(`url`, `init`) => `Promise`\<`T`\>

定义于: [changelog/src/core/apis/github.api.ts:293](https://github.com/142vip/core-x/blob/next/packages/changelog/src/core/apis/github.api.ts#L293)

GitHub REST 请求（Node 18+ 原生 fetch）

#### 类型参数

| 类型参数 |
| ------ |
| `T` |

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `url` | `string` |
| `init` | \{ `body?`: `Record`\<`string`, `unknown`\>; `method?`: `string`; `token?`: `string`; \} |
| `init.body?` | `Record`\<`string`, `unknown`\> |
| `init.method?` | `string` |
| `init.token?` | `string` |

#### 返回

`Promise`\<`T`\>

***

### generateReleaseUrl %{#generatereleaseurl}%

> **generateReleaseUrl**: (`markdown`, `config`) => `string`

定义于: [changelog/src/core/apis/github.api.ts:291](https://github.com/142vip/core-x/blob/next/packages/changelog/src/core/apis/github.api.ts#L291)

生成 GitHub Web「新建 Release」链接（token 缺失时手动发布）

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `markdown` | `string` |
| `config` | \{ `baseUrl`: `string`; `name`: `string`; `prerelease`: `boolean`; `repo`: `string`; `to`: `string`; \} |
| `config.baseUrl` | `string` |
| `config.name` | `string` |
| `config.prerelease` | `boolean` |
| `config.repo` | `string` |
| `config.to` | `string` |

#### 返回

`string`

***

### getAuthorInfo %{#getauthorinfo}%

> **getAuthorInfo**: (`options`, `info`) => `Promise`\<[`GitAuthorInfo`](../interfaces/GitAuthorInfo.md)\>

定义于: [changelog/src/core/apis/github.api.ts:289](https://github.com/142vip/core-x/blob/next/packages/changelog/src/core/apis/github.api.ts#L289)

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `options` | \{ `baseUrlApi`: `string`; `repo`: `string`; `token`: `string`; \} |
| `options.baseUrlApi` | `string` |
| `options.repo` | `string` |
| `options.token` | `string` |
| `info` | [`GitAuthorInfo`](../interfaces/GitAuthorInfo.md) |

#### 返回

`Promise`\<[`GitAuthorInfo`](../interfaces/GitAuthorInfo.md)\>

***

### getHeaders %{#getheaders}%

> **getHeaders**: (`token`) => `object`

定义于: [changelog/src/core/apis/github.api.ts:295](https://github.com/142vip/core-x/blob/next/packages/changelog/src/core/apis/github.api.ts#L295)

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `token` | `string` |

#### 返回

`object`

##### accept

> **accept**: `string` = `'application/vnd.github.v3+json'`

##### authorization

> **authorization**: `string`

***

### isExistTag %{#isexisttag}%

> **isExistTag**: (`tag`, `options`) => `Promise`\<`boolean`\>

定义于: [changelog/src/core/apis/github.api.ts:290](https://github.com/142vip/core-x/blob/next/packages/changelog/src/core/apis/github.api.ts#L290)

检查远程 tag 是否存在

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `tag` | `string` |
| `options` | \{ `baseUrlApi`: `string`; `repo`: `string`; `token`: `string`; \} |
| `options.baseUrlApi` | `string` |
| `options.repo` | `string` |
| `options.token` | `string` |

#### 返回

`Promise`\<`boolean`\>

***

### printReleaseUrl %{#printreleaseurl}%

> **printReleaseUrl**: (`webUrl`, `success`) => `void`

定义于: [changelog/src/core/apis/github.api.ts:294](https://github.com/142vip/core-x/blob/next/packages/changelog/src/core/apis/github.api.ts#L294)

#### 参数

| 参数 | 类型 | 默认值 |
| ------ | ------ | ------ |
| `webUrl` | `string` | `undefined` |
| `success` | `boolean` | `true` |

#### 返回

`void`

***

### resolveAuthors %{#resolveauthors}%

> **resolveAuthors**: (`commits`, `options`) => `Promise`\<[`GitAuthorInfo`](../interfaces/GitAuthorInfo.md)[]\>

定义于: [changelog/src/core/apis/github.api.ts:296](https://github.com/142vip/core-x/blob/next/packages/changelog/src/core/apis/github.api.ts#L296)

为 commit 列表解析 GitHub 贡献者 login

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `commits` | [`Commit`](../interfaces/Commit.md)[] |
| `options` | \{ `baseUrlApi`: `string`; `repo`: `string`; `token?`: `string`; \} |
| `options.baseUrlApi` | `string` |
| `options.repo` | `string` |
| `options.token?` | `string` |

#### 返回

`Promise`\<[`GitAuthorInfo`](../interfaces/GitAuthorInfo.md)[]\>
