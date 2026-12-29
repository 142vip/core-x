---
title: 侧边栏
icon: ri:side-bar-line
date: 2026-12-28
category:
  - 指南
  - 主题功能
tag:
  - 侧边栏
  - 移动端
---

# 侧边栏

侧边栏组件由 `SidebarLinks` / `SidebarGroup` 自建实现，样式集中在 `styles/sidebar.ts`。桌面端与正文使用同一底色，手机端为贴边直角抽屉，重点强化菜单上下级的区分。

## 层级设计

- **分组**：720px 及以上固定展开，不显示整栏或分组的折叠按钮。手机抽屉默认展开，可分别收起；`collapsible: false` 固定展开，`expanded: false` 初始收起。进入子页后自动展开所在分组。
- **子项**：按层级缩进，使用字重区分父子关系，不叠加背景色。
- **当前页**：链接文字加粗并使用主题色，父分组不重复高亮。

## 配置示例

```ts
import { defineVipSidebarConfig } from '@142vip/vuepress'

export const sidebarConfig = defineVipSidebarConfig({
  '/guide': [
    {
      text: '入门',
      icon: 'ri:compass-3-line',
      collapsible: false,
      children: [
        { text: '指南首页', link: '/guide/' },
        { text: '安装与启动', link: '/guide/getting-started.md' },
      ],
    },
    {
      text: '主题功能',
      icon: 'ri:palette-line',
      collapsible: true,
      expanded: true,
      children: [
        { text: '导航栏', link: '/guide/theme/navbar.md' },
        {
          text: '三级分组演示',
          collapsible: true,
          expanded: false,
          children: [
            { text: '层级样式', link: '/guide/theme/hierarchy.md' },
          ],
        },
      ],
    },
  ],
})
```

::: note 移动端抽屉
`<= 719px` 时侧边栏为贴边抽屉，宽度 `min(19.5rem, calc(100vw - 2.75rem))`，底部为左下角悬浮操作组按按钮高度和安全区预留空间。触控热区加大到 44px 左右，并保留三级层级缩进，展开态箭头不铺色块。
:::

## 验证步骤

1. 在桌面端直接查看「主题功能」下的全部链接。手机上打开侧栏，点「三级分组演示」展开子项。
2. 进入 [三级分组演示](./hierarchy.md)，确认仅当前页面高亮。
3. 手机宽度点击左下角操作组的侧边栏按钮，检查抽屉内一级 / 二级 / 三级菜单的缩进和当前页标记。
