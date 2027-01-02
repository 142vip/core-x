# @142vip/axios

[![npm version](https://img.shields.io/npm/v/@142vip/axios?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/axios)

创建带独立配置的 Axios 客户端，为搜索和批量查询设置请求频率。

## 安装

```shell
# npm
npm install @142vip/axios

# pnpm
pnpm add @142vip/axios
```

## 快速开始

先查看请求地址。下面的示例不访问网络。

```ts
import { createVipAxios } from '@142vip/axios'

const client = createVipAxios({ baseURL: 'https://example.org/api', timeout: 5000 })
const url = client.getUri({ url: '/articles', params: { page: 1 } })
console.log(url) // https://example.org/api/articles?page=1
```

浏览器中，假设文章接口位于当前站点的 `/api/articles`，可这样请求第一页：

```ts
import { createVipAxios } from '@142vip/axios'

const client = createVipAxios({ baseURL: '/api', timeout: 5000 })
const { data } = await client.get('/articles', { params: { page: 1 } })
console.log(data)
```

## 常用配置

需要预设的 10 秒超时和 JSON 请求头时，使用 `createVipAxios(createAxiosConfig())`。直接调用 `createVipAxios()` 不会套用这份配置。默认返回完整的 Axios 响应。

搜索框只需要最后一次输入的结果，适合防抖。逐页读取数据时，每一页都需要，适合排队节流。这两种策略只作用于包装后的函数，不改变 `vipAxios` 或其他实例的行为。

### 输入停止后再搜索

每个搜索框创建一次 `search`，不要在输入事件里重新创建。下面的例子等用户停输 400 毫秒再发请求。如果上次请求已经发出，新输入会触发取消。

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
