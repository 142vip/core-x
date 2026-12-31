[API 参考](../../../index.md) / [@142vip/nest-starter](../index.md) / NestStarterAppModule

# 类型别名: NestStarterAppModule

> **NestStarterAppModule** = `Type`\<`unknown`\> \| `DynamicModule` \| [`NestAppModuleClass`](../interfaces/NestAppModuleClass.md)

定义于: [nest-app.module.ts:26](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/nest-app.module.ts#L26)

NestStarter.start 的业务模块入参

| 形式 | 场景 |
|------|------|
| 带 static register() 的 Module | 需按配置组装 imports（推荐） |
| 普通 Module / DynamicModule | 不依赖配置选模块，直接传入 |
