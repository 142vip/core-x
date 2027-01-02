[API 参考](../../../index.md) / [@142vip/utils](../index.md) / VipNpm

# 变量: VipNpm

> `const` **VipNpm**: `object`

定义于: [packages/utils/src/core/npm.ts:359](https://github.com/142vip/core-x/blob/next/packages/utils/src/core/npm.ts#L359)

## 类型声明

### formatCiPnpmInstallCommand %{#formatcipnpminstallcommand}%

> **formatCiPnpmInstallCommand**: (`args`) => `string`

`fa ci` 的安装命令：始终 `--frozen-lockfile --force`。
`pnpm i --registry <url> --frozen-lockfile --force [--ignore-scripts] [extra]`

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `args` | \{ `extraArgs?`: `string` \| readonly `string`[]; `ignoreScripts?`: `boolean`; `registry`: `string`; \} |
| `args.extraArgs?` | `string` \| readonly `string`[] |
| `args.ignoreScripts?` | `boolean` |
| `args.registry` | `string` |

#### 返回

`string`

### formatVersionStr %{#formatversionstr}%

> **formatVersionStr**: (`template`, `newVersion`) => `string`

接受版本字符串模板（例如“release v”或“This is the %s release”）。
- 如果模板包含任何“%s”占位符，则它们将替换为版本号;
- 否则，版本号将追加到字符串

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `template` | `string` |
| `newVersion` | `string` |

#### 返回

`string`

### getCorepackVersion %{#getcorepackversion}%

> **getCorepackVersion**: () => `Promise`\<`string` \| `null`\>

#### 返回

`Promise`\<`string` \| `null`\>

### getNodeVersion %{#getnodeversion}%

> **getNodeVersion**: () => `Promise`\<`string` \| `null`\>

获取node版本

#### 返回

`Promise`\<`string` \| `null`\>

### getNpmVersion %{#getnpmversion}%

> **getNpmVersion**: () => `Promise`\<`string` \| `null`\>

#### 返回

`Promise`\<`string` \| `null`\>

### getPackageJSONByPnpm %{#getpackagejsonbypnpm}%

> **getPackageJSONByPnpm**: (`pnpmLsCommand`) => [`PackageJSONWithPath`](../interfaces/PackageJSONWithPath.md)[]

获取pnpm ls命令执行后的结果，并返回一个PackageJSON
参考：
- pnpm 命令： https://pnpm.io/cli/list
- filter参数： https://pnpm.io/filtering

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `pnpmLsCommand` | `string` |

#### 返回

[`PackageJSONWithPath`](../interfaces/PackageJSONWithPath.md)[]

### getPnpmVersion %{#getpnpmversion}%

> **getPnpmVersion**: () => `Promise`\<`string` \| `null`\>

#### 返回

`Promise`\<`string` \| `null`\>

### getTurboPackApps %{#getturbopackapps}%

> **getTurboPackApps**: () => `Promise`\<`string`[]\>

获取TurboPack匹配到的所有apps

#### 返回

`Promise`\<`string`[]\>

### getTurboPackVersion %{#getturbopackversion}%

> **getTurboPackVersion**: () => `Promise`\<`string` \| `null`\>

#### 返回

`Promise`\<`string` \| `null`\>

### installByNpm %{#installbynpm}%

> **installByNpm**: (`args`) => `Promise`\<`void`\>

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `args` | \{ `cwd?`: `string`; `force?`: `boolean`; `ignoreScripts?`: `boolean`; `registry?`: `string`; \} |
| `args.cwd?` | `string` |
| `args.force?` | `boolean` |
| `args.ignoreScripts?` | `boolean` |
| `args.registry?` | `string` |

#### 返回

`Promise`\<`void`\>

### installByPnpm %{#installbypnpm}%

> **installByPnpm**: (`args`) => `Promise`\<`void`\>

#### 参数

| 参数 | 类型 | 说明 |
| ------ | ------ | ------ |
| `args` | \{ `corepackNpmRegistry?`: `string`; `cwd?`: `string`; `force?`: `boolean`; `ignoreScripts?`: `boolean`; `registry?`: `string`; \} | - |
| `args.corepackNpmRegistry?` | `string` | 无 pnpm 时经 corepack 启用 |
| `args.cwd?` | `string` | - |
| `args.force?` | `boolean` | - |
| `args.ignoreScripts?` | `boolean` | - |
| `args.registry?` | `string` | - |

#### 返回

`Promise`\<`void`\>

### installForCi %{#installforci}%

> **installForCi**: (`options`) => `Promise`\<`void`\>

对齐 `fa ci`：打印命令与 `COREPACK_REGISTRY`，确保 corepack / pnpm，再执行
`pnpm i --registry <url> --frozen-lockfile --force`。

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `options` | [`VipNpmCiInstallOptions`](../interfaces/VipNpmCiInstallOptions.md) |

#### 返回

`Promise`\<`void`\>

### isBarePackageName %{#isbarepackagename}%

> **isBarePackageName**: (`name`) => `boolean`

只接受裸包名或 @scope/name，排除路径、版本和标签；不检查包是否已发布。

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `name` | `string` |

#### 返回

`boolean`

### isExistNodeJs %{#isexistnodejs}%

> **isExistNodeJs**: () => `Promise`\<`boolean`\>

#### 返回

`Promise`\<`boolean`\>

### isExistNpm %{#isexistnpm}%

> **isExistNpm**: () => `Promise`\<`boolean`\>

#### 返回

`Promise`\<`boolean`\>

### isExistPnpm %{#isexistpnpm}%

> **isExistPnpm**: () => `Promise`\<`boolean`\>

#### 返回

`Promise`\<`boolean`\>

### isExistTurboPack %{#isexistturbopack}%

> **isExistTurboPack**: () => `Promise`\<`boolean`\>

#### 返回

`Promise`\<`boolean`\>

### logInstallToolchain %{#loginstalltoolchain}%

> **logInstallToolchain**: () => `Promise`\<`void`\>

本地 `fa i` 前输出工具链版本（Node / npm / corepack / pnpm）。

#### 返回

`Promise`\<`void`\>

### userLogin %{#userlogin}%

> **userLogin**: (`args`) => `Promise`\<`void`\>

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `args` | \{ `registry`: `string`; \} |
| `args.registry` | `string` |

#### 返回

`Promise`\<`void`\>
