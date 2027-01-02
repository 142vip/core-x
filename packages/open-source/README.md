# @142vip/open-source

[![npm version](https://img.shields.io/npm/v/@142vip/open-source?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/open-source)

在站点导航或页脚中引用 142VIP 的仓库、文档站和作者信息。

## 安装

```shell
# npm
npm install @142vip/open-source

# pnpm
pnpm add @142vip/open-source
```

## 快速开始

```ts
import { OPEN_SOURCE_ADDRESS, OPEN_SOURCE_AUTHOR } from '@142vip/open-source'

console.log(OPEN_SOURCE_ADDRESS.GITHUB_REPO_CORE_X)
console.log(OPEN_SOURCE_AUTHOR.name)
```

`OPEN_SOURCE_ADDRESS.SITE_DEPLOY_CORE_X_GITHUB` 指向 GitHub Pages 主站，`SITE_DEPLOY_CORE_X_NETLIFY` 指向备用站。旧版的 `*_VERCEL` 枚举已移除，调用方请改用对应的 `*_GITHUB` 或 `*_NETLIFY`。

## 许可证

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
