# HTTP 请求

泛型参数描述响应数据，不是请求配置。下面的接口应返回文章列表。

```ts
import type { HttpApiOptions } from '@142vip/data-source'
import { VipHttpApi } from '@142vip/data-source'

const options: HttpApiOptions = {
  url: 'https://api.example.com/articles',
  method: 'GET',
}

const result = await new VipHttpApi().getConnectionData<{ id: number, title: string }[]>(options)
if (result.success)
  console.log(result.data)
else
  console.error(result.message)
```

[返回安装说明](../../#安装) · [查看测试用例](https://github.com/142vip/core-x/blob/next/packages/data-source/test/vip-http-api.spec.ts)

## 证书

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
