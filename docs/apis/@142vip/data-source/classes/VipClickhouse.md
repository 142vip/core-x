[API 参考](../../../index.md) / [@142vip/data-source](../index.md) / VipClickhouse

# 类: VipClickhouse

定义于: [core/sql/vip-clickhouse.ts:13](https://github.com/142vip/core-x/blob/next/packages/data-source/src/core/sql/vip-clickhouse.ts#L13)

ClickHouse数据库

## 实现

- `DataSourceConnector`\<[`ClickHouseOptions`](../interfaces/ClickHouseOptions.md)\>

## 构造函数

### constructor

> **new VipClickhouse**(): `VipClickhouse`

#### 返回

`VipClickhouse`

## 方法

### getConnectionData() %{#getconnectiondata}%

> **getConnectionData**(`options`): `Promise`\<[`DataSourceParseResponse`](../interfaces/DataSourceParseResponse.md)\<`unknown`\>\>

定义于: [core/sql/vip-clickhouse.ts:17](https://github.com/142vip/core-x/blob/next/packages/data-source/src/core/sql/vip-clickhouse.ts#L17)

获取连接数据

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `options` | [`ClickHouseOptions`](../interfaces/ClickHouseOptions.md) |

#### 返回

`Promise`\<[`DataSourceParseResponse`](../interfaces/DataSourceParseResponse.md)\<`unknown`\>\>

#### 实现了

`DataSourceConnector.getConnectionData`
