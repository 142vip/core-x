[API 参考](../../../index.md) / [@142vip/nest-logger](../index.md) / NestLoggerModule

# 类: NestLoggerModule

定义于: [packages/nest-logger/src/core/logger.module.ts:11](https://github.com/142vip/core-x/blob/next/packages/nest-logger/src/core/logger.module.ts#L11)

日志模块

## 构造函数

### constructor

> **new NestLoggerModule**(): `NestLoggerModule`

#### 返回

`NestLoggerModule`

## 方法

### register() %{#register}%

> `static` **register**(`loggerConfig`): `DynamicModule`

定义于: [packages/nest-logger/src/core/logger.module.ts:16](https://github.com/142vip/core-x/blob/next/packages/nest-logger/src/core/logger.module.ts#L16)

注入

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `loggerConfig` | [`NestLoggerConfig`](NestLoggerConfig.md) |

#### 返回

`DynamicModule`

***

### useLogger() %{#uselogger}%

> `static` **useLogger**(`app`): `INestApplication`

定义于: [packages/nest-logger/src/core/logger.module.ts:53](https://github.com/142vip/core-x/blob/next/packages/nest-logger/src/core/logger.module.ts#L53)

开启日志

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `app` | `INestApplication` |

#### 返回

`INestApplication`
