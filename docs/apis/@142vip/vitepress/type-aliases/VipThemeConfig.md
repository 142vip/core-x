[API 参考](../../../index.md) / [@142vip/vitepress](../index.md) / VipThemeConfig

# 类型别名: VipThemeConfig

> **VipThemeConfig** = `Omit`\<`DefaultTheme.Config`, `"footer"`\> & `object`

定义于: [packages/vitepress/src/core/config.ts:210](https://github.com/142vip/core-x/blob/next/packages/vitepress/src/core/config.ts#L210)

扩展后的 VitePress 主题配置（含 `vipFooter`）

## 类型声明

### backTop?

> `optional` **backTop?**: `boolean`

独立于品牌页脚，带侧栏的文章也能返回顶部。

### floatingAppearance?

> `optional` **floatingAppearance?**: `boolean`

将明暗切换从导航栏移到右下角，不改变站点的外观偏好与存储。

### floatingContact?

> `optional` **floatingContact?**: `boolean`

无品牌页脚时显示联系作者。页面可通过同名 frontmatter 单独调整。

### footer?

> `optional` **footer?**: `DefaultTheme.Footer` \| `false`

### themeColor?

> `optional` **themeColor?**: `boolean`

在导航栏显示预设配色。关闭时不读写颜色偏好，保留站点自己的 CSS 变量。

### vipFooter?

> `optional` **vipFooter?**: `false` \| [`VipFooterConfig`](../interfaces/VipFooterConfig.md)
