# 快速开始

接入 `@142vip/vitepress` 需要两个文件。`defineVipVitepressConfig` 负责站点配置和 Markdown 解析，`defineVipExtendsTheme` 加载样式、注册图表组件。已有文档站可以直接看[如何接入现有项目](#接入现有项目)。

## 安装

以下示例从项目根目录运行，`package.json` 中需要有 `"type": "module"`。已有项目先核对 Vue 和 VitePress 的版本，避免同时安装两份 Vue。

::: code-group
```sh [pnpm]
pnpm add -D @142vip/vitepress vitepress@1.6.4 vue@3.5.40 sass
```

```sh [npm]
npm install -D @142vip/vitepress vitepress@1.6.4 vue@3.5.40 sass
```
:::

## 配置站点

先建一个名为「开发笔记」的站点。首页放在 `docs/index.md`，配置文件放在与 `docs` 同级的 `.vitepress` 目录。

**.vitepress/config.ts**

<<< ../../.vitepress/examples/.vitepress/config.ts

**.vitepress/theme/index.ts**

<<< ../../.vitepress/examples/.vitepress/theme/index.ts

这几个选项分别解决什么问题？

| 需要的效果 | 配置位置 | 写法 |
| --- | --- | --- |
| 保留自己的站名和页脚，使用中文菜单 | 第二个参数 | `brand: false` |
| 在浏览器里搜索文章 | `themeConfig` | `search: zhLocalSearch` |
| 在页脚右侧显示最近更新时间 | 站点配置的第一层 | `lastUpdated: true` |
| 长文章可以回到顶部 | `themeConfig` | `backTop: true` |
| 把代码块渲染成图表 | 第二个参数 | `mermaid: true` 或指定主题 |

`brand: false` 不会清空你主动配置的 Logo、社交链接和页脚。个人博客和团队手册用上面的配置就够了。

`lastUpdated` 读取文章的 Git 提交时间。页面底部显示的 `最近更新: 2026/12/29 13:50` 不是部署时间。要换文案，设置 `themeConfig.lastUpdated.text`。

## 写第一篇笔记

把下面这段放进 `docs/index.md`：

<<< ../../.vitepress/examples/docs/index.md

::: code-group
```sh [pnpm]
pnpm exec vitepress dev
```

```sh [npm]
npx vitepress dev
```
:::

浏览器里应当能看到流程图。打开搜索框，输入「发版前检查」，选中结果就能跳到对应标题。如果页面仍显示代码，先核对主题入口和 `mermaid` 选项是否都已配置。

## 接入现有项目

保留原来的 `srcDir`、`base`、导航和侧栏，把原先交给 `defineConfig` 的对象传给 `defineVipVitepressConfig`。下面用 `site` 代指原配置文件的默认导出，假设已把它改名为 `site.ts`。

```ts [.vitepress/config.ts]
import { defineVipVitepressConfig, zhLocalSearch } from '@142vip/vitepress'
import site from './site'

export default defineVipVitepressConfig({
  ...site,
  themeConfig: {
    ...site.themeConfig,
    search: site.themeConfig?.search ?? zhLocalSearch,
  },
}, { brand: false, mermaid: true })
```

如果项目已经注册过图表插件，只保留一个解析器。原主题里注册的 Vue 组件可以放在 [enhanceApp](./theme.md#注册已有组件) 中，不必重写布局。

下一步：[添加导航与搜索](./navigation.md)，或在首页放一张[项目表](../example/projects.md)。
