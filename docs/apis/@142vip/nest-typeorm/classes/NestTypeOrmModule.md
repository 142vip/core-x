[API 参考](../../../index.md) / [@142vip/nest-typeorm](../index.md) / NestTypeOrmModule

# 类: NestTypeOrmModule

定义于: [typeorm.module.ts:14](https://github.com/142vip/core-x/blob/next/packages/nest-typeorm/src/core/typeorm.module.ts#L14)

参考：
- https://docs.nestjs.cn/techniques/sql
- https://github.com/nestjs/typeorm/blob/master/lib/typeorm.module.ts

## 构造函数

### constructor

> **new NestTypeOrmModule**(): `NestTypeOrmModule`

#### 返回

`NestTypeOrmModule`

## 方法

### forFeature() %{#forfeature}%

> `static` **forFeature**(`entities?`, `dataSource?`): `DynamicModule`

定义于: [typeorm.module.ts:34](https://github.com/142vip/core-x/blob/next/packages/nest-typeorm/src/core/typeorm.module.ts#L34)

注册实体
完全兼容 TypeOrmModule.forFeature()

#### 参数

| 参数 | 类型 | 默认值 |
| ------ | ------ | ------ |
| `entities` | `EntityClassOrSchema`[] | `[]` |
| `dataSource` | `string` \| `DataSourceOptions` \| `DataSource` | `DEFAULT_DATA_SOURCE_NAME` |

#### 返回

`DynamicModule`

***

### forRoot() %{#forroot}%

> `static` **forRoot**(`options?`): `DynamicModule`

定义于: [typeorm.module.ts:19](https://github.com/142vip/core-x/blob/next/packages/nest-typeorm/src/core/typeorm.module.ts#L19)

同步注册数据库连接。
直接委托 TypeOrmModule.forRoot，避免额外包装导致 TypeOrmCoreModule 的 DataSource 无法全局注入。

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `options` | `TypeOrmModuleOptions` |

#### 返回

`DynamicModule`

***

### forRootAsync() %{#forrootasync}%

> `static` **forRootAsync**(`options`): `DynamicModule`

定义于: [typeorm.module.ts:26](https://github.com/142vip/core-x/blob/next/packages/nest-typeorm/src/core/typeorm.module.ts#L26)

异步注册数据库连接，行为与 TypeOrmModule.forRootAsync 一致。

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `options` | `TypeOrmModuleAsyncOptions` |

#### 返回

`DynamicModule`

***

### register() %{#register}%

> `static` **register**(`config`): `DynamicModule`

定义于: [typeorm.module.ts:48](https://github.com/142vip/core-x/blob/next/packages/nest-typeorm/src/core/typeorm.module.ts#L48)

兼容方法，等同于 forRoot
完全兼容 TypeOrmModule.forRoot()

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `config` | `TypeOrmModuleOptions` |

#### 返回

`DynamicModule`
