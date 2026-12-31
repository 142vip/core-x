[API 参考](../../../index.md) / [@142vip/data-source](../index.md) / VipOracle

# 类: VipOracle

定义于: [core/sql/vip-oracle.ts:14](https://github.com/142vip/core-x/blob/next/packages/data-source/src/core/sql/vip-oracle.ts#L14)

Oracle 数据源

## 实现

- `DataSourceConnector`\<[`OracleOptions`](../interfaces/OracleOptions.md)\>

## 构造函数

### constructor

> **new VipOracle**(): `VipOracle`

#### 返回

`VipOracle`

## 方法

### getConnectionData() %{#getconnectiondata}%

> **getConnectionData**(`options`): `Promise`\<[`DataSourceParseResponse`](../interfaces/DataSourceParseResponse.md)\<`unknown`\>\>

定义于: [core/sql/vip-oracle.ts:18](https://github.com/142vip/core-x/blob/next/packages/data-source/src/core/sql/vip-oracle.ts#L18)

获取连接数据

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `options` | [`OracleOptions`](../interfaces/OracleOptions.md) |

#### 返回

`Promise`\<[`DataSourceParseResponse`](../interfaces/DataSourceParseResponse.md)\<`unknown`\>\>

#### 实现了

`DataSourceConnector.getConnectionData`
