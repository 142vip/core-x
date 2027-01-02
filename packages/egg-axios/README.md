# @142vip/egg-axios

[![npm version](https://img.shields.io/npm/v/@142vip/egg-axios?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/egg-axios)

在 Egg.js 的 Controller 或 Service 中复用 Axios 客户端，按服务设置地址、请求头和超时。

## 安装

```shell
# npm
npm install @142vip/egg-axios @142vip/axios @142vip/egg

# pnpm
pnpm add @142vip/egg-axios @142vip/axios @142vip/egg
```

## 快速开始

在 Egg.js 应用的 `config/plugin.js` 中启用插件：

```js
module.exports = {
  axios: {
    enable: true,
    package: '@142vip/egg-axios',
  },
}
```

在 `config/config.default.js` 中配置：

```js
module.exports = {
  axios: {
    client: { baseURL: 'https://api.example.org', timeout: 6000 },
  },
}
```

将 `baseURL` 换成实际服务地址。在 Controller 的异步方法中读取响应：

```js
const client = this.app.axios.getInstance()
const { data } = await client.get('/articles', { params: { page: 1 } })
this.ctx.body = data
```

## 常用配置

默认超时为 5000 毫秒。需要连接多个服务时，将 `client` 换成 `clients`，用 `this.app.axios.getInstance('articles')` 取对应的客户端。

```js
module.exports = {
  axios: {
    clients: {
      articles: { baseURL: 'https://articles.example.org' },
      search: { baseURL: 'https://search.example.org', timeout: 3000 },
    },
  },
}
```

可用 `requestInterceptorsHandler` 和 `responseInterceptorsHandler` 自定义请求和响应处理。

## 参考

- [@142vip/axios](https://www.npmjs.com/package/@142vip/axios)
- [@142vip/egg](https://www.npmjs.com/package/@142vip/egg)

## 许可证

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
