# @142vip/vitepress

[![NPM version](https://img.shields.io/npm/v/@142vip/vitepress?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/vitepress)

在 VitePress 默认主题上扩展中文导航、正文样式、图表和项目目录。普通文档站可以使用自己的名称和页脚，142VIP 项目可以复用品牌组件。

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
    socialLinks: { github: 'https://github.com/142vip' },
    backTop: true,
    ...enableVipFooter({ pkgName: 'docs', pkgVersion: '1.0.0' }),
  }),
}, { mermaid: { theme: 'neutral' } })
```

原生 `footer` 和 VIP 页脚只显示一种。有侧栏时不显示品牌页脚。旧的 `showBackTop` 跟随页脚，新站可用 `themeConfig.backTop` 单独控制，单页 frontmatter 的 `backTop` 优先。

## 主题和组件

| 入口 | 用法 |
| --- | --- |
| `@142vip/vitepress` | 站点配置、导航、侧栏、中文搜索、TypeDoc 默认值 |
| `@142vip/vitepress/theme` | 默认导入 `defineVipExtendsTheme`，第二参数可传 `layoutSlots` 和 `homePage` |
| `@142vip/vitepress/components` | 按需引入 `VipProjectTable`、`VipTeam`、`VipContactAuthor` 等 Vue 组件 |
| `@142vip/vitepress/workspace` | 用 `resolveWorkspacePackageMaps` 按目录名索引包和应用清单 |

主题颜色沿用 `--vp-c-brand-1`、`--vp-c-brand-2`、`--vp-c-brand-3` 和 `--vp-c-brand-soft`。在主题入口最后导入自有 CSS，分别覆盖 `:root` 和 `html.dark`。内置注册先执行，再调用站点的 `enhanceApp`。替换 `Layout` 会接管整个布局。

## 表格

Markdown 表格默认铺满正文，支持 `:---`、`:---:` 和 `---:` 三种列对齐。表格过宽时可横向滑动，或按 Tab 聚焦后用方向键滚动。自定义 HTML 表格和第三方组件不经过这个渲染规则。

项目清单用 `VipProjectTable`。下面的示例既可放在 Vue 文件中，也可把组件标签直接写在 Markdown 正文里。

```vue
<script setup lang="ts">
import type { VipProject } from '@142vip/vitepress'
import { VipProjectTable } from '@142vip/vitepress/components'

const repo = 'https://github.com/142vip/core-x'
const projects: VipProject[] = [{
  name: '@142vip/vitepress',
  description: '中文文档主题与项目目录',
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
- `compact` 减小行距。不传这两个开关时保持普通行距，不显示搜索框。
- `private: true` 让版本号只显示文本。公开包可用 `npm` 指定版本链接。源代码、日志和文档始终可见，别把未公开项目放进数据里。
- 在 `defineVipExtendsTheme` 第二参数中传 `homePage: { tables: [{ title, data, searchable: true }], showTeam: false, showOpenSource: false }`，即可在首页复用相同的表格。

多包仓库可通过 VitePress 的 `.data.ts` 读取清单，再用 `resolveWorkspacePackageMaps` 按目录名索引。只把需要公开的字段传给组件，参考 [demo 的数据加载器](https://github.com/142vip/core-x/blob/next/apps/vitepress-demo/.vitepress/theme/data/projects.data.ts)。

## 开源信息

`VipGithubPins` 接收仓库列表 `items`，支持 `auto`、`grid` 和 `scroll` 三种布局。默认跟随页面配色；图片加载失败时保留仓库链接。需要展示 142VIP 赞赏和贡献者时，再用 `VipOpenSource`。它的 `repoNames` 只控制趋势图，`:show-pins="false"` 可隐藏内置卡片。

## Mermaid

第二参数的 `mermaid` 默认关闭。开启后，Markdown 支持 `mermaid`、`mmd` 围栏。浅色下优先使用围栏指定的主题，深色下使用 `dark`。大图可全屏查看、平移和缩放，复制按钮输出 Markdown 源码。

````markdown
```mermaid theme=forest
flowchart LR
  A[写文章] --> B[构建] --> C[部署]
```
````

完整示例在 [vitepress-demo](https://github.com/142vip/core-x/tree/next/apps/vitepress-demo)，包括导航、插槽、正文排版、工作区清单和子路径部署。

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
