[API 参考](../../../index.md) / [@142vip/data-source](../index.md) / VipIbmDB

# 类: VipIbmDB

定义于: [core/sql/vip-ibm-db.ts:15](https://github.com/142vip/core-x/blob/next/packages/data-source/src/core/sql/vip-ibm-db.ts#L15)

DB2 数据源

## 实现

- `DataSourceConnector`\<[`IbmDBOptions`](../interfaces/IbmDBOptions.md)\>

## 构造函数

### constructor

> **new VipIbmDB**(): `VipIbmDB`

#### 返回

`VipIbmDB`

## 方法

### getConnectionData() %{#getconnectiondata}%

> **getConnectionData**(`options`): `Promise`\<[`DataSourceParseResponse`](../interfaces/DataSourceParseResponse.md)\<`unknown`\>\>

定义于: [core/sql/vip-ibm-db.ts:19](https://github.com/142vip/core-x/blob/next/packages/data-source/src/core/sql/vip-ibm-db.ts#L19)

获取连接数据

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `options` | [`IbmDBOptions`](../interfaces/IbmDBOptions.md) |

#### 返回

`Promise`\<[`DataSourceParseResponse`](../interfaces/DataSourceParseResponse.md)\<`unknown`\>\>

#### 实现了

`DataSourceConnector.getConnectionData`
