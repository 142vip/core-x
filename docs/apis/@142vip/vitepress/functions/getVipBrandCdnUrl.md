[API 参考](../../../index.md) / [@142vip/vitepress](../index.md) / getVipBrandCdnUrl

# 函数: getVipBrandCdnUrl()

> **getVipBrandCdnUrl**(`relativePath`): `string`

定义于: [packages/vitepress/src/core/config.ts:28](https://github.com/142vip/core-x/blob/next/packages/vitepress/src/core/config.ts#L28)

将 `@142vip/cdn` media 相对路径转为生产 CDN URL。

## 参数

| 参数 | 类型 | 说明 |
| ------ | ------ | ------ |
| `relativePath` | `string` | 如 `svg/x-logo.svg` 或 `media/svg/vip-logo.svg` |

## 返回

`string`

## 示例

```ts
getVipBrandCdnUrl('icons/x-favicon.ico')
```
