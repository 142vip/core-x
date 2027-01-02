# @142vip/egg

[![npm version](https://img.shields.io/npm/v/@142vip/egg?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/egg)

为 Egg.js 插件提供启动基类和实例管理。只需要访问数据库或发送请求时，可直接安装对应插件。

## 安装

```shell
# npm
npm install @142vip/egg

# pnpm
pnpm add @142vip/egg
```

## 快速开始

以 HTTP 插件为例。在插件自己的 `config/config.default.js` 中声明默认配置：

```js
const { defaultPluginConfig } = require('@142vip/egg')
const { name } = require('../package.json')

module.exports = {
  axios: defaultPluginConfig(name, { client: { timeout: 5000 } }),
}
```

在插件的 `app.js` 注册工厂。这里用一个简单对象演示实例挂载，不会发起网络请求。

```js
const { EggPluginBoot, RegisterEggPluginName } = require('@142vip/egg')

module.exports = class extends EggPluginBoot {
  constructor(app) {
    super({
      appOrAgent: app,
      pluginName: RegisterEggPluginName.EGG_AXIOS,
      createEggPluginInstance: config => ({ timeout: config.timeout }),
    })
  }
}
```

在应用中启用该插件后，`app.axios.getInstance().timeout` 的值为 `5000`。示例使用了 `axios` 这个名称，不要同时启用同名插件。

## 常用配置

单实例使用 `client`，名称为 `default`。多实例使用 `clients`，通过 `getInstance('名称')` 取值。`getInstanceNames()` 列出名称，`getInstances()` 返回全部实例。工厂是异步函数时，调用方需要等待它返回的 Promise。

## 参考

- [Egg.js 应用启动](https://www.eggjs.org/zh-CN/basics/app-start)
- [HTTP 请求](https://www.npmjs.com/package/@142vip/egg-axios)
- [MySQL 连接池](https://www.npmjs.com/package/@142vip/egg-mysql)
- [Redis 客户端](https://www.npmjs.com/package/@142vip/egg-redis)

## 许可证

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
