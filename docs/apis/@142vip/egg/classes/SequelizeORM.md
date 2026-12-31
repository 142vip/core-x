[API 参考](../../../index.md) / [@142vip/egg](../index.md) / SequelizeORM

# 类: SequelizeORM

定义于: [orm/sequelize.ts:71](https://github.com/142vip/core-x/blob/next/packages/egg/src/orm/sequelize.ts#L71)

Sequelize基础类

## 构造函数

### constructor

> **new SequelizeORM**(`options`): `SequelizeORM`

定义于: [orm/sequelize.ts:74](https://github.com/142vip/core-x/blob/next/packages/egg/src/orm/sequelize.ts#L74)

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `options` | [`SequelizeOptions`](../interfaces/SequelizeOptions.md) |

#### 返回

`SequelizeORM`

## 方法

### disconnect() %{#disconnect}%

> **disconnect**(): `Promise`\<`void`\>

定义于: [orm/sequelize.ts:102](https://github.com/142vip/core-x/blob/next/packages/egg/src/orm/sequelize.ts#L102)

关闭连接

#### 返回

`Promise`\<`void`\>

***

### getConnect() %{#getconnect}%

> **getConnect**(): `Sequelize`

定义于: [orm/sequelize.ts:82](https://github.com/142vip/core-x/blob/next/packages/egg/src/orm/sequelize.ts#L82)

连接

#### 返回

`Sequelize`

***

### retry() %{#retry}%

> **retry**(): `Promise`\<`void`\>

定义于: [orm/sequelize.ts:95](https://github.com/142vip/core-x/blob/next/packages/egg/src/orm/sequelize.ts#L95)

连接重试

#### 返回

`Promise`\<`void`\>
