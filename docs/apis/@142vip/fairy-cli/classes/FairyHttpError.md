[API 参考](../../../index.md) / [@142vip/fairy-cli](../index.md) / FairyHttpError

# 类: FairyHttpError

定义于: [fairy-cli/src/utils/http.util.ts:6](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/utils/http.util.ts#L6)

非 2xx 响应时抛出，携带 status / url / 响应体摘要

## 继承

- `Error`

## 构造函数

### constructor

> **new FairyHttpError**(`status`, `url`, `body?`): `FairyHttpError`

定义于: [fairy-cli/src/utils/http.util.ts:10](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/utils/http.util.ts#L10)

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `status` | `number` |
| `url` | `string` |
| `body?` | `string` |

#### 返回

`FairyHttpError`

#### 重写了

`Error.constructor`

## 属性

### status %{#status}%

> `readonly` **status**: `number`

定义于: [fairy-cli/src/utils/http.util.ts:7](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/utils/http.util.ts#L7)

***

### url %{#url}%

> `readonly` **url**: `string`

定义于: [fairy-cli/src/utils/http.util.ts:8](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/utils/http.util.ts#L8)
