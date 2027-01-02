# @142vip/egg-validate

[![npm version](https://img.shields.io/npm/v/@142vip/egg-validate?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/egg-validate)

这个 Egg.js 插件目前只初始化空的 Joi 规则，没有提供请求参数校验接口。

## 安装

```shell
# npm
npm install @142vip/egg-validate @142vip/egg joi

# pnpm
pnpm add @142vip/egg-validate @142vip/egg joi
```

## 快速开始

在 Egg.js 应用的 `config/plugin.js` 中启用插件：

```js
module.exports = {
  validate: {
    enable: true,
    package: '@142vip/egg-validate',
  },
}
```

在 `config/config.default.js` 中配置：

```js
module.exports = {
  validate: {
    client: {},
  },
}
```

应用必须显式配置 `validate`。插件加载成功不代表参数已通过校验。需要校验请求时，请直接调用 Joi。

## 常用配置

例如，在 Controller 的异步方法里校验页码：

```js
const Joi = require('joi')

const schema = Joi.object({ page: Joi.number().integer().min(1).required() })
const query = await schema.validateAsync(this.ctx.query)
```

## 参考

- [@142vip/egg](https://www.npmjs.com/package/@142vip/egg)
- [joi](https://joi.dev/)

## 许可证

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
