[API 参考](../../../index.md) / [@142vip/egg](../index.md) / EggPluginBoot

# 类: EggPluginBoot

定义于: [plugin/boot.ts:7](https://github.com/142vip/core-x/blob/next/packages/egg/src/plugin/boot.ts#L7)

Egg Plugin 加载基类，包含Egg Plugin生命周期

## 构造函数

### constructor

> **new EggPluginBoot**(`eggPlugin`): `EggPluginBoot`

定义于: [plugin/boot.ts:10](https://github.com/142vip/core-x/blob/next/packages/egg/src/plugin/boot.ts#L10)

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `eggPlugin` | `EggPluginManagerOptions` |

#### 返回

`EggPluginBoot`

## 方法

### configDidLoad() %{#configdidload}%

> **configDidLoad**(): `void`

定义于: [plugin/boot.ts:24](https://github.com/142vip/core-x/blob/next/packages/egg/src/plugin/boot.ts#L24)

配置文件加载完成

#### 返回

`void`

***

### configWillLoad() %{#configwillload}%

> **configWillLoad**(): `void`

定义于: [plugin/boot.ts:19](https://github.com/142vip/core-x/blob/next/packages/egg/src/plugin/boot.ts#L19)

此时 config 文件已经被读取并合并，但还并未生效
这是应用层修改配置的最后机会
注意：此函数只支持同步调用

#### 返回

`void`

***

### didLoad() %{#didload}%

> **didLoad**(): `Promise`\<`void`\>

定义于: [plugin/boot.ts:31](https://github.com/142vip/core-x/blob/next/packages/egg/src/plugin/boot.ts#L31)

所有配置已经加载完毕
可以用来加载应用自定义的文件，启动自定义服务
this.app.type 参考：https://github.com/eggjs/mysql/blob/master/src/boot.ts

#### 返回

`Promise`\<`void`\>

***

### didReady() %{#didready}%

> **didReady**(): `Promise`\<`void`\>

定义于: [plugin/boot.ts:45](https://github.com/142vip/core-x/blob/next/packages/egg/src/plugin/boot.ts#L45)

应用已启动完毕

#### 返回

`Promise`\<`void`\>

***

### serverDidReady() %{#serverdidready}%

> **serverDidReady**(): `Promise`\<`void`\>

定义于: [plugin/boot.ts:51](https://github.com/142vip/core-x/blob/next/packages/egg/src/plugin/boot.ts#L51)

http/https 服务器已启动，开始接收外部请求
此时可以从 app.server 获取 server 实例

#### 返回

`Promise`\<`void`\>

***

### willReady() %{#willready}%

> **willReady**(): `Promise`\<`void`\>

定义于: [plugin/boot.ts:40](https://github.com/142vip/core-x/blob/next/packages/egg/src/plugin/boot.ts#L40)

所有插件已启动完毕，但应用整体尚未 ready
可进行数据初始化等操作，这些操作成功后才启动应用

#### 返回

`Promise`\<`void`\>
