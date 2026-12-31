[API 参考](../../../index.md) / [@142vip/nest-starter](../index.md) / NestStarter

# 类: NestStarter

定义于: [nest-starter.ts:37](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/nest-starter.ts#L37)

Nest框架启动器

## 构造函数

### constructor

> `protected` **new NestStarter**(`nestApplicationOptions?`): `NestStarter`

定义于: [nest-starter.ts:44](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/nest-starter.ts#L44)

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `nestApplicationOptions?` | `NestApplicationOptions` |

#### 返回

`NestStarter`

## 属性

### nestApplicationOptions? %{#nestapplicationoptions}%

> `protected` `readonly` `optional` **nestApplicationOptions?**: `NestApplicationOptions`

定义于: [nest-starter.ts:45](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/nest-starter.ts#L45)

## 方法

### getProviders() %{#getproviders}%

> `protected` **getProviders**(): `Provider`[]

定义于: [nest-starter.ts:182](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/nest-starter.ts#L182)

提供者

#### 返回

`Provider`[]

***

### registerGlobalModules() %{#registerglobalmodules}%

> `protected` **registerGlobalModules**(): [`NestModule`](../../nest/type-aliases/NestModule.md)[]

定义于: [nest-starter.ts:143](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/nest-starter.ts#L143)

注册全局模块
- 使用 nestStaterConfig（当前生效配置）

#### 返回

[`NestModule`](../../nest/type-aliases/NestModule.md)[]

***

### start() %{#start}%

> **start**(`appModule`, `rootConfigSchema`): `Promise`\<`void`\>

定义于: [nest-starter.ts:67](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/nest-starter.ts#L67)

入口
- 开发模式（NODE_ENV=local）：交互选择 xxx.config.js（选择结果缓存，热重载复用）
- 生产模式：加载 config.js
- 选定配置后 useConfigModule，再解析 AppModule（支持 register 按配置加载）

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `appModule` | [`NestStarterAppModule`](../type-aliases/NestStarterAppModule.md) |
| `rootConfigSchema` | `ClassConstructor`\<[`NestAppConfig`](NestAppConfig.md)\> |

#### 返回

`Promise`\<`void`\>

***

### getInstance() %{#getinstance}%

> `static` **getInstance**(`nestApplicationOptions?`): `NestStarter`

定义于: [nest-starter.ts:52](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/nest-starter.ts#L52)

单例

#### 参数

| 参数 | 类型 | 说明 |
| ------ | ------ | ------ |
| `nestApplicationOptions?` | `NestApplicationOptions` | 应用启动选项 |

#### 返回

`NestStarter`
