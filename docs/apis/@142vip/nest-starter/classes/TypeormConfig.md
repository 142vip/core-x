[API 参考](../../../index.md) / [@142vip/nest-starter](../index.md) / TypeormConfig

# 类: TypeormConfig

定义于: [config/plugin/typeorm.config.ts:11](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L11)

Typeorm基础配置

## 派生类型

- [`TypeormMysqlConfig`](TypeormMysqlConfig.md)
- [`TypeormPostgresConfig`](TypeormPostgresConfig.md)

## 实现

- `BaseDataSourceOptions`

## 构造函数

### constructor

> **new TypeormConfig**(): `TypeormConfig`

#### 返回

`TypeormConfig`

## 属性

### autoLoadEntities %{#autoloadentities}%

> **autoLoadEntities**: `boolean` = `true`

定义于: [config/plugin/typeorm.config.ts:42](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L42)

***

### database? %{#database}%

> `optional` **database?**: `string`

定义于: [config/plugin/typeorm.config.ts:35](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L35)

***

### host? %{#host}%

> `optional` **host?**: `string`

定义于: [config/plugin/typeorm.config.ts:18](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L18)

***

### logging %{#logging}%

> **logging**: `boolean` = `false`

定义于: [config/plugin/typeorm.config.ts:50](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L50)

Logging options.

#### 实现了

`BaseDataSourceOptions.logging`

***

### password? %{#password}%

> `optional` **password?**: `string`

定义于: [config/plugin/typeorm.config.ts:31](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L31)

***

### poolSize? %{#poolsize}%

> `optional` **poolSize?**: `number`

定义于: [config/plugin/typeorm.config.ts:56](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L56)

Maximum number of clients the pool should contain.

#### 实现了

`BaseDataSourceOptions.poolSize`

***

### port? %{#port}%

> `optional` **port?**: `number`

定义于: [config/plugin/typeorm.config.ts:23](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L23)

***

### synchronize %{#synchronize}%

> **synchronize**: `boolean` = `false`

定义于: [config/plugin/typeorm.config.ts:46](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L46)

Indicates if database schema should be auto created on every application launch.
Be careful with this option and don't use this in production - otherwise you can lose production data.
This option is useful during debug and development.
Alternative to it, you can use CLI and run schema:sync command.

Note that for MongoDB database it does not create schema, because MongoDB is schemaless.
Instead, it syncs just by creating indices.

#### 实现了

`BaseDataSourceOptions.synchronize`

***

### type %{#type}%

> **type**: [`DataType`](../../nest-typeorm/enumerations/DataType.md)

定义于: [config/plugin/typeorm.config.ts:38](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L38)

Database type. This value is required.

#### 实现了

`BaseDataSourceOptions.type`

***

### url? %{#url}%

> `optional` **url?**: `string`

定义于: [config/plugin/typeorm.config.ts:14](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L14)

***

### username? %{#username}%

> `optional` **username?**: `string`

定义于: [config/plugin/typeorm.config.ts:27](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L27)
