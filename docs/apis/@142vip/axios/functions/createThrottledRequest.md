[API 参考](../../../index.md) / [@142vip/axios](../index.md) / createThrottledRequest

# 函数: createThrottledRequest()

> **createThrottledRequest**\<`Input`, `Result`\>(`request`, `options`): (`input`) => `Promise`\<`Result`\>

定义于: [packages/axios/src/core/request-scheduling.ts:63](https://github.com/142vip/core-x/blob/next/packages/axios/src/core/request-scheduling.ts#L63)

按启动频率排队，每个调用独立返回。并发数和重试由调用方另行控制。

## 类型参数

| 类型参数 |
| ------ |
| `Input` |
| `Result` |

## 参数

| 参数 | 类型 |
| ------ | ------ |
| `request` | (`input`, `signal?`) => `Promise`\<`Result`\> |
| `options` | [`RequestThrottleOptions`](../interfaces/RequestThrottleOptions.md) |

## 返回

(`input`) => `Promise`\<`Result`\>
