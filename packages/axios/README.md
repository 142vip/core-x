# @142vip/axios

[![npm version](https://img.shields.io/npm/v/@142vip/axios?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/axios)

为不同接口配置 Axios 客户端，处理文件下载、搜索防抖和批量请求限流。

## 安装

```shell
# npm
npm install @142vip/axios

# pnpm
pnpm add @142vip/axios
```

## 快速开始

用 `getUri` 查看拼接后的地址，调用时不会发出请求。

```ts
import { createVipAxios } from '@142vip/axios'

const client = createVipAxios({ baseURL: 'https://example.org/api', timeout: 5000 })
const url = client.getUri({ url: '/articles', params: { page: 1 } })
console.log(url) // https://example.org/api/articles?page=1
```

如果文章接口位于当前站点的 `/api/articles`，可以在浏览器中请求第一页。

```ts
import { createVipAxios } from '@142vip/axios'

const client = createVipAxios({ baseURL: '/api', timeout: 5000 })
const { data } = await client.get('/articles', { params: { page: 1 } })
console.log(data)
```

## 常用配置

`createVipAxios()` 和 `vipAxios` 共用 Axios 默认实例。需要单独配置拦截器时，传入配置对象即可创建独立实例，例如 `createVipAxios({})`。使用 `createVipAxios(createAxiosConfig())` 可以预设 10 秒超时和 JSON 请求头。默认返回完整的 Axios 响应。

### 下载接口返回 JSON

有些接口在下载成功时返回文件，失败时返回 JSON。即使指定了 `responseType: 'arraybuffer'`，也可以在拿到响应后读取错误信息。

```ts
import { axiosResponse, vipAxios } from '@142vip/axios'

const response = await vipAxios.get('/api/export', { responseType: 'arraybuffer' })
await axiosResponse.transform(response)
```

`transform` 只处理 `blob` 和 `arraybuffer` 请求。响应头为 `application/json` 且解析成功时，`response.data` 会替换为解析结果。其他文件保留原样。如果 Axios 因 HTTP 状态码抛出错误，可对异常中的 `error.response` 做同样处理。

### 输入停止后再搜索

每个搜索框只创建一次 `search`。用户停止输入 400 毫秒后才发请求。再次输入时，仍在等待或执行的上一次查询会被取消。

```ts
import { createDebouncedRequest, createVipAxios, isCancel } from '@142vip/axios'

const client = createVipAxios({ baseURL: '/api', timeout: 5000 })
const search = createDebouncedRequest(async (keyword: string, signal) => {
  const { data } = await client.get<string[]>('/suggestions', {
    params: { keyword },
    signal,
  })
  return data
}, 400)

const controller = new AbortController()

async function onInput(keyword: string) {
  try {
    const items = await search(keyword, controller.signal)
    console.log(items)
  }
  catch (error) {
    if (!isCancel(error))
      throw error
  }
}
```

页面卸载时调用 `controller.abort()`。被替换或取消的调用会抛出 `CanceledError`，用 `isCancel` 识别。回调要把收到的 `signal` 传给 Axios，才能中止网络请求。取消客户端请求不能撤销服务端已经执行的写入。

### 按配额读取多页数据

下面的示例每秒最多发起两次查询。前两页可以立即请求，其余页排队。每次调用返回自己的结果，单页失败不会清空队列。

```ts
import { createThrottledRequest, vipAxios } from '@142vip/axios'

const batch = new AbortController()
const loadPage = createThrottledRequest(async (page: number, signal) => {
  const { data } = await vipAxios.get<string[]>('/api/articles', {
    params: { page },
    signal,
  })
  return data
}, { limit: 2, interval: 1000, signal: batch.signal })

const results = await Promise.allSettled([1, 2, 3, 4].map(page => loadPage(page)))
```

| 参数 | 说明 |
| --- | --- |
| `limit` | 窗口内允许启动的请求数，正整数。 |
| `interval` | 窗口长度，单位为毫秒，正整数。 |
| `strict` | 默认 `true`，按滑动窗口计算。设为 `false` 时按固定窗口分批放行。 |
| `signal` | 可选。调用 `batch.abort()` 后，排队中的调用会以 `batch.signal.reason` 作为失败原因，已启动的请求由 Axios 取消。下一批使用新的控制器和函数。 |

节流限制的是启动频率，不是同时连接数，也不会自动重试。若多个调用共用一份配额，应复用同一个 `loadPage`。不同实例、浏览器标签页和服务进程之间不共享计数。

## 参考

- [Axios 请求配置](https://axios-http.com/docs/req_config)
- [axios-retry](https://www.npmjs.com/package/axios-retry)

## 许可证

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
