[API 参考](../../../index.md) / [@142vip/axios](../index.md) / createDebouncedRequest

# 函数: createDebouncedRequest()

> **createDebouncedRequest**\<`Input`, `Result`\>(`request`, `wait`): (`input`, `signal?`) => `Promise`\<`Result`\>

定义于: [packages/axios/src/core/request-scheduling.ts:8](https://github.com/142vip/core-x/blob/next/packages/axios/src/core/request-scheduling.ts#L8)

每个搜索框创建一次。新输入取消上一次等待或请求，回调须将 signal 传给 Axios。
被取消的调用以 CanceledError 结束，不会收到下一次搜索的结果。

## 类型参数

| 类型参数 |
| ------ |
| `Input` |
| `Result` |

## 参数

| 参数 | 类型 |
| ------ | ------ |
| `request` | (`input`, `signal`) => `Promise`\<`Result`\> |
| `wait` | `number` |

## 返回

(`input`, `signal?`) => `Promise`\<`Result`\>
