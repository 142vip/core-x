[API 参考](../../../index.md) / [@142vip/egg](../index.md) / VipEggPluginLogger

# 类: VipEggPluginLogger

定义于: [plugin/logger.ts:7](https://github.com/142vip/core-x/blob/next/packages/egg/src/plugin/logger.ts#L7)

egg插件日志

## 构造函数

### constructor

> **new VipEggPluginLogger**(`pluginConfig`, `app`): `VipEggPluginLogger`

定义于: [plugin/logger.ts:12](https://github.com/142vip/core-x/blob/next/packages/egg/src/plugin/logger.ts#L12)

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `pluginConfig` | [`PluginConfig`](../interfaces/PluginConfig.md) |
| `app` | `EggApp` |

#### 返回

`VipEggPluginLogger`

## 属性

### instance %{#instance}%

> `static` **instance**: `VipEggPluginLogger`

定义于: [plugin/logger.ts:8](https://github.com/142vip/core-x/blob/next/packages/egg/src/plugin/logger.ts#L8)

## 方法

### debug() %{#debug}%

> **debug**(`message`): `void`

定义于: [plugin/logger.ts:39](https://github.com/142vip/core-x/blob/next/packages/egg/src/plugin/logger.ts#L39)

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `message` | `string` |

#### 返回

`void`

***

### error() %{#error}%

> **error**(`message`): `void`

定义于: [plugin/logger.ts:35](https://github.com/142vip/core-x/blob/next/packages/egg/src/plugin/logger.ts#L35)

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `message` | `string` |

#### 返回

`void`

***

### log() %{#log}%

> **log**(`message`): `void`

定义于: [plugin/logger.ts:27](https://github.com/142vip/core-x/blob/next/packages/egg/src/plugin/logger.ts#L27)

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `message` | `string` |

#### 返回

`void`

***

### warn() %{#warn}%

> **warn**(`message`): `void`

定义于: [plugin/logger.ts:31](https://github.com/142vip/core-x/blob/next/packages/egg/src/plugin/logger.ts#L31)

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `message` | `string` |

#### 返回

`void`

***

### getInstance() %{#getinstance}%

> `static` **getInstance**(`pluginConfig`, `app`): `VipEggPluginLogger`

定义于: [plugin/logger.ts:20](https://github.com/142vip/core-x/blob/next/packages/egg/src/plugin/logger.ts#L20)

单例对象

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `pluginConfig` | [`PluginConfig`](../interfaces/PluginConfig.md) |
| `app` | `EggApp` |

#### 返回

`VipEggPluginLogger`
