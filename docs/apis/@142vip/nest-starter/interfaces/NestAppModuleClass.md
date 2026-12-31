[API 参考](../../../index.md) / [@142vip/nest-starter](../index.md) / NestAppModuleClass

# 接口: NestAppModuleClass

定义于: [nest-app.module.ts:14](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/nest-app.module.ts#L14)

业务根模块约定（类型约束，非强制继承）

为何不用基类：
- TypeScript 无法对子类的 static register() 做编译期强制
- Nest 生态普遍使用 `@Module` 和 `static register()`，与 NestRootModule 等一致
- resolveAppModule 在运行时检测 register 是否存在即可

使用方式：业务 AppModule 实现同名 static register，无需 extends 任何类

## 属性

### register %{#register}%

> **register**: () => [`NestModule`](../../nest/type-aliases/NestModule.md)

定义于: [nest-app.module.ts:15](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/nest-app.module.ts#L15)

#### 返回

[`NestModule`](../../nest/type-aliases/NestModule.md)
