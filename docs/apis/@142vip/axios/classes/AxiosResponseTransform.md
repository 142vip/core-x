[API 参考](../../../index.md) / [@142vip/axios](../index.md) / AxiosResponseTransform

# 类: AxiosResponseTransform

定义于: [packages/axios/src/core/axios-response.transform.ts:7](https://github.com/142vip/core-x/blob/next/packages/axios/src/core/axios-response.transform.ts#L7)

响应体形态转换。
当 `responseType` 不是 json、但响应 `Content-Type` 仍是 JSON 时，把 blob / arraybuffer 解析回对象，供上层按业务信封读取。

## 构造函数

### constructor

> **new AxiosResponseTransform**(): `AxiosResponseTransform`

#### 返回

`AxiosResponseTransform`

## 方法

### isJson() %{#isjson}%

> **isJson**(`response`): `boolean`

定义于: [packages/axios/src/core/axios-response.transform.ts:13](https://github.com/142vip/core-x/blob/next/packages/axios/src/core/axios-response.transform.ts#L13)

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `response` | `AxiosResponse` |

#### 返回

`boolean`

***

### isSuccess() %{#issuccess}%

> **isSuccess**(`status`): `boolean`

定义于: [packages/axios/src/core/axios-response.transform.ts:9](https://github.com/142vip/core-x/blob/next/packages/axios/src/core/axios-response.transform.ts#L9)

HTTP 状态是否视为成功（含 304）

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `status` | `number` |

#### 返回

`boolean`

***

### transform() %{#transform}%

> **transform**(`response`): `Promise`\<`void`\>

定义于: [packages/axios/src/core/axios-response.transform.ts:58](https://github.com/142vip/core-x/blob/next/packages/axios/src/core/axios-response.transform.ts#L58)

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `response` | `AxiosResponse` |

#### 返回

`Promise`\<`void`\>
