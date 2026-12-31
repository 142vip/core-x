# DTStack API

把服务地址和请求路径分开填写。`apiId` 和 `appKey` 使用平台分配的数字编号。

```ts
import type { DTStackAPIOptions } from '@142vip/data-source'
import process from 'node:process'
import { VipDtStackApi } from '@142vip/data-source'

const options: DTStackAPIOptions = {
  url: 'https://api.example.com',
  method: 'GET',
  apiId: 1,
  appKey: 2,
  appSecret: process.env.DTSTACK_APP_SECRET ?? '',
  pathParams: '/articles',
  headerParams: {},
  queryParams: { page: 1 },
  bodyParams: {},
}

const result = await new VipDtStackApi().getConnectionData(options)
if (result.success)
  console.log(result.data)
else
  console.error(result.message)
```

[返回安装说明](../../#安装) · [查看测试用例](https://github.com/142vip/core-x/blob/next/packages/data-source/test/vip-dtstack-api.spec.ts)

## 证书

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
