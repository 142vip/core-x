---
sidebar: false
aside: false
prev: false
next: false
---

# 142VIP 页脚预览

本页底部使用 `@142vip/vitepress` 的品牌页脚。包名和版本来自当前工作区，点击右下角的月亮或太阳，检查页脚底色、版权文字和链接是否一起切换。二维码始终保留白底。

通过 `showBadge: true` 在版权信息下方显示官网、GitHub 和 NPM。回顶按钮独立配置，这样有侧栏的文章也能使用。

```ts
import { enableVipFooter, getVipThemeConfig } from '@142vip/vitepress'

export const themeConfig = getVipThemeConfig({
  floatingAppearance: true,
  backTop: true,
  ...enableVipFooter({ showBadge: true }),
})
```

[品牌配置](../example/brand.md)中已经启用了 `enableVipFooter`。如果文章所在栏目配置了侧栏，只需在需要展示页脚的页面开头关闭侧栏：

```yaml
---
sidebar: false
aside: false
---
```

`sidebar` 控制左侧菜单，`aside` 控制右侧目录。只关右侧目录不会显示页脚。

[返回品牌配置](../example/brand.md) · [查看团队与开源项目](./community.md)
