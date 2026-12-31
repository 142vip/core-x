[API 参考](../../../index.md) / [@142vip/vitepress](../index.md) / defineVipVitepressConfig

# 函数: defineVipVitepressConfig()

> **defineVipVitepressConfig**(`userConfig?`, `options?`): `UserConfig`\<[`VipThemeConfig`](../type-aliases/VipThemeConfig.md)\>

定义于: [packages/vitepress/src/core/vitepress.ts:86](https://github.com/142vip/core-x/blob/next/packages/vitepress/src/core/vitepress.ts#L86)

定义 VitePress 配置
- 自动合并 `defaultVipThemeConfig`、默认 favicon `head`、SSR Vite 配置
- favicon：在站点 `head` 配置；logo / socialLinks：在 `getVipThemeConfig` 配置

## 参数

| 参数 | 类型 |
| ------ | ------ |
| `userConfig` | `UserConfig`\<[`VipThemeConfig`](../type-aliases/VipThemeConfig.md)\> |
| `options` | [`DefineVipVitepressConfigOptions`](../interfaces/DefineVipVitepressConfigOptions.md) |

## 返回

`UserConfig`\<[`VipThemeConfig`](../type-aliases/VipThemeConfig.md)\>

## 示例

```ts
defineVipVitepressConfig({
  title: 'Docs',
  themeConfig: getVipThemeConfig({ nav: [] }),
}, { mermaid: true })
```
