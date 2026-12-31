# MongoDB

查询 `demo.books` 集合，最多返回 10 条记录。请先设置 `DB_PASSWORD`。

```ts
import type { MongoDBOptions } from '@142vip/data-source'
import process from 'node:process'
import { VipMongo } from '@142vip/data-source'

const options: MongoDBOptions = {
  host: '127.0.0.1',
  port: 27017,
  username: 'reader',
  password: process.env.DB_PASSWORD ?? '',
  database: 'demo',
  table: 'books',
  findOptions: { limit: 10 },
}

const result = await new VipMongo().getConnectionData(options)
if (result.success)
  console.log(result.data)
else
  console.error(result.message)
```

[返回安装说明](../../#安装) · [查看测试用例](https://github.com/142vip/core-x/blob/next/packages/data-source/test/sql/vip-mongo.spec.ts)

## 证书

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
