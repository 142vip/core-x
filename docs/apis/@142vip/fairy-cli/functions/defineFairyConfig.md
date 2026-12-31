[API 参考](../../../index.md) / [@142vip/fairy-cli](../index.md) / defineFairyConfig

# 函数: defineFairyConfig()

> **defineFairyConfig**(`config`): [`FairyConfig`](../interfaces/FairyConfig.md)

定义于: [fairy-cli/src/config.ts:159](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/config.ts#L159)

用户侧 `fairy.config.*` 的类型安全声明入口。

## 参数

| 参数 | 类型 |
| ------ | ------ |
| `config` | [`FairyConfig`](../interfaces/FairyConfig.md) |

## 返回

[`FairyConfig`](../interfaces/FairyConfig.md)

## 示例

```ts
export default defineFairyConfig({
  hooks: {
    postinstall: ['pnpm build:packages'],
  },
})
```
