[API 参考](../../../index.md) / [@142vip/changelog](../index.md) / ChangelogApi

# 类: ChangelogApi

定义于: [changelog/src/core/apis/changelog.api.ts:15](https://github.com/142vip/core-x/blob/next/packages/changelog/src/core/apis/changelog.api.ts#L15)

CHANGELOG 生成、写盘与 GitHub Release 流程。
对外由 `changelogApi` 单例导出；`fa changelog` 与独立 bin 共用。

## 构造函数

### constructor

> **new ChangelogApi**(): `ChangelogApi`

#### 返回

`ChangelogApi`

## 方法

### changelogCoreHandler() %{#changelogcorehandler}%

> **changelogCoreHandler**(`cliOptions`): `Promise`\<`void`\>

定义于: [changelog/src/core/apis/changelog.api.ts:74](https://github.com/142vip/core-x/blob/next/packages/changelog/src/core/apis/changelog.api.ts#L74)

CLI 主流程：生成内容 →（可选）写文件 →（可选）发布 GitHub Release

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `cliOptions` | [`ChangelogCliOptions`](../interfaces/ChangelogCliOptions.md) |

#### 返回

`Promise`\<`void`\>

***

### generateChangelogInfo() %{#generatechangeloginfo}%

> **generateChangelogInfo**(`config`): `Promise`\<[`GenerateChangelogResult`](../interfaces/GenerateChangelogResult.md)\>

定义于: [changelog/src/core/apis/changelog.api.ts:17](https://github.com/142vip/core-x/blob/next/packages/changelog/src/core/apis/changelog.api.ts#L17)

生成 CHANGELOG 正文与 Release 元数据（不写文件、不创建 GitHub Release）

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `config` | [`ChangelogGenerateOptions`](../interfaces/ChangelogGenerateOptions.md) |

#### 返回

`Promise`\<[`GenerateChangelogResult`](../interfaces/GenerateChangelogResult.md)\>

***

### upsertChangelogDoc() %{#upsertchangelogdoc}%

> **upsertChangelogDoc**(`outputPath`, `markdown`, `releaseVersionName`, `markdownHeader`): `Promise`\<`void`\>

定义于: [changelog/src/core/apis/changelog.api.ts:43](https://github.com/142vip/core-x/blob/next/packages/changelog/src/core/apis/changelog.api.ts#L43)

在已有 CHANGELOG.md 顶部插入新版本节

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `outputPath` | `string` |
| `markdown` | `string` |
| `releaseVersionName` | `string` |
| `markdownHeader` | `string` |

#### 返回

`Promise`\<`void`\>

***

### writeChangelogFile() %{#writechangelogfile}%

> **writeChangelogFile**(`cliOptions`): `Promise`\<[`GenerateChangelogResult`](../interfaces/GenerateChangelogResult.md)\>

定义于: [changelog/src/core/apis/changelog.api.ts:140](https://github.com/142vip/core-x/blob/next/packages/changelog/src/core/apis/changelog.api.ts#L140)

仅写入 CHANGELOG.md，不触发 GitHub Release（`fa release` / `release-version` 集成）

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `cliOptions` | [`ChangelogCliOptions`](../interfaces/ChangelogCliOptions.md) |

#### 返回

`Promise`\<[`GenerateChangelogResult`](../interfaces/GenerateChangelogResult.md)\>
