[API 参考](../../../index.md) / [@142vip/vitepress](../index.md) / DefineVipVitepressConfigOptions

# 接口: DefineVipVitepressConfigOptions

定义于: [packages/vitepress/src/core/vitepress.ts:21](https://github.com/142vip/core-x/blob/next/packages/vitepress/src/core/vitepress.ts#L21)

defineVipVitepressConfig 可选拓展

## 属性

### appBuildLog? %{#appbuildlog}%

> `optional` **appBuildLog?**: `VipAppBuildLogOptions`

定义于: [packages/vitepress/src/core/vitepress.ts:36](https://github.com/142vip/core-x/blob/next/packages/vitepress/src/core/vitepress.ts#L36)

浏览器控制台打印站点版本与更新时间（`@142vip/vue` `setupVipAppBuildLog`）

***

### brand? %{#brand}%

> `optional` **brand?**: `boolean`

定义于: [packages/vitepress/src/core/vitepress.ts:23](https://github.com/142vip/core-x/blob/next/packages/vitepress/src/core/vitepress.ts#L23)

普通文档站设为 false，不注入品牌图标及页脚，保留用户显式传入的配置。

***

### mermaid? %{#mermaid}%

> `optional` **mermaid?**: `boolean` \| [`VipMermaidOptions`](VipMermaidOptions.md)

定义于: [packages/vitepress/src/core/vitepress.ts:32](https://github.com/142vip/core-x/blob/next/packages/vitepress/src/core/vitepress.ts#L32)

Mermaid 支持
- `true` / 对象：启用（对象可设默认主题）
- `false`：显式关闭
- 不传时不注册图表解析规则

***

### table? %{#table}%

> `optional` **table?**: [`VipTableOptions`](VipTableOptions.md)

定义于: [packages/vitepress/src/core/vitepress.ts:25](https://github.com/142vip/core-x/blob/next/packages/vitepress/src/core/vitepress.ts#L25)

Markdown 表格默认外观，不影响原生 HTML 和组件。
