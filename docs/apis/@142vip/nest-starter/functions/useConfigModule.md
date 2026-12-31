[API 参考](../../../index.md) / [@142vip/nest-starter](../index.md) / useConfigModule

# 函数: useConfigModule()

> **useConfigModule**(`configModule`, `rootConfigSchema?`): `void`

定义于: [config.module.ts:48](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config.module.ts#L48)

注册当前生效的配置模块
- NestStarter.start 在用户选择（开发）或加载 config.js（生产）后调用
- rootConfigSchema：业务根配置类（如 extends NestAppConfig 的 Config）

## 参数

| 参数 | 类型 | 默认值 |
| ------ | ------ | ------ |
| `configModule` | `DynamicModule` | `undefined` |
| `rootConfigSchema` | `ClassConstructor`\<[`NestAppConfig`](../classes/NestAppConfig.md)\> | `NestAppConfig` |

## 返回

`void`
