---
title: 右下角 Dock
icon: ri:layout-right-line
date: 2026-12-28
category:
  - 指南
  - 主题功能
tag:
  - Dock
  - 悬浮按钮
---

# 右下角 Dock

手机底栏右侧可直接切换外观和回到顶部。只有一个快捷入口时，直接点击图标；有多个入口时，点「更多」展开。

打开打印预览，左右两侧的悬浮按钮都应隐藏。退出预览后，按钮恢复显示，不需要刷新页面。

## 开关专栏

```ts
// JSC 和 408：只关专栏，保留联系作者、外观和回顶。
getVipHopeTheme({}, { dock: { columns: false } })

// 所有专栏都显示；也可以省略 columns。
getVipHopeTheme({}, { dock: { columns: true } })

// 只隐藏 JSC，保留官网和 408。
getVipHopeTheme({}, { dock: { columns: { code: false } } })
```

## 功能组成

- **联系作者**：点气泡图标，左侧二维码用于关注公众号，右侧用于添加微信好友。明暗模式下二维码都保留白底。下方的图标可打开作者的社区主页。
- **专栏外链**：点击指南针，按站点 Logo 区分 142vip、408 和 JSC。图片加载失败时显示离线图标。
- **外观切换**：月亮和太阳图标在浅色 / 深色之间切换，悬停时图标轻旋。
- **回到顶部**：滚动超过阈值后出现，点击平滑回顶；默认阈值为 320px。
- **快捷链接**：通过 `dock.links` 追加，本例链接至主题源码。

## 配置示例

```ts
getVipHopeTheme({}, {
  dock: {
    contact: true,
    columns: {
      vip: true,
      exam408: true,
      code: true,
    },
    links: [
      {
        text: '主题源码',
        link: 'https://github.com/142vip/core-x/tree/next/packages/vuepress',
        icon: 'ri:code-s-slash-line',
      },
    ],
    appearance: true,
    backToTop: true,
    backToTopThreshold: 320,
  },
})
```

::: tip 交互细节
- 联系面板和专栏列表不能同时打开。点另一个入口时，当前面板会自动收起。
- 点击外部区域可收起快捷操作。按 `Escape` 逐层关闭，并把焦点归还给触发按钮。
- 触屏设备（`hover: none`）隐藏悬停文字标签，避免遮挡内容。
- 窗口宽度小于 960px 或高度不超过 520px 时，工具栏横向排列。手机上左侧用于侧栏和目录，右侧用于快捷操作。
:::

## 验证步骤

1. 点击联系作者气泡，检查两张二维码是否完整，尤其是四周的留白。
2. 点击专栏外链按钮，确认三个入口按官网、408、JSC 的顺序出现。
3. 在长页面中向下滚动，点击向上箭头回到页首。
4. 切换浅色 / 深色，分别打开联系面板，检查二维码及下方文字是否清晰。

## 在正文展示二维码

直接写 `<VipContact />`。两张图片来自本地依赖，关闭 Dock 不影响正文显示。

<VipContact />

## 外链确认与赞助位

单条广告与赞助网格的完整配置见[广告与赞助商](../../example/placements.md)。下面两家均为虚构示例。点击名称可以预览确认窗口，按 `Esc` 或选「留在本站」取消。[官网](https://142vip.cn/)和当前站点的链接不触发确认。

```ts
getVipHopeTheme({}, {
  business: {
    confirmExternal: true,
    sponsors: [
      { name: '示例工作室', logo: '/network.svg', link: 'https://example.org/', description: '技术图解与排版示例' },
      { name: '示例书店', link: 'https://example.com/', description: '计算机读物与课程示例' },
    ],
  },
})
```

用 `<VipSponsors />` 展示名称和说明，列数随正文宽度调整。

<VipSponsors />

页末空间有限时，用 `<VipSponsors compact />` 只展示名称和可选的标志。未配置赞助商时不占位置。

<VipSponsors compact />
