# DTable 记录

指定表和视图后，按页读取记录。用 `maxRecords` 限制读取数量。

```ts
import type { DTableApiOptions } from '@142vip/data-source'
import process from 'node:process'
import { VipDTableApi } from '@142vip/data-source'

const options: DTableApiOptions = {
  apiKey: process.env.DTABLE_API_KEY ?? '',
  tableId: 'your-table-id',
  viewId: 'your-view-id',
  maxRecords: 100,
}

const result = await new VipDTableApi().getConnectionData(options)
if (result.success)
  console.log(result.data)
else
  console.error(result.message)
```

[返回安装说明](../../#安装) · [查看测试用例](https://github.com/142vip/core-x/blob/next/packages/data-source/test/vip-dtable-api.spec.ts)

## 证书

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
