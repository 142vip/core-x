[API 参考](../../../index.md) / [@142vip/nest-starter](../index.md) / resolveAppModule

# 函数: resolveAppModule()

> **resolveAppModule**(`appModule`): [`NestModule`](../../nest/type-aliases/NestModule.md)

定义于: [nest-app.module.ts:35](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/nest-app.module.ts#L35)

配置已绑定后解析业务根模块

调用时机：NestStarter.start 内 useConfigModule 之后
- 有 register → 调用 register()（此时 nestStaterConfig 已可用）
- 无 register → 原样作为 Nest 模块使用

## 参数

| 参数 | 类型 |
| ------ | ------ |
| `appModule` | [`NestStarterAppModule`](../type-aliases/NestStarterAppModule.md) |

## 返回

[`NestModule`](../../nest/type-aliases/NestModule.md)
