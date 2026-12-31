---
title: 搭建博客
icon: lucide:book-open-text
---

# 搭建博客

本站用 `docs/guide/` 写使用说明，用 `docs/posts/` 写博客。打开<RouteLink to="/article/">文章列表</RouteLink>，可以看到三篇笔记。第一页显示两篇，剩下一篇在第二页。指南和示例不参与排序。

## 只收录文章目录

在 `vuepress.config.ts` 同级新建 `blog.ts`。下面就是本站使用的文件。`plugins.blog` 决定收录哪些页面，外层的 `blog` 决定每页显示几篇、显示哪些信息。

@[code ts](@demo/blog.ts)

把两部分交给主题。没有其他配置时可以直接传入 `blogOptions`：

```ts
import { defineVipVuepressConfig, getVipHopeTheme } from '@142vip/vuepress'
import { blogOptions } from './blog'

export default defineVipVuepressConfig({
  title: '站点笔记',
  theme: getVipHopeTheme({
    ...blogOptions,
    navbar: [
      { text: '文章', link: '/article/' },
      { text: '分类', link: '/category/' },
      { text: '标签', link: '/tag/' },
      { text: '时间轴', link: '/timeline/' },
    ],
  }, { brand: false }),
})
```

`intro` 是点击作者头像后的去向。独立博客没有本页时，把它改成自己的介绍页，或直接删掉。已有 `plugins` 时，合并 `blogOptions.plugins`，不要让后写的对象覆盖前面的配置。

## 写一篇文章

新建 `docs/posts/cache.md`。在 `<!-- more -->` 前写一段摘要，读者不用点进正文就能判断是否值得读。`date` 用于排序，`category` 和 `tag` 分别出现在<RouteLink to="/category/">分类</RouteLink>和<RouteLink to="/tag/">标签</RouteLink>中。

```md
---
title: 更新后为什么还看到旧图？
date: 2026-04-12
category: [发布]
tag: [缓存, 图片]
---

图片内容变了，地址没变，浏览器仍可能使用缓存。

<!-- more -->

给图片换一个带版本号的文件名，并在正文里更新引用。
```

## 侧栏与时间轴

在文章的 frontmatter 中加上 `star: true`，侧栏的「文章」就会列出这篇文章。没有星标时，侧栏展示列表前五篇。点下方的「文章列表」可打开完整列表。

<RouteLink to="/timeline/">时间轴</RouteLink>按年份分组，日期取自文章的 `date`。侧栏和归档页都保留完整标题链接，空间不足时只省略显示。要让一篇文章不参与归档，在 `plugins.blog.filter` 中排除它。

## 让博客成为首页

如果站点以写作为主，把 `docs/README.md` 的开头换成下面这段。`hero: false` 会让文章列表直接出现在首屏。希望保留产品介绍时，维持本站的[图文首页](./configuration.md#首页入口)，把 `/article/` 作为独立入口。

```yaml
---
home: true
layout: Blog
hero: false
title: 站点笔记
---
```
