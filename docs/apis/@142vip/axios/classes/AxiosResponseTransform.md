[API 参考](../../../index.md) / [@142vip/axios](../index.md) / AxiosResponseTransform

# 类: AxiosResponseTransform

定义于: [packages/axios/src/core/axios-response.transform.ts:10](https://github.com/142vip/core-x/blob/next/packages/axios/src/core/axios-response.transform.ts#L10)

下载接口有时会用 JSON 返回错误信息，保留正常下载的文件内容。

## 构造函数

### constructor

> **new AxiosResponseTransform**(): `AxiosResponseTransform`

#### 返回

`AxiosResponseTransform`

## 方法

### isJson() %{#isjson}%

> **isJson**(`response`): `boolean`

定义于: [packages/axios/src/core/axios-response.transform.ts:16](https://github.com/142vip/core-x/blob/next/packages/axios/src/core/axios-response.transform.ts#L16)

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `response` | `AxiosResponse` |

#### 返回

`boolean`

***

### isSuccess() %{#issuccess}%

> **isSuccess**(`status`): `boolean`

定义于: [packages/axios/src/core/axios-response.transform.ts:12](https://github.com/142vip/core-x/blob/next/packages/axios/src/core/axios-response.transform.ts#L12)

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

定义于: [packages/axios/src/core/axios-response.transform.ts:21](https://github.com/142vip/core-x/blob/next/packages/axios/src/core/axios-response.transform.ts#L21)

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `response` | `AxiosResponse` |

#### 返回

`Promise`\<`void`\>
