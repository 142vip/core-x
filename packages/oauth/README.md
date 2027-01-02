# @142vip/oauth2.0

[![npm version](https://img.shields.io/npm/v/@142vip/oauth2.0?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/oauth2.0)

`StandardOauthV2` 仅提供 OAuth 2.0 方法定义，尚未实现授权、令牌交换或身份验证。请勿用于登录或访问控制。

## 安装

```shell
# npm
npm install @142vip/oauth2.0

# pnpm
pnpm add @142vip/oauth2.0
```

## 快速开始

如需检查接口形状，可以导入类并查看方法。

```ts
import { StandardOauthV2 } from '@142vip/oauth2.0'

const oauth = new StandardOauthV2()
console.log(typeof oauth.authorize) // function
```

`authorize`、`getToken`、`authenticate`、`refreshToken` 都不会发起请求或返回令牌。

## 参考

- [OAuth 2.0 RFC 6749](https://datatracker.ietf.org/doc/html/rfc6749)

## 许可证

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
