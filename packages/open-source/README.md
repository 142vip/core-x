# @142vip/open-source

[![NPM version](https://img.shields.io/npm/v/@142vip/open-source?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/open-source)

汇集开源项目的仓库地址、常量和枚举。

## 安装

```shell
# npm
npm install @142vip/open-source

# pnpm
pnpm add @142vip/open-source
```

## 功能

- `OPEN_SOURCE_ADDRESS` 枚举：仓库、主页、域名、Docker、备案等地址常量
- `OPEN_SOURCE_AUTHOR` 作者信息对象
- `VipAuthorInfo` 类型

## 站点地址

`OPEN_SOURCE_ADDRESS.SITE_DEPLOY_CORE_X_GITHUB` 指向 GitHub Pages 主站，`SITE_DEPLOY_CORE_X_NETLIFY` 指向备用站。旧版的 `*_VERCEL` 枚举已移除，调用方请改用对应的 `*_GITHUB` 或 `*_NETLIFY`。

## 使用

```ts
import { OPEN_SOURCE_ADDRESS, OPEN_SOURCE_AUTHOR } from '@142vip/open-source'

console.log(OPEN_SOURCE_ADDRESS.GITHUB_REPO_CORE_X)
console.log(OPEN_SOURCE_AUTHOR.name)
```

## 升级

```shell
# 依赖更新
pnpm upgrade @142vip/open-source
```

## 参考

- [@142vip/open-source](https://www.npmjs.com/package/@142vip/open-source)

## 证书

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
