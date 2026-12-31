[API 参考](../../../index.md) / [@142vip/utils](../index.md) / VipPackageJSON

# 变量: VipPackageJSON

> `const` **VipPackageJSON**: `object`

定义于: [packages/utils/src/core/package-json.ts:260](https://github.com/142vip/core-x/blob/next/packages/utils/src/core/package-json.ts#L260)

package.json处理

## 类型声明

### getCurrentVersion %{#getcurrentversion}%

> **getCurrentVersion**: (`cwd?`) => `string` \| `null`

读取package.json文件，获取version字段

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `cwd?` | `string` |

#### 返回

`string` \| `null`

### getPackageJSON %{#getpackagejson}%

> **getPackageJSON**: \<`T`\>(`cwd?`) => `T` & [`PackageJSONMainFest`](../interfaces/PackageJSONMainFest.md)

获取package.json信息

#### 类型参数

| 类型参数 |
| ------ |
| `T` |

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `cwd?` | `string` |

#### 返回

`T` & [`PackageJSONMainFest`](../interfaces/PackageJSONMainFest.md)

### getPackagePath %{#getpackagepath}%

> **getPackagePath**: (`cwd?`) => `string`

获取 package.json 路径。
- 找不到文件时直接退出，保持现有行为不变。

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `cwd?` | `string` |

#### 返回

`string`

### getPkgGreenLabel %{#getpkggreenlabel}%

> **getPkgGreenLabel**: (`pkgName`) => `string`

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `pkgName` | `string` |

#### 返回

`string`

### getPkgRedLabel %{#getpkgredlabel}%

> **getPkgRedLabel**: (`pkgName`) => `string`

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `pkgName` | `string` |

#### 返回

`string`

### getPort %{#getport}%

> **getPort**: (`cwd?`) => `number`

获取port字段，默认3000

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `cwd?` | `string` |

#### 返回

`number`

### getReleaseVersion %{#getreleaseversion}%

> **getReleaseVersion**: (`currentVersion`, `releaseType`) => `string` \| `null`

基于当前版本，生成新的version

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `currentVersion` | `string` |
| `releaseType` | `ReleaseType` |

#### 返回

`string` \| `null`

### getVersionGitTag %{#getversiongittag}%

> **getVersionGitTag**: () => `string` \| `null`

获取仓库Version对应的tag
- 优先从package.json中获取version
- version对应的tag不存在时，再从git记录中获取最新tag

#### 返回

`string` \| `null`

### hasScript %{#hasscript}%

> **hasScript**: (`packageJSON`, `script`) => `boolean`

判断package.json文件中是否存在指定的脚本

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `packageJSON` | [`PackageJSONMainFest`](../interfaces/PackageJSONMainFest.md) |
| `script` | `string` |

#### 返回

`boolean`

### isExistPackageJSON %{#isexistpackagejson}%

> **isExistPackageJSON**: (`cwd?`) => `boolean`

判断package.json是否存在，存在则返回绝对路径

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `cwd?` | `string` |

#### 返回

`boolean`

### isExistPackageLock %{#isexistpackagelock}%

> **isExistPackageLock**: (`cwd?`) => `boolean`

判断package-lock.json是否存在

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `cwd?` | `string` |

#### 返回

`boolean`

### isExistPnpmLock %{#isexistpnpmlock}%

> **isExistPnpmLock**: (`cwd?`) => `boolean`

判断是否存在pnpm-lock.yaml文件

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `cwd?` | `string` |

#### 返回

`boolean`

### isPackageJSON %{#ispackagejson}%

> **isPackageJSON**: (`packageJSON`) => `boolean`

判断是否为package.json读取的JSON对象
- name|version | description  必须存在一个

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `packageJSON` | [`PackageJSONMainFest`](../interfaces/PackageJSONMainFest.md) |

#### 返回

`boolean`

### promptReleaseVersion %{#promptreleaseversion}%

> **promptReleaseVersion**: (`currentVersion`, `preid?`) => `Promise`\<`string`\>

提供选择框，支持用户自动选择version

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `currentVersion` | `string` |
| `preid?` | `string` |

#### 返回

`Promise`\<`string`\>

### replaceOrAddToJSON %{#replaceoraddtojson}%

> **replaceOrAddToJSON**: (`json`, `cwd?`) => `void`

增加或替换JSON数据
- add      增加key、value
- replace  替换某个key的值

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `json` | `Record`\<`string`, `unknown`\> |
| `cwd?` | `string` |

#### 返回

`void`

### runScript %{#runscript}%

> **runScript**: (`scriptName`, `cwd?`) => `Promise`\<`void`\>

执行脚本

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `scriptName` | `string` |
| `cwd?` | `string` |

#### 返回

`Promise`\<`void`\>

### updateVersion %{#updateversion}%

> **updateVersion**: (`newVersion`, `cwd?`) => `void`

更新package.json中的version字段

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `newVersion` | `string` |
| `cwd?` | `string` |

#### 返回

`void`
