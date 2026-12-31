[API 参考](../../../index.md) / [@142vip/nest-starter](../index.md) / TypeormMysqlConfig

# 类: TypeormMysqlConfig

定义于: [config/plugin/typeorm.config.ts:62](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L62)

MySQL

## 继承

- [`TypeormConfig`](TypeormConfig.md)

## 实现

- `MysqlConnectionOptions`

## 构造函数

### constructor

> **new TypeormMysqlConfig**(): `TypeormMysqlConfig`

#### 返回

`TypeormMysqlConfig`

#### 继承自

[`TypeormConfig`](TypeormConfig.md).[`constructor`](TypeormConfig.md#constructor)

## 属性

### autoLoadEntities %{#autoloadentities}%

> **autoLoadEntities**: `boolean` = `true`

定义于: [config/plugin/typeorm.config.ts:42](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L42)

#### 继承自

[`TypeormConfig`](TypeormConfig.md).[`autoLoadEntities`](TypeormConfig.md#autoloadentities)

***

### bigNumberStrings %{#bignumberstrings}%

> **bigNumberStrings**: `boolean` = `false`

定义于: [config/plugin/typeorm.config.ts:72](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L72)

Enabling both supportBigNumbers and bigNumberStrings forces big numbers (BIGINT and DECIMAL columns) to be always
returned as JavaScript String objects (Default: false). Enabling supportBigNumbers but leaving bigNumberStrings
disabled will return big numbers as String objects only when they cannot be accurately represented with
[JavaScript Number objects](http://ecma262-5.com/ELS5_HTML.htm#Section_8.5) (which happens when they exceed the [-2^53, +2^53] range),
otherwise they will be returned as Number objects. This option is ignored if supportBigNumbers is disabled.

#### 实现了

`MysqlConnectionOptions.bigNumberStrings`

***

### charset %{#charset}%

> **charset**: `string` = `'utf8mb4_unicode_ci'`

定义于: [config/plugin/typeorm.config.ts:76](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L76)

The charset for the connection. This is called "collation" in the SQL-level of MySQL (like utf8_general_ci).
If a SQL-level charset is specified (like utf8mb4) then the default collation for that charset is used.
Default: 'UTF8_GENERAL_CI'

#### 实现了

`MysqlConnectionOptions.charset`

***

### database? %{#database}%

> `optional` **database?**: `string`

定义于: [config/plugin/typeorm.config.ts:35](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L35)

#### 实现了

`MysqlConnectionOptions.database`

#### 继承自

[`TypeormConfig`](TypeormConfig.md).[`database`](TypeormConfig.md#database)

***

### host? %{#host}%

> `optional` **host?**: `string`

定义于: [config/plugin/typeorm.config.ts:18](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L18)

#### 实现了

`MysqlConnectionOptions.host`

#### 继承自

[`TypeormConfig`](TypeormConfig.md).[`host`](TypeormConfig.md#host)

***

### logging %{#logging}%

> **logging**: `boolean` = `false`

定义于: [config/plugin/typeorm.config.ts:50](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L50)

Logging options.

#### 实现了

`MysqlConnectionOptions.logging`

#### 继承自

[`TypeormConfig`](TypeormConfig.md).[`logging`](TypeormConfig.md#logging)

***

### password? %{#password}%

> `optional` **password?**: `string`

定义于: [config/plugin/typeorm.config.ts:31](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L31)

#### 实现了

`MysqlConnectionOptions.password`

#### 继承自

[`TypeormConfig`](TypeormConfig.md).[`password`](TypeormConfig.md#password)

***

### poolSize? %{#poolsize}%

> `optional` **poolSize?**: `number`

定义于: [config/plugin/typeorm.config.ts:56](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L56)

Maximum number of clients the pool should contain.

#### 实现了

`MysqlConnectionOptions.poolSize`

#### 继承自

[`TypeormConfig`](TypeormConfig.md).[`poolSize`](TypeormConfig.md#poolsize)

***

### port? %{#port}%

> `optional` **port?**: `number`

定义于: [config/plugin/typeorm.config.ts:23](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L23)

#### 实现了

`MysqlConnectionOptions.port`

#### 继承自

[`TypeormConfig`](TypeormConfig.md).[`port`](TypeormConfig.md#port)

***

### supportBigNumbers %{#supportbignumbers}%

> **supportBigNumbers**: `boolean` = `true`

定义于: [config/plugin/typeorm.config.ts:68](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L68)

When dealing with big numbers (BIGINT and DECIMAL columns) in the database, you should enable this option (Default: false)

#### 实现了

`MysqlConnectionOptions.supportBigNumbers`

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

`MysqlConnectionOptions.synchronize`

#### 继承自

[`TypeormConfig`](TypeormConfig.md).[`synchronize`](TypeormConfig.md#synchronize)

***

### type %{#type}%

> **type**: [`MYSQL`](../../nest-typeorm/enumerations/DataType.md#mysql)

定义于: [config/plugin/typeorm.config.ts:64](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L64)

Database type. This value is required.

#### 实现了

`MysqlConnectionOptions.type`

#### 重写了

[`TypeormConfig`](TypeormConfig.md).[`type`](TypeormConfig.md#type)

***

### url? %{#url}%

> `optional` **url?**: `string`

定义于: [config/plugin/typeorm.config.ts:14](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L14)

#### 实现了

`MysqlConnectionOptions.url`

#### 继承自

[`TypeormConfig`](TypeormConfig.md).[`url`](TypeormConfig.md#url)

***

### username? %{#username}%

> `optional` **username?**: `string`

定义于: [config/plugin/typeorm.config.ts:27](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L27)

#### 实现了

`MysqlConnectionOptions.username`

#### 继承自

[`TypeormConfig`](TypeormConfig.md).[`username`](TypeormConfig.md#username)
