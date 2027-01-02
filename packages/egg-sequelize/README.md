# @142vip/egg-sequelize

[![npm version](https://img.shields.io/npm/v/@142vip/egg-sequelize?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/egg-sequelize)

在 Egg.js 中配置 Sequelize 连接，用模型或 SQL 访问数据库。以下示例使用 MySQL。

## 安装

```shell
# npm
npm install @142vip/egg-sequelize @142vip/egg sequelize mysql2

# pnpm
pnpm add @142vip/egg-sequelize @142vip/egg sequelize mysql2
```

## 快速开始

在 Egg.js 应用的 `config/plugin.js` 中启用插件：

```js
module.exports = {
  sequelize: {
    enable: true,
    package: '@142vip/egg-sequelize',
  },
}
```

在 `config/config.default.js` 中配置：

```js
module.exports = {
  sequelize: {
    client: {
      host: 'localhost',
      port: 3306,
      username: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: 'my_db',
      dialect: 'mysql',
    },
  },
}
```

先创建 `my_db` 数据库，设置 `DB_USER` 和 `DB_PASSWORD` 后启动应用。在 Service 的异步方法中检查连接：

```js
const sequelize = await this.app.sequelize.getInstance()
await sequelize.authenticate()
```

## 常用配置

可以用 `connectUri` 提供连接字符串。连接多个数据库时，将配置放入 `clients`，通过 `await this.app.sequelize.getInstance('reports')` 获取指定实例。

## 参考

- [@142vip/egg](https://www.npmjs.com/package/@142vip/egg)
- [Sequelize 文档](https://sequelize.org/)

## 许可证

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
