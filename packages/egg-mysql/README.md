# @142vip/egg-mysql

[![npm version](https://img.shields.io/npm/v/@142vip/egg-mysql?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/egg-mysql)

在 Egg.js 中使用 mysql2 连接池。示例连接本地 MySQL，从环境变量读取用户名和密码。

## 安装

```shell
# npm
npm install @142vip/egg-mysql @142vip/egg

# pnpm
pnpm add @142vip/egg-mysql @142vip/egg
```

## 快速开始

在 Egg.js 应用的 `config/plugin.js` 中启用插件：

```js
module.exports = {
  mysql: {
    enable: true,
    package: '@142vip/egg-mysql',
  },
}
```

在 `config/config.default.js` 中配置：

```js
module.exports = {
  mysql: {
    client: {
      host: 'localhost',
      port: 3306,
      userName: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: 'my_db',
    },
  },
}
```

先设置 `DB_USER` 和 `DB_PASSWORD`。在 Controller 的异步方法中验证连接：

```js
const pool = await this.app.mysql.getInstance()
if (!pool)
  throw new Error('MySQL 连接池未初始化')

const [rows] = await pool.query('SELECT 1 AS n')
this.ctx.body = rows
```

## 常用配置

用户名字段是 `userName`，不是 `username`。指定 `database` 时插件会尝试执行 `CREATE DATABASE IF NOT EXISTS`，请检查账号权限。多库使用 `clients`，按名称调用 `await this.app.mysql.getInstance('reports')`。

## 参考

- [@142vip/egg](https://www.npmjs.com/package/@142vip/egg)
- [mysql2 文档](https://sidorares.github.io/node-mysql2/zh-CN/docs)

## 许可证

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
