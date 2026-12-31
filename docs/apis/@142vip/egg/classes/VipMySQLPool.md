[API 参考](../../../index.md) / [@142vip/egg](../index.md) / VipMySQLPool

# 类: VipMySQLPool

定义于: [orm/mysql.ts:22](https://github.com/142vip/core-x/blob/next/packages/egg/src/orm/mysql.ts#L22)

MySQL 连接池
- 参考：https://sidorares.github.io/node-mysql2/zh-CN/docs

## 构造函数

### constructor

> **new VipMySQLPool**(`options`): `VipMySQLPool`

定义于: [orm/mysql.ts:24](https://github.com/142vip/core-x/blob/next/packages/egg/src/orm/mysql.ts#L24)

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `options` | [`VipMySQLPoolOptions`](../interfaces/VipMySQLPoolOptions.md) |

#### 返回

`VipMySQLPool`

## 属性

### pool %{#pool}%

> `readonly` **pool**: [`MySQLPool`](../interfaces/MySQLPool.md)

定义于: [orm/mysql.ts:23](https://github.com/142vip/core-x/blob/next/packages/egg/src/orm/mysql.ts#L23)

## 方法

### createDataBaseName() %{#createdatabasename}%

> **createDataBaseName**(`databaseName`): `Promise`\<\[`QueryResult`, `FieldPacket`[]\]\>

定义于: [orm/mysql.ts:49](https://github.com/142vip/core-x/blob/next/packages/egg/src/orm/mysql.ts#L49)

database不存在，则创建

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `databaseName` | `string` |

#### 返回

`Promise`\<\[`QueryResult`, `FieldPacket`[]\]\>

***

### query() %{#query}%

> **query**(`sql`): `Promise`\<\[`QueryResult`, `FieldPacket`[]\]\>

定义于: [orm/mysql.ts:36](https://github.com/142vip/core-x/blob/next/packages/egg/src/orm/mysql.ts#L36)

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `sql` | `string` |

#### 返回

`Promise`\<\[`QueryResult`, `FieldPacket`[]\]\>

***

### transaction() %{#transaction}%

> **transaction**(`transactionFun`): `Promise`\<`void`\>

定义于: [orm/mysql.ts:60](https://github.com/142vip/core-x/blob/next/packages/egg/src/orm/mysql.ts#L60)

事务提交

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `transactionFun` | `Function` |

#### 返回

`Promise`\<`void`\>

***

### createPool() %{#createpool}%

> `static` **createPool**(`options`): [`MySQLPool`](../interfaces/MySQLPool.md)

定义于: [orm/mysql.ts:32](https://github.com/142vip/core-x/blob/next/packages/egg/src/orm/mysql.ts#L32)

创建连接池

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `options` | [`VipMySQLPoolOptions`](../interfaces/VipMySQLPoolOptions.md) |

#### 返回

[`MySQLPool`](../interfaces/MySQLPool.md)
