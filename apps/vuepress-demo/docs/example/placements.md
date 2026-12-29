---
title: 广告与赞助商
description: 在 Markdown 中安排单条广告、赞助商网格或紧凑横排，并验证外链确认和打印效果。
---

# 广告与赞助商

下面用示例域名演示排版，不代表真实合作。点书名可以查看目标地址，按 Esc 留在本页。

## 正文广告

<VipAd placement="reading" />

在段落之间单独写一行 `<VipAd placement="reading" />`。名称对应配置里的 `ads.reading`。删掉这一项，所有引用它的页面会同时撤下这条广告。

<VipAd placement="unassigned" />

## 赞助商网格

<VipSponsors />

`<VipSponsors />` 适合放在文章末尾。缩窄窗口，两列会变成一列；没有标志的条目直接从名称开始。

## 紧凑横排

<VipSponsors compact />

`<VipSponsors compact />` 复用同一份名单，只显示标志和名称。打开打印预览，以上三个区域都会隐藏。

## 站点配置

把 `business` 放进 `getVipHopeTheme` 的第二个参数。示例标志位于站点的 `.vuepress/public/network.svg`，部署到子目录时无需手动拼接前缀。

```ts
getVipHopeTheme({}, {
  business: {
    confirmExternal: true,
    ads: {
      reading: {
        name: '图解计算机网络',
        description: '从一次网页请求读懂分层与封装',
        logo: '/network.svg',
        link: 'https://example.org/network',
      },
    },
    sponsors: [
      { name: '示例工作室', logo: '/network.svg', link: 'https://example.org/', description: '技术图解与排版示例' },
      { name: '示例书店', link: 'https://example.com/', description: '计算机读物与课程示例' },
    ],
  },
})
```

名称和 HTTPS 链接必填。标志和说明可以省略。配置会发到浏览器，别放密钥、内部地址或统计脚本。外链确认是独立开关，关闭它不影响广告与赞助商展示。
