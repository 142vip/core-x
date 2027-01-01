# @142vip/vitepress

[![NPM version](https://img.shields.io/npm/v/@142vip/vitepress?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/vitepress)

在 VitePress 默认主题上扩展中文导航、正文样式、图表和项目目录。普通文档站可以使用自己的名称和页脚，142VIP 项目可以复用品牌组件。

[在线手册与交互示例](https://142vip.github.io/core-x/vitepress-demo/) · [在工作区运行](https://github.com/142vip/core-x/tree/next/apps/vitepress-demo)

## 快速开始

在项目根目录创建 `package.json`，将 `type` 设为 `module`。选择一种包管理器安装依赖。已有项目先核对 Vue、VitePress 和本包的 peer 依赖。

```sh
pnpm add -D @142vip/vitepress vitepress@1.6.4 vue@3 sass
# 或
npm install -D @142vip/vitepress vitepress@1.6.4 vue@3 sass
```

### 普通文档站

在 `.vitepress/config.ts` 中配置站点。`brand: false` 不添加品牌 favicon、Logo、社交链接或 VIP 页脚；显式传入的配置仍然保留。

```ts
import { defineVipVitepressConfig, zhLocalSearch } from '@142vip/vitepress'

export default defineVipVitepressConfig({
  title: '开发笔记',
  srcDir: 'docs',
  themeConfig: {
    search: zhLocalSearch,
    backTop: true,
    footer: { message: '开发笔记' },
    sidebar: [{ text: '首页', link: '/' }],
  },
}, { brand: false, mermaid: true })
```

在 `.vitepress/theme/index.ts` 中加载主题。两类站点都使用这个入口。

```ts
import defineVipExtendsTheme from '@142vip/vitepress/theme'

export default defineVipExtendsTheme()
```

新建 `docs/index.md`，写入一级标题和正文。运行 `pnpm exec vitepress dev`；发布前执行 `pnpm exec vitepress build` 和 `pnpm exec vitepress preview`。npm 用户将 `pnpm exec` 换成 `npx`。默认输出在 `dist/`，资源在 `dist/static/`。

### 142VIP 站点

用下方配置替换上例的站点配置。默认品牌图标可由 `head` 中的 `rel="icon"` 覆盖。`socialLinks` 传对象补充同名平台，传数组则完整替换。

```ts
import { defineVipVitepressConfig, enableVipFooter, getVipThemeConfig, zhLocalSearch } from '@142vip/vitepress'

export default defineVipVitepressConfig({
  title: '项目文档',
  srcDir: 'docs',
  themeConfig: getVipThemeConfig({
    search: zhLocalSearch,
    socialLinks: [],
    floatingAppearance: true,
    backTop: true,
    ...enableVipFooter({ showBadge: true, pkgName: 'docs', pkgVersion: '1.0.0' }),
  }),
}, { mermaid: { theme: 'neutral' } })
```

品牌页脚跟随页面切换深浅色，默认署名为「微信公众号：储凡」。`enableVipFooter` 支持以下配置：

| 配置项 | 用途 |
| --- | --- |
| `labels.copyright` | 自定义版权行。例如 `'© {year} 示例站'`，`{year}` 会替换为当前年份。 |
| `showBadge` | 传 `true` 显示官网、GitHub 和 npm 链接；传数组自定义徽章；不传则隐藏。 |
| `pkgName`、`pkgVersion` | 同时传入时显示包名和版本号。只传 `pkgVersion` 时显示 `Release Version 1.0.0`（以实际版本为准）。 |

宽度小于 960px 时，`defineVipExtendsTheme()` 在底栏左侧显示「菜单」和「目录」图标，无需额外配置。菜单打开侧栏，目录列出本文标题。两者沿用 `themeConfig.sidebar` 和 `themeConfig.outline`，没有对应内容时不显示入口。顶部导航仍可操作。

文章底部的「上一篇」和「下一篇」等宽并排，长标题自动换行。只有一个链接时占满整行。可用单页的 `prev: false` 或 `next: false` 隐藏对应链接。

`themeConfig.floatingAppearance: true` 将明暗按钮移到右下角，桌面端位于回顶按钮上方，手机端与回顶按钮并排。从深色切到浅色时，浅色从点击位置展开；用键盘操作时，从按钮中心展开。系统开启「减少动态效果」或浏览器不支持视图过渡时直接切换。默认保留导航栏入口。固定外观或强制跟随系统时，不显示切换按钮。`socialLinks: []` 可隐藏导航栏社交链接。

原生 `footer` 和 VIP 页脚只显示一种。有侧栏时不显示品牌页脚。旧的 `showBackTop` 跟随页脚，新站可用 `themeConfig.backTop` 单独控制，单页 frontmatter 的 `backTop` 优先。

品牌页脚使用内置二维码时，码点随明暗模式切换，中心图标保持原色。传入 `vipFooter.contactQrItems` 后，主题不会反转自定义图片。正文中可单独使用 `VipContactAuthor`，传入 `:show-media="false"` 只显示联系说明。

## 主题和组件

| 入口 | 用法 |
| --- | --- |
| `@142vip/vitepress` | 站点配置、导航、侧栏、中文搜索、TypeDoc 默认值 |
| `@142vip/vitepress/theme` | 默认导入 `defineVipExtendsTheme`，第二参数可传 `layoutSlots` 和 `homePage` |
| `@142vip/vitepress/components` | 按需引入 `VipProjectTable`、`VipTeam`、`VipContactAuthor` 等 Vue 组件 |
| `@142vip/vitepress/workspace` | 用 `resolveWorkspacePackageMaps` 按目录名索引包和应用清单 |

启用 `themeConfig.search: zhLocalSearch` 后，结果按「文章标题 › 小节」显示。用方向键切换，按回车打开文章。点输入框右侧的列表图标可查看命中段落。该样式只作用于本地搜索，不改 Algolia 弹窗。

## 配色与代码

在 `.vitepress/config.ts` 的 `themeConfig` 中设置 `themeColor: true`，可在导航栏切换蓝色、青绿、琥珀和玫红。色盘默认关闭，不依赖品牌配置。启用后，主题会在浏览器允许时保存选择，明暗模式单独切换。

在 `defineVipVitepressConfig` 的第一个参数中设置 `lastUpdated: true`，中文页脚右侧会显示文章的 Git 提交时间，例如 `最近更新: 2026/12/29 13:50`。文案和格式分别由 `themeConfig.lastUpdated.text` 和 `themeConfig.lastUpdated.formatOptions` 控制。

鼠标悬停或键盘聚焦站点名称时，左侧 Logo 逆时针旋转 8°。系统开启“减少动态效果”时保持静止。

使用 `defineVipExtendsTheme()` 后，用 `items` 组织「栏目 → 分类 → 页面」。桌面端点击栏目，再点分类展开子菜单；手机上逐级展开栏目和分类，选中页面后自动关闭菜单。键盘聚焦栏目后，按向下键进入第一项，向右键进入子菜单，向左键或 `Esc` 返回上一级。导航和代码组用主题色标出当前项。表格默认只显示横向分隔线。要给表头加底色，设置 `--vip-table-head`；要修改行悬停色，设置 `--vip-table-hover`。宽表格和长代码在正文内独立滚动。

代码块默认显示行号，使用 `one-light` 和 `one-dark-pro`。普通代码块右上角默认显示语言名。鼠标移入代码块或用 Tab 聚焦时，同一位置显示复制按钮；触屏上直接显示按钮。复制成功后显示对勾。可通过 `markdown.lineNumbers: false` 隐藏行号，通过 `markdown.theme` 修改高亮主题。

主题颜色沿用 `--vp-c-brand-1`、`--vp-c-brand-2`、`--vp-c-brand-3` 和 `--vp-c-brand-soft`。在主题入口最后导入自有 CSS，分别覆盖 `:root` 和 `html.dark`。内置注册先执行，再调用站点的 `enhanceApp`。替换 `Layout` 会接管整个布局。

## 表格

Markdown 表格默认铺满正文，支持 `:---`、`:---:` 和 `---:` 三种列对齐。表格过宽时可横向滑动，或按 Tab 聚焦后用方向键滚动。自定义 HTML 表格和第三方组件不经过这个渲染规则。

在 `defineVipVitepressConfig` 的第二个参数里设置全站表格样式。默认只画横向分隔线，鼠标经过时高亮当前行。

```ts
import { defineVipVitepressConfig } from '@142vip/vitepress'

export default defineVipVitepressConfig({}, {
  table: { border: true, stripe: true, header: true, size: 'default' },
})
```

`border` 显示外框和列线，`stripe` 隔行着色，`header` 给表头加底色，`compact` 缩小单元格内边距。这四项默认关闭。设 `hover: false` 可关闭行高亮。

- `size` 选 `small`、`default`（默认）或 `large`。原来的 `compact: true` 等同于 `size: 'small'`；同一处写了两项时以 `size` 为准。
- `align` 选 `left`、`center` 或 `right`，不覆盖 Markdown 用冒号指定的列对齐。
- `stickyHeader` 让长表在内部滚动，表头留在顶部。默认最大高度是 24rem 和视口高度的 60% 中较小的值，可用 `--vip-table-max-height` 调整。
- `fixedFirst` 在横向滚动时保留首列。`nowrap` 不让数据单元格换行；固定首列仍可换行，组件里的首列最小宽度会限制在表格可视宽度的 40% 以内。打印时取消固定和高度限制。

单表设置使用短横线，例如 `<!-- vip-table size=small align=center sticky-header fixed-first nowrap -->`。关闭某项用 `no-` 前缀，例如 `no-fixed-first`。单表设置优先于全站设置。

只改一张表时，在表格前单独写一行注释。下例关掉边框和斑马纹，保留全站表头设置，其他表格不受影响。

```md
<!-- vip-table no-border no-stripe compact -->
| 目录 | 篇数 |
| :--- | ---: |
| 指南 | 12 |
| 随笔 | 3 |
```

### 交互表格

在 Vue 文件或 Markdown 的 `<script setup>` 中写 `import { VipTable } from '@142vip/vitepress/components'`。 只有需要排序、列宽或自定义单元格时才需要这个组件。静态内容直接写 Markdown 即可。

```vue
<script setup lang="ts">
import { VipTable } from '@142vip/vitepress/components'

const columns = [
  { key: 'name', label: '栏目', minWidth: 100 },
  { key: 'count', label: '文章数', align: 'right', sortable: true },
] as const
const rows = [{ name: '指南', count: 12 }, { name: '示例', count: 3 }]
</script>

<template>
  <VipTable
    label="栏目统计" row-key="name"
    :columns="columns" :data="rows"
    header stripe size="small" sticky-header fixed-first
    empty-text="还没有文章"
  >
    <template #cell-count="{ value }">
      <strong>{{ value }}</strong>
    </template>
  </VipTable>
</template>
```

- 在列定义中加 `markdown: true`，即可在字符串单元格中使用行内代码、强调和链接。其他列默认显示原文。指定 `#cell-列名` 插槽时，以插槽内容为准。
- `label` 是无障碍名称；`rowKey` 指向行内唯一、稳定的字段。`columns` 和 `data` 的类型分别是 `VipTableColumn[]` 和 `VipTableRow[]`。
- `minWidth` 的单位是像素。点击可排序的列标题，依次升序、降序、还原。数值按大小比较，`null` 和 `undefined` 排在最后，原数组保持不变。
- `#cell-字段名` 插槽接收 `row` 和 `value`；空表可用 `#empty` 代替默认文案。
- 与 Markdown 共用上面的外观选项，但不会自动继承全站配置。可用 `v-bind` 传入同一个选项对象。参见 [vitepress-demo 的表格示例](https://github.com/142vip/core-x/blob/next/apps/vitepress-demo/docs/example/markdown.md)。

### 项目目录

首页卡片的 `title` 和 `details` 可以在 `transformPageData` 中用 `renderVipInlineMarkdown(text)` 转成行内 HTML。卡片已有 `link` 时，传入 `renderVipInlineMarkdown(text, false)` 只保留链接文字，避免嵌套链接。

项目清单用 `VipProjectTable`。说明列 `description` 默认解析行内 Markdown，不渲染图片或原始 HTML。每行可传 `icon`（单色 SVG 的 URL），图标随主题色变化；不传时仍可用 `id` 显示文字前缀。下面的示例既可放在 Vue 文件中，也可把组件标签直接写在 Markdown 正文里。

```vue
<script setup lang="ts">
import type { VipProject } from '@142vip/vitepress'
import { VipProjectTable } from '@142vip/vitepress/components'

const repo = 'https://github.com/142vip/core-x'
const projects: VipProject[] = [{
  name: '@142vip/vitepress',
  description: '为 `VitePress` 添加**项目目录**',
  version: '0.0.1-alpha.35',
  sourceCode: `${repo}/tree/next/packages/vitepress`,
  readme: `${repo}/blob/next/packages/vitepress/README.md`,
  changelog: `${repo}/blob/next/packages/vitepress/CHANGELOG.md`,
}]
</script>

<template>
  <VipProjectTable title="文档工具" :data="projects" searchable />
</template>
```

- `searchable` 打开本表筛选，匹配名称、说明和版本。按 Esc 恢复完整列表。用 `emptyText` 改空目录提示。
- `border`、`stripe`、`header`、`size`、`compact` 和 `hover` 与 Markdown 表格同义，直接传给组件，不读取站点 `table` 配置。窄屏会把说明移到名称下方，只保留外框和行线。
- `private: true` 让版本号只显示文本。公开包可用 `npm` 指定版本链接。源代码、日志和文档始终可见，别把未公开项目放进数据里。
- 在 `defineVipExtendsTheme` 第二参数中传 `homePage: { tables: [{ title, data, searchable: true }], showTeam: false, showOpenSource: false }`，即可在首页复用相同的表格。

多包仓库可通过 VitePress 的 `.data.ts` 读取清单，再用 `resolveWorkspacePackageMaps` 按目录名索引。只把需要公开的字段传给组件，参考 [demo 的数据加载器](https://github.com/142vip/core-x/blob/next/apps/vitepress-demo/.vitepress/theme/data/projects.data.ts)。

## 开源信息

`VipGithubPins` 接收仓库列表 `items`，支持 `auto`、`grid` 和 `scroll` 三种布局。图片保留原始比例，配色默认跟随页面。正文宽度不足 540px 时，横向滚动改为单列。统计图加载失败时保留仓库链接。只填写公开仓库。需要展示 142VIP 赞赏和贡献者时，再用 `VipOpenSource`。它的 `repoNames` 只控制趋势图，`:show-pins="false"` 可隐藏内置卡片。

## 下拉选择

`VipSelect` 适合在文档里切换少量选项。`v-model` 保存字符串键，`label` 描述选项用途。方向键移动，回车确认，Esc 取消。

```vue
<script setup>
import { VipGithubPins, VipSelect } from '@142vip/vitepress/components'
import { ref } from 'vue'

const layout = ref('auto')
</script>

<template>
  <VipSelect v-model="layout" label="布局" :options="{ auto: '自适应', grid: '网格', scroll: '横向滚动' }" />
  <VipGithubPins :items="[{ username: 'vuejs', repo: 'core' }]" :layout="layout" />
</template>
```

## Mermaid

第二参数的 `mermaid` 默认关闭。开启后，Markdown 支持 `mermaid`、`mmd` 围栏。默认节点、连线和箭头随站点配色变化。流程图中，分支从菱形顶点或矩形边中点出发。时序图的长消息可以用 `<br/>` 换行。浅色下可用 `theme=forest` 突出绿色节点，或用 `theme=neutral` 绘制灰色节点。单图设置优先于站点配置，深色下使用 `dark`。复制按钮输出带围栏的 Markdown 源码。

````markdown
```mermaid theme=forest
flowchart LR
  A[写文章] --> B[构建] --> C[部署]
```
````

图表默认按正文宽度等比缩放。普通 `mindmap` 从左向右排，根节点和连线跟随站点配色；`xychart-beta` 的柱子按刻度居中，不改变数值轴上的长度。

操作区在图表右上角。点加号放大后可以拖动，点百分比还原。全屏时支持滚轮或双指缩放，按 `Esc` 或点关闭按钮回到原图。正文尺寸未变时，保留之前的缩放比例和位置。键盘聚焦画布后，用 `+`、`-` 缩放，方向键平移，`0` 还原。下载 SVG 会保留完整图表。

[Mermaid 图表示例](https://github.com/142vip/core-x/blob/next/shared/docs-examples/mermaid.md)包含 17 个案例。用 `erDiagram` 标明表之间的主外键关系，用 `gantt` 表示任务依赖，用 `xychart-beta` 对比柱状图和折线图。运行 [vitepress-demo](https://github.com/142vip/core-x/tree/next/apps/vitepress-demo)，从「通用功能 → 正文排版 → Mermaid 图表示例」查看效果和源码。

## 升级

```shell
# 依赖更新
pnpm upgrade @142vip/vitepress
```

## 参考

- [@142vip/vitepress](https://www.npmjs.com/package/@142vip/vitepress)
- [VitePress 文档](https://vitepress.dev/)

## 证书

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
