[API 参考](../../../index.md) / [@142vip/axios](../index.md) / RequestThrottleOptions

# 接口: RequestThrottleOptions

定义于: [packages/axios/src/core/request-scheduling.ts:51](https://github.com/142vip/core-x/blob/next/packages/axios/src/core/request-scheduling.ts#L51)

## 属性

### interval %{#interval}%

> **interval**: `number`

定义于: [packages/axios/src/core/request-scheduling.ts:55](https://github.com/142vip/core-x/blob/next/packages/axios/src/core/request-scheduling.ts#L55)

窗口长度，单位为毫秒。

***

### limit %{#limit}%

> **limit**: `number`

定义于: [packages/axios/src/core/request-scheduling.ts:53](https://github.com/142vip/core-x/blob/next/packages/axios/src/core/request-scheduling.ts#L53)

每个时间窗口允许启动的请求数。

***

### signal? %{#signal}%

> `optional` **signal?**: `AbortSignal`

定义于: [packages/axios/src/core/request-scheduling.ts:59](https://github.com/142vip/core-x/blob/next/packages/axios/src/core/request-scheduling.ts#L59)

取消整批任务，包括排队中的调用。

***

### strict? %{#strict}%

> `optional` **strict?**: `boolean`

定义于: [packages/axios/src/core/request-scheduling.ts:57](https://github.com/142vip/core-x/blob/next/packages/axios/src/core/request-scheduling.ts#L57)

默认采用滑动窗口；设为 false 时按固定窗口分批放行。
