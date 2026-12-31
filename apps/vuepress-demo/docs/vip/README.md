---
title: 联系作者与专栏
icon: lucide:messages-square
---

# 联系作者与专栏

运营 142VIP 站点时，联系信息和专栏地址不需要逐页维护。点右下角的对话图标查看作者联系方式；点指南针打开官网、408 和 JSC。手机上先点「更多」。

## 正文插入二维码

<VipContact />

```md
<VipContact />
```

正文和联系面板使用同一对本地二维码。浅色下不画边框，深色下保留白底，说明文字跟随正文颜色。关闭悬浮工具栏不影响正文中的组件。

## 哪些入口要保留

```ts
// 保留联系作者，关闭全部专栏。
getVipHopeTheme({}, { dock: { columns: false } })

// 只隐藏当前站点，保留另外两站。
getVipHopeTheme({}, { dock: { columns: { exam408: false } } })

// 普通站点不使用品牌预设，仍有明暗切换和回到顶部。
getVipHopeTheme({}, { brand: false })
```

| 字段 | 对应入口 |
| --- | --- |
| `dock.contact` | 联系作者与社区主页 |
| `dock.columns.vip` | 142VIP 官网 |
| `dock.columns.exam408` | 408 考试 |
| `dock.columns.code` | JSC 工作编程 |

## 本站配置

`vip.ts` 只放业务选项，作为 `getVipHopeTheme` 的第二个参数传入。本站从 `@142vip/open-source` 读取组织主页；只需要一条快捷链接时也可以直接写公开网址。

@[code ts](@demo/vip.ts)

投放位置由页面决定，见[广告与赞助商](../example/placements.md)。外链名单和交互见[外链确认](./outbound.md)。
