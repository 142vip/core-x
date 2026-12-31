[API 参考](../../../index.md) / [@142vip/vitepress](../index.md) / enableVipFooter

# 函数: enableVipFooter()

> **enableVipFooter**(`params?`): [`VipThemeFooterSlice`](../interfaces/VipThemeFooterSlice.md)

定义于: [packages/vitepress/src/core/vip.ts:103](https://github.com/142vip/core-x/blob/next/packages/vitepress/src/core/vip.ts#L103)

启用品牌页脚并关闭 VitePress 默认页脚。默认署名为「微信公众号：储凡」。
与 `getVipThemeConfig` 搭配：`getVipThemeConfig({ ...enableVipFooter(params), nav })`

## 参数

| 参数 | 类型 |
| ------ | ------ |
| `params?` | [`VipFooterConfig`](../interfaces/VipFooterConfig.md) |

## 返回

[`VipThemeFooterSlice`](../interfaces/VipThemeFooterSlice.md)

## 示例

```ts
enableVipFooter({
  labels: { copyright: '© {year} 示例站' },
  showBadge: true,
  pkgName: pkg.name,
  pkgVersion: pkg.version,
})
```
