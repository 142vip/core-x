[API 参考](../../../index.md) / [@142vip/nest-starter](../index.md) / NestConfigModule

# 类: NestConfigModule

定义于: [config.module.ts:18](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config.module.ts#L18)

## 构造函数

### constructor

> **new NestConfigModule**(): `NestConfigModule`

#### 返回

`NestConfigModule`

## 方法

### register() %{#register}%

> `static` **register**\<`T`\>(`ConfigConSchema`, `options?`): `DynamicModule`

定义于: [config.module.ts:24](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config.module.ts#L24)

注册配置模块
- 默认按 config 目录约定解析配置文件
- 通过 NestStarter.start() 启动时传入 configPath，仅此时输出配置加载日志

#### 类型参数

| 类型参数 |
| ------ |
| `T` *extends* `ClassConstructor`\<[`NestAppConfig`](NestAppConfig.md)\> |

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `ConfigConSchema` | `T` |
| `options?` | [`NestConfigPathOptions`](../interfaces/NestConfigPathOptions.md) |

#### 返回

`DynamicModule`
