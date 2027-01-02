[API 参考](../../../index.md) / [@142vip/vitepress](../index.md) / VipProjectTableProps

# 接口: VipProjectTableProps

定义于: [packages/vitepress/src/core/vip.ts:159](https://github.com/142vip/core-x/blob/next/packages/vitepress/src/core/vip.ts#L159)

首页、独立正文共用。默认不显示工具栏，避免给小型目录增加操作负担。

## 继承

- `VipTableAppearance`

## 派生类型

- [`VipHomeTableConfig`](VipHomeTableConfig.md)

## 属性

### border? %{#border}%

> `optional` **border?**: `boolean`

定义于: [shared/docs-theme/markdown-table.ts:30](https://github.com/142vip/core-x/blob/next/shared/docs-theme/markdown-table.ts#L30)

#### 继承自

`VipTableAppearance.border`

***

### compact? %{#compact}%

> `optional` **compact?**: `boolean`

定义于: [shared/docs-theme/markdown-table.ts:33](https://github.com/142vip/core-x/blob/next/shared/docs-theme/markdown-table.ts#L33)

兼容已有配置。显式指定 size 时优先使用 size。

#### 继承自

`VipTableAppearance.compact`

***

### data %{#data}%

> **data**: [`VipProject`](VipProject.md)[]

定义于: [packages/vitepress/src/core/vip.ts:161](https://github.com/142vip/core-x/blob/next/packages/vitepress/src/core/vip.ts#L161)

***

### emptyText? %{#emptytext}%

> `optional` **emptyText?**: `string`

定义于: [packages/vitepress/src/core/vip.ts:163](https://github.com/142vip/core-x/blob/next/packages/vitepress/src/core/vip.ts#L163)

***

### header? %{#header}%

> `optional` **header?**: `boolean`

定义于: [shared/docs-theme/markdown-table.ts:36](https://github.com/142vip/core-x/blob/next/shared/docs-theme/markdown-table.ts#L36)

仅控制表头底色，不移除列标题。

#### 继承自

`VipTableAppearance.header`

***

### hover? %{#hover}%

> `optional` **hover?**: `boolean`

定义于: [shared/docs-theme/markdown-table.ts:37](https://github.com/142vip/core-x/blob/next/shared/docs-theme/markdown-table.ts#L37)

#### 继承自

`VipTableAppearance.hover`

***

### searchable? %{#searchable}%

> `optional` **searchable?**: `boolean`

定义于: [packages/vitepress/src/core/vip.ts:162](https://github.com/142vip/core-x/blob/next/packages/vitepress/src/core/vip.ts#L162)

***

### size? %{#size}%

> `optional` **size?**: `"default"` \| `"small"` \| `"large"`

定义于: [shared/docs-theme/markdown-table.ts:34](https://github.com/142vip/core-x/blob/next/shared/docs-theme/markdown-table.ts#L34)

#### 继承自

`VipTableAppearance.size`

***

### stripe? %{#stripe}%

> `optional` **stripe?**: `boolean`

定义于: [shared/docs-theme/markdown-table.ts:31](https://github.com/142vip/core-x/blob/next/shared/docs-theme/markdown-table.ts#L31)

#### 继承自

`VipTableAppearance.stripe`

***

### title? %{#title}%

> `optional` **title?**: `string`

定义于: [packages/vitepress/src/core/vip.ts:160](https://github.com/142vip/core-x/blob/next/packages/vitepress/src/core/vip.ts#L160)
