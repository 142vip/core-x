# @142vip/data-source

[![NPM version](https://img.shields.io/npm/v/@142vip/data-source?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/data-source)

通用型数据源：SQL / 文档库、HTTP API、CSV 的统一连接与解析。

## 安装

按需安装对应数据库驱动（见 `package.json` peerDependencies）。

```shell
# npm
npm install @142vip/data-source

# pnpm
pnpm add @142vip/data-source
```

## 连接示例

[MySQL](./docs/sql/vip-mysql.md)、[PostgreSQL](./docs/sql/vip-postgresql.md)、[KingbaseES](./docs/sql/vip-kingbase.md)、[MongoDB](./docs/sql/vip-mongo.md)、[ClickHouse](./docs/sql/vip-clickhouse.md)、[达梦](./docs/sql/vip-dameng.md)、[SQL Server](./docs/sql/vip-mssql.md)、[Oracle](./docs/sql/vip-oracle.md)、[Db2](./docs/sql/vip-ibm-db.md)

[阿里云 API 网关](./docs/apis/vip-ali-gateway-api.md)、[HTTP 请求](./docs/apis/vip-http-api.md)、[DTable 记录](./docs/apis/vip-dtable-api.md)、[DTStack API](./docs/apis/vip-dtstack-api.md)、[读取 CSV](./docs/csv.md)

连接器的 `getConnectionData` 返回 `DataSourceParseResponse`。先检查 `success`，成功时从 `data` 取结果，失败时从 `message` 读取原因。

## 使用

```ts
import process from 'node:process'
import { VipMysql } from '@142vip/data-source'

const mysql = new VipMysql()
const result = await mysql.getConnectionData({
  host: '127.0.0.1',
  port: 3306,
  username: 'root',
  password: process.env.DB_PASSWORD ?? '',
  database: 'demo',
  querySql: 'SELECT 1 AS n',
})

if (result.success) {
  console.log(result.data)
}
```

## 升级

```shell
# 依赖更新
pnpm upgrade @142vip/data-source
```

## 证书

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
