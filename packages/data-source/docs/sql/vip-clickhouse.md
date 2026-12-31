# ClickHouse

将连接参数换成本地实例的配置，密码从环境变量 `DB_PASSWORD` 读取。先执行一条简单查询，确认连接可用。

```ts
import type { ClickHouseOptions } from '@142vip/data-source'
import process from 'node:process'
import { VipClickhouse } from '@142vip/data-source'

const options: ClickHouseOptions = {
  host: '127.0.0.1',
  port: 8123,
  username: 'reader',
  password: process.env.DB_PASSWORD ?? '',
  database: 'default',
  querySql: 'SELECT 1',
}

const result = await new VipClickhouse().getConnectionData(options)
if (result.success)
  console.log(result.data)
else
  console.error(result.message)
```

[返回安装说明](../../#安装) · [查看测试用例](https://github.com/142vip/core-x/blob/next/packages/data-source/test/sql/vip-clickhouse.spec.ts)

## 证书

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
