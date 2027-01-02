# @142vip/data-source

[![npm version](https://img.shields.io/npm/v/@142vip/data-source?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/data-source)

通过 `getConnectionData` 查询数据库、请求 HTTP 接口或读取 CSV 文件。

## 安装

```shell
# npm
npm install @142vip/data-source

# pnpm
pnpm add @142vip/data-source
```

## 快速开始

以 MySQL 为例。先准备可访问的 `demo` 数据库，在环境变量中设置 `DB_USER` 和 `DB_PASSWORD`。

```ts
import process from 'node:process'
import { VipMysql } from '@142vip/data-source'

const mysql = new VipMysql()
const result = await mysql.getConnectionData({
  host: '127.0.0.1',
  port: 3306,
  username: process.env.DB_USER ?? '',
  password: process.env.DB_PASSWORD ?? '',
  database: 'demo',
  querySql: 'SELECT 1 AS n',
})

if (result.success) {
  console.log(result.data)
}
else {
  console.error(result.message)
}
```

## 常用配置

- `VipMysql` 查询成功时，结果行在 `result.data` 中。上例返回一行，字段 `n` 的值为 `1`。查询结束后连接会自动关闭。
- `VipCsv` 接收文件的 `Buffer`，把首行作为字段名，跳过空行。已知编码时可传 `encode: 'utf8'` 或 `encode: 'gbk'`。
- `VipHttpApi` 收到 HTTP 200 时直接返回响应体，具体字段由接口决定。其他状态码默认返回 `{ success: false }`。连接失败或自定义 `validateStatus` 拒绝响应时，请在调用处捕获异常。

## 参考

[MySQL](https://github.com/142vip/core-x/blob/next/packages/data-source/docs/sql/vip-mysql.md)、[PostgreSQL](https://github.com/142vip/core-x/blob/next/packages/data-source/docs/sql/vip-postgresql.md)、[KingbaseES](https://github.com/142vip/core-x/blob/next/packages/data-source/docs/sql/vip-kingbase.md)、[MongoDB](https://github.com/142vip/core-x/blob/next/packages/data-source/docs/sql/vip-mongo.md)、[ClickHouse](https://github.com/142vip/core-x/blob/next/packages/data-source/docs/sql/vip-clickhouse.md)、[达梦](https://github.com/142vip/core-x/blob/next/packages/data-source/docs/sql/vip-dameng.md)、[SQL Server](https://github.com/142vip/core-x/blob/next/packages/data-source/docs/sql/vip-mssql.md)、[Oracle](https://github.com/142vip/core-x/blob/next/packages/data-source/docs/sql/vip-oracle.md)、[Db2](https://github.com/142vip/core-x/blob/next/packages/data-source/docs/sql/vip-ibm-db.md)

[阿里云 API 网关](https://github.com/142vip/core-x/blob/next/packages/data-source/docs/apis/vip-ali-gateway-api.md)、[HTTP 请求](https://github.com/142vip/core-x/blob/next/packages/data-source/docs/apis/vip-http-api.md)、[DTable 记录](https://github.com/142vip/core-x/blob/next/packages/data-source/docs/apis/vip-dtable-api.md)、[DTStack API](https://github.com/142vip/core-x/blob/next/packages/data-source/docs/apis/vip-dtstack-api.md)、[读取 CSV](https://github.com/142vip/core-x/blob/next/packages/data-source/docs/csv.md)

## 许可证

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
