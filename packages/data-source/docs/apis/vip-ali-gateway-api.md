# 阿里云 API 网关

网关客户端要求请求方法小写。把 `url` 换成已授权的接口地址，密钥从环境变量读取。

```ts
import type { AliGatewayApiOptions } from '@142vip/data-source'
import process from 'node:process'
import { VipAliGatewayApi } from '@142vip/data-source'

const options: AliGatewayApiOptions = {
  url: 'https://api.example.com/articles',
  method: 'get',
  appKey: process.env.GATEWAY_APP_KEY ?? '',
  appSecret: process.env.GATEWAY_APP_SECRET ?? '',
}

const result = await new VipAliGatewayApi().getConnectionData(options)
if (result.success)
  console.log(result.data)
else
  console.error(result.message)
```

[返回安装说明](../../#安装) · [查看测试用例](https://github.com/142vip/core-x/blob/next/packages/data-source/test/vip-ali-gateway-api.spec.ts)

## 证书

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
