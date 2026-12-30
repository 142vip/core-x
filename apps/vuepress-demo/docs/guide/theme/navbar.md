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

点「指南」可以直接进入安装、配置等页面。带箭头的是分类，例如点「主题功能」会展开「导航栏」「侧边栏」等页面。屏幕右侧空间不足时，子菜单向左展开；短屏和触屏设备在原列表中展开。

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

- 当前页链接优先于 `activeMatch`，没有匹配时才选路径最长的上级目录。设置 `exact: true` 可禁止目录匹配子页。例如，打开「主题配置」时，「指南首页」不会同时高亮。
- 键盘操作：用 `Tab` 聚焦顶部栏目，按向下键展开。用上下键选择条目，向右键进入子菜单；向左键或 `Esc` 返回上一级。
- 点击右上角放大镜或使用搜索快捷键，输入「侧边栏」，选择结果跳转；按 `Escape` 退出候选列表或关闭搜索框。图标没有圆底，使用键盘导航时仍能看到焦点。
- 子分组带 `link` 时，点分类标题进入分组首页。点标题旁的箭头展开子项。
- 手机导航默认收起全部分组。收起再打开父分组，子分组会保持上次的开合状态。短屏下可以在面板内滚动查看剩余链接。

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

1. 点击「指南 → 主题功能」，再点「Markdown 增强」，前一个子菜单会收起。再次点击「指南」或面板外部关闭菜单。
2. 缩小到手机宽度，点击右上角菜单按钮，展开移动端导航屏。
3. 在移动端分别打开「主题功能」与「交互示例 → Markdown 示例」，确认层级与动画。
