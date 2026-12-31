[API 参考](../../../index.md) / [@142vip/nest-logger](../index.md) / ConsoleLogger

# 类: ConsoleLogger

定义于: [packages/nest-logger/src/adapter/console.logger.ts:12](https://github.com/142vip/core-x/blob/next/packages/nest-logger/src/adapter/console.logger.ts#L12)

控制台日志

## 实现

- [`NestLoggerAdapter`](../interfaces/NestLoggerAdapter.md)

## 构造函数

### constructor

> **new ConsoleLogger**(`options`): `ConsoleLogger`

定义于: [packages/nest-logger/src/adapter/console.logger.ts:15](https://github.com/142vip/core-x/blob/next/packages/nest-logger/src/adapter/console.logger.ts#L15)

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `options` | [`NestConsoleLoggerConfig`](../interfaces/NestConsoleLoggerConfig.md) |

#### 返回

`ConsoleLogger`

## 方法

### write() %{#write}%

> **write**(`msg`): `void`

定义于: [packages/nest-logger/src/adapter/console.logger.ts:22](https://github.com/142vip/core-x/blob/next/packages/nest-logger/src/adapter/console.logger.ts#L22)

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `msg` | `string` |

#### 返回

`void`

#### 实现了

[`NestLoggerAdapter`](../interfaces/NestLoggerAdapter.md).[`write`](../interfaces/NestLoggerAdapter.md#write)
