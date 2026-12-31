[API 参考](../../../index.md) / [@142vip/data-source](../index.md) / VipHttpApi

# 类: VipHttpApi

定义于: [core/apis/vip-http-api.ts:12](https://github.com/142vip/core-x/blob/next/packages/data-source/src/core/apis/vip-http-api.ts#L12)

用 `@142vip/axios` 的 `createVipAxios()` 发 HTTP。
不传配置时复用 axios 默认实例，与原先直接调用 `axios(config)` 一样。

## 实现

- `DataSourceConnector`\<[`HttpApiOptions`](../interfaces/HttpApiOptions.md)\>

## 构造函数

### constructor

> **new VipHttpApi**(): `VipHttpApi`

#### 返回

`VipHttpApi`

## 方法

### getConnectionData() %{#getconnectiondata}%

> **getConnectionData**\<`T`\>(`options`): `Promise`\<[`DataSourceParseResponse`](../interfaces/DataSourceParseResponse.md)\<`T`\>\>

定义于: [core/apis/vip-http-api.ts:18](https://github.com/142vip/core-x/blob/next/packages/data-source/src/core/apis/vip-http-api.ts#L18)

获取连接数据

#### 类型参数

| 类型参数 |
| ------ |
| `T` |

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `options` | [`HttpApiOptions`](../interfaces/HttpApiOptions.md) |

#### 返回

`Promise`\<[`DataSourceParseResponse`](../interfaces/DataSourceParseResponse.md)\<`T`\>\>

#### 实现了

`DataSourceConnector.getConnectionData`
