# 读取 CSV

首行是字段名。下面的示例直接解析内存中的 UTF-8 数据。

```ts
import type { CSVOptions } from '@142vip/data-source'
import { Buffer } from 'node:buffer'
import { VipCsv } from '@142vip/data-source'

const options: CSVOptions = {
  file: Buffer.from('id,name\n1,示例', 'utf8'),
  encode: 'utf8',
}

const result = await new VipCsv().getConnectionData(options)
if (result.success)
  console.log(result.data)
else
  console.error(result.message)
```

[返回安装说明](../#安装) · [查看测试用例](https://github.com/142vip/core-x/blob/next/packages/data-source/test/vip-csv.spec.ts)

## 证书

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
