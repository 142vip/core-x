[API 参考](../../../index.md) / [@142vip/utils](../index.md) / VipMonorepo

# 变量: VipMonorepo

> `const` **VipMonorepo**: `object`

定义于: [packages/utils/src/core/monorepo.ts:118](https://github.com/142vip/core-x/blob/next/packages/utils/src/core/monorepo.ts#L118)

## 类型声明

### getPackageJSONPathList %{#getpackagejsonpathlist}%

> **getPackageJSONPathList**: () => `string`[]

获取monorepo下所有包的package.json，返回所有包的路径列表

#### 返回

`string`[]

### getPkgJSONPath %{#getpkgjsonpath}%

> **getPkgJSONPath**: (`pkgName`, `filter?`, `options?`) => [`PackageJSONWithPath`](../interfaces/PackageJSONWithPath.md) \| `undefined`

获取某个包的PkgJSON信息

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `pkgName` | `string` |
| `filter?` | `string` \| `string`[] |
| `options?` | [`VipMonorepoPkgQueryOptions`](../interfaces/VipMonorepoPkgQueryOptions.md) |

#### 返回

[`PackageJSONWithPath`](../interfaces/PackageJSONWithPath.md) \| `undefined`

### getPkgNames %{#getpkgnames}%

> **getPkgNames**: (`filter?`, `options?`) => `string`[]

获取所有包名
- 仅仅支持pnpm
参考命令：`pnpm ls --json --only-projects ${filter} --depth -1`

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `filter?` | `string` \| `string`[] |
| `options?` | [`VipMonorepoPkgQueryOptions`](../interfaces/VipMonorepoPkgQueryOptions.md) |

#### 返回

`string`[]

### getReleasePkgJSON %{#getreleasepkgjson}%

> **getReleasePkgJSON**: (`filter?`, `options?`) => [`PackageJSONWithPath`](../interfaces/PackageJSONWithPath.md)[]

获取发布的包名
参考：
- pnpm 命令： https://pnpm.io/cli/list
- filter参数： https://pnpm.io/filtering

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `filter?` | `string` \| `string`[] |
| `options?` | [`VipMonorepoPkgQueryOptions`](../interfaces/VipMonorepoPkgQueryOptions.md) |

#### 返回

[`PackageJSONWithPath`](../interfaces/PackageJSONWithPath.md)[]
