---
title: 指南首页
icon: lucide:book-open
---

# 使用指南

第一次用 `@142vip/vuepress`，从[安装与启动](./getting-started.md)开始。已有文章的站点可以先换主题，再逐项核对配置，不需要改目录结构。

## 按任务查配置

| 任务 | 主要配置 | 例子 |
| --- | --- | --- |
| 用自己的站名、作者和配色 | `brand`、`author`、`$theme-color` | [主题配置](./configuration.md) |
| 按栏目组织文档 | `navbar`、`sidebar` | [导航栏](./theme/navbar.md)、[侧边栏](./theme/sidebar.md) |
| 在文章中定位章节 | `markdown.headers` | [目录浮层](./theme/toc.md) |
| 按时间、标签和分类浏览文章 | `plugins.blog`、`blog` | [搭建博客](./blog.md) |
| 搜索正文、配置部署路径 | `plugins.slimsearch`、`base` | [搜索与发布](./search.md) |
| 调整文章底部的信息 | `changelog`、`contributors` | [内容增强](./theme/content.md) |

## 对照源码看效果

[表格与对齐](./markdown/tables.md)演示了数值对齐和横向滚动；[代码与选项卡](./markdown/code.md)展示代码高亮、复制和文件导入。文章中需要说明请求顺序时，打开[公式与图表](./markdown/math-chart.md)，查看时序图并下载。

要画表关系、安排工期或比较两组数据，可以直接复制 [Mermaid 图表示例](../example/mermaid-examples.md)中的代码。

## 142VIP 站点

[业务专区](../vip/README.md)单独介绍联系作者、专栏互链、外链确认和赞助位。普通站点不需要复制这部分配置。
