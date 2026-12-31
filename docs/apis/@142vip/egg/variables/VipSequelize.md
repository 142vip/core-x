[API 参考](../../../index.md) / [@142vip/egg](../index.md) / VipSequelize

# 变量: VipSequelize

> `const` **VipSequelize**: `object`

定义于: [orm/sequelize.ts:57](https://github.com/142vip/core-x/blob/next/packages/egg/src/orm/sequelize.ts#L57)

## 类型声明

### BaseEntity %{#baseentity}%

> **BaseEntity**: `object` = `BaseSequelizeEntity`

#### BaseEntity.deleted

> **deleted**: `object`

是否删除

#### BaseEntity.deleted.defaultValue

> **defaultValue**: `boolean` = `false`

#### BaseEntity.deleted.type

> **type**: `BigIntDataTypeConstructor` = `DataTypes.BIGINT`

#### BaseEntity.id

> **id**: `object`

主键

#### BaseEntity.id.autoIncrement

> **autoIncrement**: `boolean` = `true`

#### BaseEntity.id.primaryKey

> **primaryKey**: `boolean` = `true`

#### BaseEntity.id.type

> **type**: `BigIntDataTypeConstructor` = `DataTypes.BIGINT`

### BaseOptions %{#baseoptions}%

> **BaseOptions**: `object` = `BaseSequelizeOptions`

#### BaseOptions.createdAt

> **createdAt**: `string` = `'createTime'`

重写时间戳

#### BaseOptions.deletedAt

> **deletedAt**: `boolean` = `false`

#### BaseOptions.freezeTableName

> **freezeTableName**: `boolean` = `false`

#### BaseOptions.hooks

> **hooks**: `object`

#### BaseOptions.hooks.beforeBulkUpdate

> **beforeBulkUpdate**: () => `object`

##### 返回

`object`

###### options

> **options**: `object`

###### options.individualHooks

> **individualHooks**: `boolean` = `true`

#### BaseOptions.timestamps

> **timestamps**: `boolean` = `true`

#### BaseOptions.updatedAt

> **updatedAt**: `string` = `'updateTime'`

### createEntity %{#createentity}%

> **createEntity**: (`userSequelizeEntity`) => `object` & `object` = `createSequelizeEntity`

创建实体

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `userSequelizeEntity` | `object` |

#### 返回
