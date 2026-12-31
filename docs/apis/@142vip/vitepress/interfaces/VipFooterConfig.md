[API 参考](../../../index.md) / [@142vip/vitepress](../index.md) / VipFooterConfig

# 接口: VipFooterConfig

定义于: [packages/vitepress/src/core/vip.ts:59](https://github.com/142vip/core-x/blob/next/packages/vitepress/src/core/vip.ts#L59)

VitePress `themeConfig.vipFooter` 配置。
- 设为 `false` 可关闭 `defineVipExtendsTheme` 注入的全局页脚
- 通过 `labels.copyright` 自定义版权行，`{year}` 会替换为当前年份。

## 继承

- `VipFooterContent`

## 属性

### labels? %{#labels}%

> `optional` **labels?**: `Partial`\<[`VipFooterLabels`](../type-aliases/VipFooterLabels.md)\>

定义于: [packages/vitepress/src/core/vip.ts:60](https://github.com/142vip/core-x/blob/next/packages/vitepress/src/core/vip.ts#L60)

#### 重写了

`VipFooterContent.labels`

***

### license? %{#license}%

> `optional` **license?**: `string`

定义于: [packages/vitepress/src/core/vip.ts:64](https://github.com/142vip/core-x/blob/next/packages/vitepress/src/core/vip.ts#L64)

仅 `getVipFooter` 使用；全局页脚请用 `VipFooter`

***

### showBackTop? %{#showbacktop}%

> `optional` **showBackTop?**: `boolean`

定义于: [packages/vitepress/src/core/vip.ts:62](https://github.com/142vip/core-x/blob/next/packages/vitepress/src/core/vip.ts#L62)

随品牌页脚显示回顶按钮；全站回顶请使用 `themeConfig.backTop`。
