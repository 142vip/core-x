[API 参考](../../../index.md) / [@142vip/vuepress](../index.md) / VipVuepressThemeBehaviorOptions

# 接口: VipVuepressThemeBehaviorOptions

定义于: [packages/vuepress/src/theme/index.ts:70](https://github.com/142vip/core-x/blob/next/packages/vuepress/src/theme/index.ts#L70)

`getVipHopeTheme` 扩展参数。

在行为参数基础上增加本包自己的控制项；其余字段原样透传给上游主题。

## 继承

- `ThemeBehaviorOptions`

## 属性

### alias? %{#alias}%

> `optional` **alias?**: [`VipVuepressThemeAlias`](../type-aliases/VipVuepressThemeAlias.md)

定义于: [packages/vuepress/src/theme/index.ts:81](https://github.com/142vip/core-x/blob/next/packages/vuepress/src/theme/index.ts#L81)

主题别名覆盖；默认 `custom: true` 时可替换 `@theme-hope/...` 组件

#### 示例

```ts
alias: {
  '@theme-hope/components/home/HomePage': path.resolve(__dirname, './components/HomePage.vue'),
}
```

***

### brand? %{#brand}%

> `optional` **brand?**: `boolean`

定义于: [packages/vuepress/src/theme/index.ts:83](https://github.com/142vip/core-x/blob/next/packages/vuepress/src/theme/index.ts#L83)

关闭 142VIP 站点预设，保留通用主题和显式配置的业务入口。默认开启以兼容已有站点。

***

### business? %{#business}%

> `optional` **business?**: [`VipBusinessOptions`](VipBusinessOptions.md)

定义于: [packages/vuepress/src/theme/index.ts:87](https://github.com/142vip/core-x/blob/next/packages/vuepress/src/theme/index.ts#L87)

联系作者、站外跳转和赞助位。

***

### clientFixes? %{#clientfixes}%

> `optional` **clientFixes?**: `boolean` \| [`VipVuepressClientFixOptions`](VipVuepressClientFixOptions.md)

定义于: [packages/vuepress/src/theme/index.ts:93](https://github.com/142vip/core-x/blob/next/packages/vuepress/src/theme/index.ts#L93)

内置客户端修复开关，默认全部开启。

设为 `false` 关闭全部修复；也可按项关闭。上游主题修复对应问题后可直接关掉。

***

### closedSource? %{#closedsource}%

> `optional` **closedSource?**: `boolean`

定义于: [packages/vuepress/src/theme/index.ts:114](https://github.com/142vip/core-x/blob/next/packages/vuepress/src/theme/index.ts#L114)

闭源站点开关，默认关闭。

开启后仅在生产构建（`NODE_ENV=production`）中移除仓库链接、编辑此页、贡献者、
更新日志与作者对外链接等开源信息；开发模式仍保留编辑此页，便于本地维护。

***

### dock? %{#dock}%

> `optional` **dock?**: [`VipVuepressDockBehaviorOptions`](../type-aliases/VipVuepressDockBehaviorOptions.md)

定义于: [packages/vuepress/src/theme/index.ts:107](https://github.com/142vip/core-x/blob/next/packages/vuepress/src/theme/index.ts#L107)

右下角悬浮 Dock（外观主题切换 / 回到顶部 / 快捷链接 / VIP 联系作者与专栏外链），默认随主题增强开启。

设为 `false` 关闭并还原上游外观入口与 `backToTop` 插件；
传入对象可配置快捷链接、VIP 联系作者与专栏外链开关、回到顶部阈值以及外观切换 / 回到顶部按钮的开关。

***

### enhance? %{#enhance}%

> `optional` **enhance?**: `boolean` \| [`VipVuepressThemeEnhanceOptions`](VipVuepressThemeEnhanceOptions.md)

定义于: [packages/vuepress/src/theme/index.ts:100](https://github.com/142vip/core-x/blob/next/packages/vuepress/src/theme/index.ts#L100)

主题视觉增强开关，默认全部开启。

设为 `false` 关闭全部增强；也可按项关闭。增强依赖上游主题的组件与类名，
升级 `vuepress-theme-hope` 后需按 FEATURES.md 中的清单核对兼容性。

***

### mergeMode? %{#mergemode}%

> `optional` **mergeMode?**: [`VipVuepressThemeMergeMode`](../type-aliases/VipVuepressThemeMergeMode.md)

定义于: [packages/vuepress/src/theme/index.ts:121](https://github.com/142vip/core-x/blob/next/packages/vuepress/src/theme/index.ts#L121)

包内默认项与用户配置的合并方式，默认 `'deep'`。

- `'deep'`：普通对象递归合并，只写差异项
- `'shallow'`：仅顶层覆盖（旧行为）；上游配置结构调整时可临时切回

***

### table? %{#table}%

> `optional` **table?**: [`VipTableOptions`](VipTableOptions.md)

定义于: [packages/vuepress/src/theme/index.ts:85](https://github.com/142vip/core-x/blob/next/packages/vuepress/src/theme/index.ts#L85)

正文表格的默认外观，随 enhance.content 启用。
