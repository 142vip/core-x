# @142vip/utils

[![npm version](https://img.shields.io/npm/v/@142vip/utils?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/utils)

在 Node.js 和浏览器中处理日期、对象和字符串。命令行、文件系统和 Git 工具仅在 Node.js 中提供。

## 安装

```shell
# npm
npm install @142vip/utils

# pnpm
pnpm add @142vip/utils
```

## 快速开始

```ts
import { vipLodash } from '@142vip/utils'

const data = vipLodash.omitUndefined({ name: 'Ada', age: 0, city: undefined })
console.log(data) // { name: 'Ada', age: 0 }
```

只会移除值为 `undefined` 的字段，`null`、`false` 和 `0` 都会保留。

## 常用配置

### 选择入口

- `@142vip/utils`：在支持 `browser` 条件的打包器中自动使用浏览器版本。
- `@142vip/utils/browser`：显式使用浏览器入口，可调用 `vipDayjs`、`vipLodash` 和 `vipNanoId`。
- `@142vip/utils/node`：用于脚本和服务端，提供 `VipGit`、`VipNpm`、`VipNodeJS` 和 `VipMonorepo`。
- `@142vip/utils/enums`：直接导入 `TimeDurationMs`、`HttpStatus` 等枚举。

### 为页面生成图标

在站点配置或数据加载器中调用 `@142vip/utils/icons`。如果页面已用 Element Plus，优先选用 `ElIcon` 和 `@element-plus/icons-vue`。其他页面可在构建时选取 Lucide 图标。

```ts
import { VipIcons } from '@142vip/utils/icons'

const icon = VipIcons.svg('book-open')
const image = VipIcons.dataUrl('package')
const label = VipIcons.navLabel('house', '首页')
```

`svg` 返回内联 SVG，`dataUrl` 可直接用于图片的 `src`，`navLabel` 返回带图标和纯文本标题的 HTML。图标名既可写 `house`，也可写 `lucide:house`。名称无效时构建会报错。只把生成的字符串交给页面，避免将整套图标打包进浏览器。

### 判断 npm 包名

在 Node.js 脚本里拼接仓库地址前，用 `VipNpm.isBarePackageName` 区分包名和安装参数。它只检查格式，不查询 npm，也不判断名称是否可注册。

```ts
import { VipNpm } from '@142vip/utils'

VipNpm.isBarePackageName('@142vip/utils') // true
VipNpm.isBarePackageName('vue@latest') // false
VipNpm.isBarePackageName('../utils') // false
```

### 查看本地工具和工作区

在仓库根目录运行以下脚本，列出当前项目的 `package.json` 文件。

```ts
import { VipMonorepo, VipNpm } from '@142vip/utils'

const version = await VipNpm.getPnpmVersion()
console.log(version ?? '未检测到 pnpm')
console.log(VipMonorepo.getPackageJSONPathList())
```

单包项目返回 `['package.json']`。如果根目录有 `pnpm-workspace.yaml`，还会调用 `pnpm ls` 查询子包。返回路径相对于当前目录，例如 `packages/utils/package.json`。如果 pnpm 不可用，只列出当前目录中已有的清单。

## 许可证

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
