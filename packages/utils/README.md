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

### 判断 npm 包名

在 Node.js 脚本里拼接仓库地址前，用 `VipNpm.isBarePackageName` 区分包名和安装参数。它只检查格式，不查询 npm，也不判断名称是否可注册。

```ts
import { VipNpm } from '@142vip/utils'

VipNpm.isBarePackageName('@142vip/utils') // true
VipNpm.isBarePackageName('vue@latest') // false
VipNpm.isBarePackageName('../utils') // false
```

## 许可证

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
