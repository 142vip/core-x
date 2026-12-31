---
sidebar: false
aside: false
prev: false
next: false
---

# 142VIP 页脚预览

本页底部使用 `@142vip/vitepress` 的品牌页脚。包名和版本来自当前工作区，页面切到浅色模式时，页脚仍保留深色背景。

[品牌配置](../example/brand.md)中已经启用了 `enableVipFooter`。如果文章所在栏目配置了侧栏，只需在需要展示页脚的页面开头关闭侧栏：

```yaml
---
sidebar: false
aside: false
---
```

`sidebar` 控制左侧菜单，`aside` 控制右侧目录。只关右侧目录不会显示页脚。

[返回品牌配置](../example/brand.md) · [查看团队与开源项目](./community.md)
