---
home: true
title: 使用手册
heroText: "@142vip/vuepress"
heroImage: /handbook.svg
heroAlt: 文档页、代码示例与阅读书签
tagline: 用 Markdown 搭建文档站和博客。内置中文搜索、文章目录、代码示例和交互图表。
actions:
  - text: 快速开始
    icon: lucide:zap
    link: /guide/getting-started.md
    type: primary
  - text: 查看示例
    icon: lucide:book-open
    link: /example/test-1.md
    type: secondary
  - text: 图表与思维导图
    icon: lucide:workflow
    link: /example/mermaid-examples.md
    type: secondary
highlights:
  - features:
      - title: 导航与搜索
        icon: lucide:search
        details: 用多级目录组织文章，按关键词定位段落。
        link: /guide/search.md
      - title: 表格与代码
        icon: lucide:table-2
        details: 对齐字段和数值，横向查看完整的配置项。
        link: /guide/markdown/tables.md
      - title: Mermaid 图表
        icon: lucide:workflow
        details: 从审稿流程到发文统计，查看源码或下载 SVG。
        link: /example/mermaid-examples.md
      - title: 博客与专栏
        icon: lucide:book-open-text
        details: 按日期归档，用分类和标签串起相关笔记。
        link: /guide/blog.md
---

## 常用配置

| 使用场景 | 配置项 | 示例 |
| --- | --- | --- |
| 给现有站点换主题 | [`getVipHopeTheme`](./guide/configuration.md) | [主题色与布局](./guide/configuration.md#主题色) |
| 给长文加目录 | [`markdown.headers`](./guide/theme/toc.md) | [多级目录](./example/long-article.md) |
| 同时给出几种安装命令 | [`markdown.codeTabs`](./guide/markdown/code.md) | [切换代码](./example/code-tabs.md) |
| 展示作者与更新记录 | [`pageInfo`](./guide/theme/content.md) | [文章信息](./example/test-2.md) |

需要专栏互链、联系作者或配置赞助位？查看 [142VIP 专区](./vip/README.md)。
