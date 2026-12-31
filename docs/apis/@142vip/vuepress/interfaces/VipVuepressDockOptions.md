[API 参考](../../../index.md) / [@142vip/vuepress](../index.md) / VipVuepressDockOptions

# 接口: VipVuepressDockOptions

定义于: [packages/vuepress/src/theme/dock.ts:50](https://github.com/142vip/core-x/blob/next/packages/vuepress/src/theme/dock.ts#L50)

右下角悬浮 Dock 配置

## 属性

### appearance? %{#appearance}%

> `optional` **appearance?**: `boolean`

定义于: [packages/vuepress/src/theme/dock.ts:58](https://github.com/142vip/core-x/blob/next/packages/vuepress/src/theme/dock.ts#L58)

是否显示外观主题切换按钮，默认开启

***

### backToTop? %{#backtotop}%

> `optional` **backToTop?**: `boolean`

定义于: [packages/vuepress/src/theme/dock.ts:60](https://github.com/142vip/core-x/blob/next/packages/vuepress/src/theme/dock.ts#L60)

是否显示回到顶部按钮，默认开启

***

### backToTopThreshold? %{#backtotopthreshold}%

> `optional` **backToTopThreshold?**: `number`

定义于: [packages/vuepress/src/theme/dock.ts:62](https://github.com/142vip/core-x/blob/next/packages/vuepress/src/theme/dock.ts#L62)

回到顶部按钮出现所需的滚动距离（px），默认 320

***

### columns? %{#columns}%

> `optional` **columns?**: [`VipVuepressDockColumnsBehavior`](../type-aliases/VipVuepressDockColumnsBehavior.md)

定义于: [packages/vuepress/src/theme/dock.ts:56](https://github.com/142vip/core-x/blob/next/packages/vuepress/src/theme/dock.ts#L56)

VIP 专栏外链开关（142vip 官网 / 408 / code），默认全部开启

***

### contact? %{#contact}%

> `optional` **contact?**: `boolean`

定义于: [packages/vuepress/src/theme/dock.ts:54](https://github.com/142vip/core-x/blob/next/packages/vuepress/src/theme/dock.ts#L54)

是否显示 VIP 联系作者入口（微信 / 各平台主页），默认开启

***

### links? %{#links}%

> `optional` **links?**: [`VipVuepressDockLink`](VipVuepressDockLink.md)[]

定义于: [packages/vuepress/src/theme/dock.ts:52](https://github.com/142vip/core-x/blob/next/packages/vuepress/src/theme/dock.ts#L52)

附加快捷链接，按配置顺序排列在外观切换与回到顶部按钮上方
