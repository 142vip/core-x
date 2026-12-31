[API 参考](../../../index.md) / [@142vip/nest-starter](../index.md) / NestConfigResolveError

# 类: NestConfigResolveError

定义于: [config/config.util.ts:100](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/config.util.ts#L100)

配置解析异常
- 日志已在抛出前输出；运行态由 raiseConfigIssue 直接退出进程

## 继承

- `Error`

## 构造函数

### constructor

> **new NestConfigResolveError**(`logLevel`, `message`): `NestConfigResolveError`

定义于: [config/config.util.ts:103](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/config.util.ts#L103)

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `logLevel` | [`NestConfigLogLevel`](../enumerations/NestConfigLogLevel.md) |
| `message` | `string` |

#### 返回

`NestConfigResolveError`

#### 重写了

`Error.constructor`

## 属性

### logLevel %{#loglevel}%

> `readonly` **logLevel**: [`NestConfigLogLevel`](../enumerations/NestConfigLogLevel.md)

定义于: [config/config.util.ts:101](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/config.util.ts#L101)
