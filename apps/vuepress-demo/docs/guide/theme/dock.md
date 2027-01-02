---
title: 快捷操作
icon: lucide:panels-right-bottom
---

# 快捷操作

外观切换和回到顶部由 `dock` 控制。滚动这篇文档，默认超过 320 像素后右下角出现回顶按钮。打开导航、搜索或图片预览时，工具栏自动让出位置。

## 普通站点

下面的配置只显示外观、回顶和一个站内快捷链接。`brand: false` 不会影响你自己写的链接。`links` 中的 `icon` 可以用内置的 Lucide 图标名。

```ts
import { getVipHopeTheme } from '@142vip/vuepress'

export const theme = getVipHopeTheme({}, {
  brand: false,
  dock: {
    links: [{ text: '使用指南', link: '/guide/', icon: 'lucide:book-open' }],
    backToTopThreshold: 480,
  },
})
```

## 显示哪些按钮

| 字段 | 作用 |
| --- | --- |
| `appearance` | 设为 `false` 隐藏明暗切换按钮 |
| `backToTop` | 设为 `false` 隐藏回顶按钮 |
| `backToTopThreshold` | 回顶按钮的滚动阈值，单位为像素 |
| `links` | 自定义链接，按照数组顺序显示 |
| `contact`、`columns` | [联系作者与专栏](../../vip/README.md) |

在正文或首页底部插入 `<VipContact />` 后，当前页只保留正文中的二维码，其他页面照常显示联系按钮。

`dock: false` 关闭整组快捷操作，恢复主题原有的外观和回顶入口。需要固定的浅色站点时，同时设置主题的 `darkmode: 'disable'` 和 `dock.appearance: false`。

## 在小屏幕上试用

宽度不足 1280 像素或高度不超过 520 像素时，快捷操作改为横排。只有一个快捷入口时可以直接点；有多个时，先点三个点展开快捷操作。再点联系作者，按一次 `Esc` 返回快捷操作，再按一次收起。

在[长文章](../../example/long-article.md)里切换目录和侧栏，检查页尾是否能滚到工具栏上方。打印预览中不显示两侧的按钮。
