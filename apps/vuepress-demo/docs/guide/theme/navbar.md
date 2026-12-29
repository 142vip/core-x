---
title: 导航栏
icon: ri:menu-line
date: 2026-12-28
category:
  - 指南
  - 主题功能
tag:
  - 导航栏
  - 多级菜单
---

# 导航栏

桌面端悬停查看子菜单。手机上打开导航，只显示一级栏目，点标题逐级查看子项。

## 多级菜单配置

```ts
import { defineVipNavbarConfig } from '@142vip/vuepress'

export const navbarConfig = defineVipNavbarConfig([
  { text: '首页', icon: 'ri:home-5-line', link: '/' },
  {
    text: '指南',
    icon: 'ri:book-2-line',
    children: [
      { text: '安装与启动', link: '/guide/getting-started.md' },
      {
        text: '主题功能',
        icon: 'ri:palette-line',
        children: [
          { text: '导航栏', link: '/guide/theme/navbar.md' },
          { text: '侧边栏', link: '/guide/theme/sidebar.md' },
        ],
      },
    ],
  },
])
```

## 交互细节

- 一级导航使用胶囊式选中态，不再显示底部下划线。
- 点击右上角放大镜或使用搜索快捷键，输入「侧边栏」，选择结果跳转；按 `Escape` 关闭。图标没有圆底，使用键盘导航时仍能看到焦点。
- 二级分组行整行可点，箭头内嵌在行内；桌面端悬停或点击展开飞出子菜单，接近视口右侧时自动向左翻转。
- 手机导航默认收起全部分组。收起再打开父分组，子分组会保持上次的开合状态。触屏平板、短屏和长菜单在面板内展开，避免子菜单被裁切。

## 导航入口

| 位置 | 行为 | 验证页面 |
| --- | --- | --- |
| 顶部左侧 | 品牌 Logo + 站点名 | 任意页面 |
| 顶部导航 | 多级下拉（指南 / 交互示例） | 本页导航栏 |
| 顶部右侧 | 搜索、调色盘、仓库入口 | 本页导航栏 |
| 移动端 | 导航屏菜单 + 折叠分组 | 缩小窗口到 720px 以下 |

::: tip 图标离线打包
`plugins.icon.offline: true` 会把导航栏和快捷操作用到的 Iconify 图标打进构建产物。通过 URL 引用的站点 Logo 仍需单独加载。
:::

## 验证步骤

1. 桌面端悬停「指南」查看下拉面板与二级分组飞出方向。
2. 缩小到手机宽度，点击右上角菜单按钮，展开移动端导航屏。
3. 在移动端分别打开「主题功能」与「交互示例 → Markdown 示例」，确认层级与动画。
