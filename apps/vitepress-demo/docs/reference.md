# 配置参考

先看代码要写在哪个文件。站点配置在 Node 中执行，Vue 组件和插槽放在主题入口或文章中。`themeConfig` 会发给浏览器，不要往里面放组件、函数或私有凭据。

| 导入路径 | 使用位置 | 示例 |
| --- | --- | --- |
| `@142vip/vitepress` | `.vitepress/config.ts` | [配置站点](./guide/start.md#配置站点) |
| `@142vip/vitepress/theme` | `.vitepress/theme/index.ts` | [扩展布局](./guide/theme.md#在首页显示版本) |
| `@142vip/vitepress/components` | Vue 或 Markdown 的 `<script setup>` | [插入项目表](./example/projects.md#手写项目数据) |
| `@142vip/vitepress/workspace` | `.data.ts` 数据加载器 | [按目录读取版本](./example/projects.md#从工作区读取版本) |

## 站点配置

`defineVipVitepressConfig(config, options)` 的第一个参数放标题、导航等站点设置，第二个参数控制包提供的功能。

<<< ../.vitepress/examples/.vitepress/config.ts

| 第二个参数 | 默认值 | 配置效果 |
| --- | --- | --- |
| `brand` | `true` | 通用站点传 `false`，不补品牌图标，使用中文菜单、翻页和错误页 |
| `table` | 仅开启行高亮 | 配置 [Markdown 表格的边框、行距、对齐、固定表头和首列](./example/markdown.md#全站设置和单表覆盖) |
| `mermaid` | 关闭 | `true` 使用默认主题，也可传 `{ theme: 'neutral' }`，见[图表配色](./example/mermaid.md#单图配色) |
| `appBuildLog` | 关闭 | 传 `{ version }`，在浏览器控制台显示[版本和构建时间](./guide/build.md#确认发布版本) |

`defaultVipThemeConfig` 的语言是 `zh-CN`。源码、缓存、输出和静态资源目录依次为 `./`、`./.vitepress/.vite`、`./dist` 和 `static`。本站把源码目录改成了 `docs`。

### 导航和搜索

`themeConfig.floatingAppearance: true` 将[明暗切换](./guide/theme.md#右下角切换明暗)移到右下角，与 `backTop` 分别控制。`themeConfig.themeColor` 默认关闭。设为 `true` 后，读者可以在[导航栏色盘](./guide/theme.md#导航栏色盘)里选择配色。

| 导出 | 作用 |
| --- | --- |
| `getDocsThemeConfig` | 单独获取中文菜单、目录、翻页和错误页。`brand: false` 已自动调用 |
| `defineVipNavbarConfig` | 接收顶部导航数组，返回同一数组并提供类型提示 |
| `defineVipSidebarConfig` | 接收侧栏数组；分栏目时，各路径分别调用 |
| `zhLocalSearch` | 本地搜索配置，直接赋给 `themeConfig.search` |
| `zhSearch` | Algolia 的中文文案，赋给 `search.options.locales` |

[导航与搜索](./guide/navigation.md)里有导航与侧栏共用同一份数据的示例，以及从本地搜索切换到 Algolia 的写法。

### Markdown 解析

使用 `defineVipVitepressConfig` 时，在 `markdown` 里覆盖[代码主题和渲染规则](./example/markdown.md#代码高亮)。代码块默认显示行号。`markdown.lineNumbers: false` 可关闭行号，`markdown.codeCopyButtonTitle` 设置复制按钮的提示文字。`defaultVipMarkdown` 的属性定界符是 `%{` 和 `}%`。

如果已有自己的站点配置，只想复用 Markdown 解析，可以单独调用 `defineVipMarkdownConfig`。这个函数**默认开启图表解析**，与站点入口的默认值不同。渲染图表仍需加载主题入口。

```ts [.vitepress/config.ts]
import { defineVipMarkdownConfig } from '@142vip/vitepress'
import { defineConfig } from 'vitepress'

export default defineConfig({
  markdown: defineVipMarkdownConfig(
    { lineNumbers: true },
    { theme: 'neutral' },
  ),
})
```

自己维护 Markdown 解析器时，可用 `vipMermaidMarkdown(md, { theme: 'neutral' })` 注册围栏。`configureVipMermaid` 设置独立插件的默认主题，`VIP_MERMAID_THEMES` 列出可用主题，`resolveVipMermaidTheme` 解析明暗模式下的主题。以上三种接入方式选一种即可。

## 主题与通用组件

`defineVipExtendsTheme(theme, options)` 是主题入口的默认导出。注册 Vue 组件用 `theme.enhanceApp`，调整页面内容用 `options.layoutSlots` 或 `options.homePage`。

| 组件 | 配置示例 |
| --- | --- |
| `VipHomePage` | [首页项目表](./example/projects.md#传给首页)，可以传多张表或在 `defaultSlot` 中追加内容 |
| `VipTable` | [列排序、固定表头与首列、单元格插槽和空状态](./example/markdown.md#排序和固定列) |
| `VipProjectTable` | [按包名和版本筛选](./example/projects.md#表格选项)，支持边框、斑马纹、紧凑行距和空目录提示 |
| `VipMermaid` | [直接传入图表源码](./example/mermaid.md#在-vue-中使用)，或复制 [Mermaid 图表示例](./example/mermaid-examples.md)中的 Markdown 围栏 |
| `VipSelect` | [用下拉框切换布局和配色](./example/open-source.md#选择布局)，`v-model` 绑定选项的字符串键 |
| `VipGithubPins` | [自定义仓库、排列方式和配色](./example/open-source.md) |

`homePage` 传对象时，`showTeam` 和 `showOpenSource` 默认都是 `true`。只展示自己的项目时，将这两项显式设为 `false`。不传 `homePage` 就不会追加首页区块。

## TypeDoc

已有 TypeDoc 工程可以复用中文文案和默认的导航设置。`defineVipTypedocConfig` 只负责生成配置对象，不会扫描文件或写入页面。

```ts
import { defineVipTypedocConfig, getVipTypedocDefaultConfig } from '@142vip/vitepress'

const defaults = getVipTypedocDefaultConfig()

export default defineVipTypedocConfig({
  entryPoints: ['src/index.ts'],
  out: 'docs/api',
  navigation: {
    ...defaults.navigation,
    includeGroups: true,
  },
})
```

配置按顶层字段覆盖。上例先展开 `defaults.navigation`，这样开启分组时不会丢掉原来的文件夹设置。要输出 Markdown，还需要在 TypeDoc 工程中启用相应的输出插件。

## 142VIP 专区

[品牌配置](./example/brand.md)介绍 `getVipThemeConfig`、社交链接和品牌资源。[页脚预览](./vip/footer.md)展示 `enableVipFooter` 的结果。[团队与开源项目](./vip/community.md)提供 `VipTeam`、`VipContactAuthor`、`VipOpenSource` 的示例。
