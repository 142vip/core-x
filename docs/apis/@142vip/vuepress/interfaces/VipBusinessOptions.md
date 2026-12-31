[API 参考](../../../index.md) / [@142vip/vuepress](../index.md) / VipBusinessOptions

# 接口: VipBusinessOptions

定义于: [packages/vuepress/src/plugins/plugin-theme-enhance.ts:82](https://github.com/142vip/core-x/blob/next/packages/vuepress/src/plugins/plugin-theme-enhance.ts#L82)

## 属性

### ads? %{#ads}%

> `optional` **ads?**: `Record`\<`string`, [`VipSponsor`](VipSponsor.md)\>

定义于: [packages/vuepress/src/plugins/plugin-theme-enhance.ts:88](https://github.com/142vip/core-x/blob/next/packages/vuepress/src/plugins/plugin-theme-enhance.ts#L88)

按版位分别投放；只接收静态素材，不接收脚本或 HTML。

***

### confirmExternal? %{#confirmexternal}%

> `optional` **confirmExternal?**: `boolean`

定义于: [packages/vuepress/src/plugins/plugin-theme-enhance.ts:84](https://github.com/142vip/core-x/blob/next/packages/vuepress/src/plugins/plugin-theme-enhance.ts#L84)

确认站外网页跳转，默认关闭。

***

### sponsors? %{#sponsors}%

> `optional` **sponsors?**: [`VipSponsor`](VipSponsor.md)[]

定义于: [packages/vuepress/src/plugins/plugin-theme-enhance.ts:86](https://github.com/142vip/core-x/blob/next/packages/vuepress/src/plugins/plugin-theme-enhance.ts#L86)

在 Markdown 内使用 VipSponsors 决定展示位置。
