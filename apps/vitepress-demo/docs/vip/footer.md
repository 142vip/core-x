---
sidebar: false
aside: false
prev: false
next: false
---

# 142VIP 页脚预览

设置 `themeConfig.floatingContact: true` 后，未展示品牌页脚的页面会在右下角显示「联系作者」。正文已有联系区时，在页面 frontmatter 中设置 `floatingContact: false`。

本页使用 `@142vip/vitepress` 的品牌页脚。默认署名为「微信公众号：储凡」，包名和版本号来自 `package.json`。切换右下角的明暗模式，页脚会跟随页面变色。

## 自定义署名

把版权行写在 `labels.copyright` 中，`{year}` 会替换为当前年份。若要沿用默认署名，删除示例中的 `labels` 即可。

```ts
import { enableVipFooter, getVipThemeConfig } from '@142vip/vitepress'

export const themeConfig = getVipThemeConfig({
  floatingAppearance: true,
  backTop: true,
  ...enableVipFooter({
    labels: { copyright: '© {year} 示例站' },
    showBadge: true,
  }),
})
```

如果页脚只需要版本号，传入 `pkgVersion`，省略 `pkgName`。例如 `pkgVersion: '1.2.0'` 显示为 `Release Version 1.2.0`。

`showBadge: true` 显示官网、GitHub 和 npm 链接。`backTop` 独立控制回顶按钮，关闭页脚不影响回顶。

## 在文章页显示页脚

品牌页脚默认出现在首页和没有侧栏的页面。只想让某一篇文章显示页脚，在该页的 Markdown 文件开头加上：

```yaml
---
sidebar: false
---
```

`sidebar` 控制左侧菜单，`aside` 控制右侧目录。只关右侧目录不会显示页脚。

[返回品牌配置](../example/brand.md) · [查看团队与开源项目](./community.md)
