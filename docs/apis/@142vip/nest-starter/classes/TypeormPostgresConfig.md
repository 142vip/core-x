[API 参考](../../../index.md) / [@142vip/nest-starter](../index.md) / TypeormPostgresConfig

# 类: TypeormPostgresConfig

定义于: [config/plugin/typeorm.config.ts:82](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L82)

PostgreSQL

## 继承

- [`TypeormConfig`](TypeormConfig.md)

## 实现

- `PostgresConnectionOptions`

## 构造函数

### constructor

> **new TypeormPostgresConfig**(): `TypeormPostgresConfig`

#### 返回

`TypeormPostgresConfig`

#### 继承自

[`TypeormConfig`](TypeormConfig.md).[`constructor`](TypeormConfig.md#constructor)

## 属性

### autoLoadEntities %{#autoloadentities}%

> **autoLoadEntities**: `boolean` = `true`

定义于: [config/plugin/typeorm.config.ts:42](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L42)

#### 继承自

[`TypeormConfig`](TypeormConfig.md).[`autoLoadEntities`](TypeormConfig.md#autoloadentities)

***

### database? %{#database}%

> `optional` **database?**: `string`

定义于: [config/plugin/typeorm.config.ts:35](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L35)

#### 实现了

`PostgresConnectionOptions.database`

#### 继承自

[`TypeormConfig`](TypeormConfig.md).[`database`](TypeormConfig.md#database)

***

### host? %{#host}%

> `optional` **host?**: `string`

定义于: [config/plugin/typeorm.config.ts:18](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L18)

#### 实现了

`PostgresConnectionOptions.host`

#### 继承自

[`TypeormConfig`](TypeormConfig.md).[`host`](TypeormConfig.md#host)

***

### logging %{#logging}%

> **logging**: `boolean` = `false`

定义于: [config/plugin/typeorm.config.ts:50](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L50)

Logging options.

#### 实现了

`PostgresConnectionOptions.logging`

#### 继承自

[`TypeormConfig`](TypeormConfig.md).[`logging`](TypeormConfig.md#logging)

***

### parseInt8 %{#parseint8}%

> **parseInt8**: `boolean` = `true`

定义于: [config/plugin/typeorm.config.ts:88](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L88)

Return 64-bit integers (int8) as JavaScript integers.

Because JavaScript doesn't have support for 64-bit integers node-postgres cannot confidently
parse int8 data type results as numbers because if you have a huge number it will overflow
and the result you'd get back from node-postgres would not be the result in the database.
That would be a very bad thing so node-postgres just returns int8 results as strings and leaves the parsing up to you.

Enabling parseInt8 will cause node-postgres to parse int8 results as numbers.
Note: the maximum safe integer in js is: Number.MAX_SAFE_INTEGER (`+2^53`)

#### 参阅

 - [JavaScript Number objects](http://ecma262-5.com/ELS5_HTML.htm#Section_8.5)
 - [node-postgres int8 explanation](https://github.com/brianc/node-pg-types#:~:text=on%20projects%3A%20return-,64%2Dbit%20integers,-(int8)%20as)
 - [node-postgres defaults.parseInt8 implementation](https://github.com/brianc/node-postgres/blob/pg%408.8.0/packages/pg/lib/defaults.js#L80)

#### 实现了

`PostgresConnectionOptions.parseInt8`

***

### password? %{#password}%

> `optional` **password?**: `string`

定义于: [config/plugin/typeorm.config.ts:31](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L31)

#### 实现了

`PostgresConnectionOptions.password`

#### 继承自

[`TypeormConfig`](TypeormConfig.md).[`password`](TypeormConfig.md#password)

***

### poolSize? %{#poolsize}%

> `optional` **poolSize?**: `number`

定义于: [config/plugin/typeorm.config.ts:56](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L56)

Maximum number of clients the pool should contain.

#### 实现了

`PostgresConnectionOptions.poolSize`

#### 继承自

[`TypeormConfig`](TypeormConfig.md).[`poolSize`](TypeormConfig.md#poolsize)

***

### port? %{#port}%

> `optional` **port?**: `number`

定义于: [config/plugin/typeorm.config.ts:23](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L23)

#### 实现了

`PostgresConnectionOptions.port`

#### 继承自

[`TypeormConfig`](TypeormConfig.md).[`port`](TypeormConfig.md#port)

***

### schema? %{#schema}%

> `optional` **schema?**: `string`

定义于: [config/plugin/typeorm.config.ts:92](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L92)

Schema name.

#### 实现了

`PostgresConnectionOptions.schema`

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

`PostgresConnectionOptions.synchronize`

#### 继承自

[`TypeormConfig`](TypeormConfig.md).[`synchronize`](TypeormConfig.md#synchronize)

***

### type %{#type}%

> **type**: [`POSTGRES`](../../nest-typeorm/enumerations/DataType.md#postgres)

定义于: [config/plugin/typeorm.config.ts:84](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L84)

Database type. This value is required.

#### 实现了

`PostgresConnectionOptions.type`

#### 重写了

[`TypeormConfig`](TypeormConfig.md).[`type`](TypeormConfig.md#type)

***

### url? %{#url}%

> `optional` **url?**: `string`

定义于: [config/plugin/typeorm.config.ts:14](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L14)

#### 实现了

`PostgresConnectionOptions.url`

#### 继承自

[`TypeormConfig`](TypeormConfig.md).[`url`](TypeormConfig.md#url)

***

### username? %{#username}%

> `optional` **username?**: `string`

定义于: [config/plugin/typeorm.config.ts:27](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/plugin/typeorm.config.ts#L27)

#### 实现了

`PostgresConnectionOptions.username`

#### 继承自

[`TypeormConfig`](TypeormConfig.md).[`username`](TypeormConfig.md#username)
