[API 参考](../../../index.md) / [@142vip/utils](../index.md) / VipConfig

# 类: VipConfig

定义于: [packages/utils/src/pkgs/config.ts:8](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/config.ts#L8)

配置加载

## 构造函数

### constructor

> **new VipConfig**(): `VipConfig`

#### 返回

`VipConfig`

## 方法

### loadCliConfig() %{#loadcliconfig}%

> **loadCliConfig**\<`T`\>(`configName`, `defaultValue`, `cosmiconfigOptions?`): `T`

定义于: [packages/utils/src/pkgs/config.ts:14](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/config.ts#L14)

加载配置
- 本地配置，形如：xxx.config.ts
- 包配置，package.json中的xxx字段

#### 类型参数

| 类型参数 |
| ------ |
| `T` |

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `configName` | `string` |
| `defaultValue` | `any` |
| `cosmiconfigOptions?` | `Partial`\<`OptionsSync`\> |

#### 返回

`T`

***

### loadConfig() %{#loadconfig}%

> **loadConfig**\<`T`\>(`configName`, `cosmiconfigOptions?`): `T` \| `undefined`

定义于: [packages/utils/src/pkgs/config.ts:27](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/config.ts#L27)

加载cli配置

#### 类型参数

| 类型参数 |
| ------ |
| `T` |

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `configName` | `string` |
| `cosmiconfigOptions?` | `Partial`\<`OptionsSync`\> |

#### 返回

`T` \| `undefined`

***

### loadConfigAtPath() %{#loadconfigatpath}%

> **loadConfigAtPath**\<`T`\>(`configName`, `filepath`): `T` \| `undefined`

定义于: [packages/utils/src/pkgs/config.ts:37](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/config.ts#L37)

从指定配置文件路径加载（`fa lint -f` / `fa commit -f` 等 CLI 显式 `-f`）

#### 类型参数

| 类型参数 |
| ------ |
| `T` |

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `configName` | `string` |
| `filepath` | `string` |

#### 返回

`T` \| `undefined`

***

### mergeCommanderConfig() %{#mergecommanderconfig}%

> **mergeCommanderConfig**\<`T`\>(`cliConfig`, `commanderConfig`): `T`

定义于: [packages/utils/src/pkgs/config.ts:66](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/config.ts#L66)

合并配置

#### 类型参数

| 类型参数 |
| ------ |
| `T` |

#### 参数

| 参数 | 类型 | 说明 |
| ------ | ------ | ------ |
| `cliConfig` | `Partial`\<`T`\> | cli自定义配置 |
| `commanderConfig` | `Partial`\<`T`\> | 用户在cli终端输入的配置 |

#### 返回

`T`

***

### searchConfigFilePath() %{#searchconfigfilepath}%

> **searchConfigFilePath**(`configName`, `cosmiconfigOptions?`): `string` \| `undefined`

定义于: [packages/utils/src/pkgs/config.ts:47](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/config.ts#L47)

已发现的配置文件绝对路径（供 ESLint 等需要 `--config` 路径的 CLI）

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `configName` | `string` |
| `cosmiconfigOptions?` | `Partial`\<`OptionsSync`\> |

#### 返回

`string` \| `undefined`
