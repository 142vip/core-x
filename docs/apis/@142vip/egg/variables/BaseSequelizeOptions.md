[API 参考](../../../index.md) / [@142vip/egg](../index.md) / BaseSequelizeOptions

# 变量: BaseSequelizeOptions

> `const` **BaseSequelizeOptions**: `object`

定义于: [orm/sequelize.ts:4](https://github.com/142vip/core-x/blob/next/packages/egg/src/orm/sequelize.ts#L4)

## 类型声明

### createdAt %{#createdat}%

> **createdAt**: `string` = `'createTime'`

重写时间戳

### deletedAt %{#deletedat}%

> **deletedAt**: `boolean` = `false`

### freezeTableName %{#freezetablename}%

> **freezeTableName**: `boolean` = `false`

### hooks %{#hooks}%

> **hooks**: `object`

#### hooks.beforeBulkUpdate

> **beforeBulkUpdate**: () => `object`

##### 返回

`object`

###### options

> **options**: `object`

###### options.individualHooks

> **individualHooks**: `boolean` = `true`

### timestamps %{#timestamps}%

> **timestamps**: `boolean` = `true`

### updatedAt %{#updatedat}%

> **updatedAt**: `string` = `'updateTime'`
