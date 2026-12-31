---
title: 外链确认
icon: lucide:external-link
---

# 外链确认

点击[站外示例](https://example.org/notes?from=docs)，核对域名和地址。选择「留在本站」或按 `Esc` 取消。只有选「继续访问」才会打开目标地址。

```ts
import { getVipHopeTheme } from '@142vip/vuepress'

export const theme = getVipHopeTheme({}, {
  business: { confirmExternal: true },
})
```

## 哪些链接会弹窗

| 链接 | 处理方式 |
| --- | --- |
| [本站指南](../guide/README.md) | 正常跳转 |
| [142VIP 官网](https://142vip.cn/)及其子域名 | 直接访问 |
| [其他网站](https://example.org/) | 显示域名和完整地址 |
| 包含用户名或密码的网页地址 | 提示更换链接，不提供继续访问按钮 |
| 下载、邮件和电话链接 | 浏览器直接处理 |

开关默认关闭。它只接管页面上的网页链接，不拦截地址栏输入或脚本跳转。它内置了 142VIP 域名例外，普通站点不需要这条规则时保持关闭。
