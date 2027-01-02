# @142vip/egg-swagger

[![npm version](https://img.shields.io/npm/v/@142vip/egg-swagger?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/egg-swagger)

这个 Egg.js 插件目前只能验证插件加载，不生成 OpenAPI 文档，也不提供 Swagger UI。

## 安装

```shell
# npm
npm install @142vip/egg-swagger @142vip/egg

# pnpm
pnpm add @142vip/egg-swagger @142vip/egg
```

## 快速开始

在 Egg.js 应用的 `config/plugin.js` 中启用插件：

```js
module.exports = {
  swagger: {
    enable: true,
    package: '@142vip/egg-swagger',
  },
}
```

在 `config/config.default.js` 中配置：

```js
module.exports = {
  swagger: {
    client: {},
  },
}
```

重启应用后查看插件初始化日志。当前版本不会注册文档路由，`getInstance()` 也不会返回可调用的 Swagger 客户端。

## 参考

- [@142vip/egg](https://www.npmjs.com/package/@142vip/egg)

## 许可证

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
