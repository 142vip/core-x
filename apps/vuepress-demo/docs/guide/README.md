---
title: 指南首页
icon: ri:compass-3-line
date: 2026-12-28
category:
  - 指南
tag:
  - "@142vip/vuepress"
  - VuePress
---

# 指南首页

新建站点，先看[安装与启动](./getting-started.md)。已有站点可以直接对照[主题配置](./configuration.md)，检查导航、配色和快捷操作。

## 从哪开始

- [安装与启动](./getting-started.md)：安装依赖、启动演示站、打包主题。
- [主题配置](./configuration.md)：`getVipHopeTheme` 选项、Dock 配置与增强开关。
- [主题功能](./theme/navbar.md)：导航栏、侧边栏、目录、Dock 与内容增强。
- [Markdown 增强](./markdown/containers.md)：容器、选项卡、公式与 Mermaid 图表。

## 常用配置

| 能力 | 入口 | 说明 |
| --- | --- | --- |
| 站点配置封装 | `defineVipVuepressConfig` | 补全 `locales` / `lang` / 默认主题 / Vite bundler |
| 主题继承 | `getVipHopeTheme` | 设置导航、阅读布局和快捷操作 |
| 导航栏 / 侧栏助手 | `defineVipNavbarConfig` / `defineVipSidebarConfig` | 下游只需依赖本包即可完成配置 |
| 右下角 Dock | `getVipHopeTheme(theme, { dock })` | 快捷链接、联系作者、专栏外链、外观切换、回到顶部 |
| 内容增强 | `enhance.content` | 更新日志 Markdown 渲染与贡献者无序列表 |

## 验证建议

1. 缩放窗口到 `390px` / `768px` / `1024px` / `1440px`，检查导航栏、侧边栏抽屉、目录浮层与 Dock 的位置和层级。
2. 打开 [长文章与多级目录](../example/long-article.md)，滚动页面观察目录高亮与回到顶部按钮。
3. 打开 [贡献者折叠（7 位）](../example/contributors-demo.md)，确认默认展示 5 位并可展开全部。
4. 点击右下角 Dock 的联系作者与专栏外链，按 `Escape` 逐层关闭面板。
