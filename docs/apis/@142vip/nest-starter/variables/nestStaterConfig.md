[API 参考](../../../index.md) / [@142vip/nest-starter](../index.md) / nestStaterConfig

# 变量: nestStaterConfig

> `const` **nestStaterConfig**: [`StarterConfig`](../classes/StarterConfig.md)

定义于: [config.module.ts:117](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config.module.ts#L117)

启动配置
- 读取当前生效配置（须在 NestStarter 绑定配置之后访问）

## 示例

```ts
import { nestStaterConfig } from '@142vip/nest-starter'
const port = nestStaterConfig.port
```
