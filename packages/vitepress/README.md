# @142vip/vitepress

[![npm version](https://img.shields.io/npm/v/@142vip/vitepress?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/vitepress)

在 VitePress 文档站中使用中文搜索、文章目录、Mermaid 图表和项目列表。

## 安装

```shell
# npm
npm install -D @142vip/vitepress vitepress@1.6.4 vue@3 sass

# pnpm
pnpm add -D @142vip/vitepress vitepress@1.6.4 vue@3 sass
```

## 快速开始

在项目根目录的 `package.json` 中设置 `"type": "module"`。配置目录 `.vitepress` 和正文目录 `docs` 放在同一层。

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

## 常用配置

### 搜索和图表

- `themeConfig.search: zhLocalSearch` 启用中文本地搜索。
- 在站点配置的第一层设置 `lastUpdated: true`，可显示文章最近一次 Git 提交的时间。
- 上例已开启 `mermaid: true`。把下列内容写入 `docs/index.md`，预览时应看到流程图。

````markdown
```mermaid
flowchart LR
  A[写文章] --> B[构建] --> C[部署]
```
````

### 表格筛选

从 `@142vip/vitepress/components` 导入 `VipTable` 或 `VipProjectTable`，在组件上加 `searchable` 即可显示搜索框。`VipTable` 只搜索已配置的列，项目表搜索名称、说明和版本。按 `Esc` 清空关键词。

### 142VIP 站点

用下方配置替换上例的站点配置。默认品牌图标可由 `head` 中的 `rel="icon"` 覆盖。`socialLinks` 传对象补充同名平台，传数组则完整替换。

```ts
import { defineVipVitepressConfig, enableVipFooter, getVipThemeConfig, navLabel, zhLocalSearch } from '@142vip/vitepress'

export default defineVipVitepressConfig({
  title: '项目文档',
  srcDir: 'docs',
  themeConfig: getVipThemeConfig({
    nav: [{ text: navLabel('house', '首页'), link: '/' }],
    search: zhLocalSearch,
    socialLinks: [],
    floatingAppearance: true,
    floatingContact: true,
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

导航和侧栏标题用 `navLabel('house', '首页')`。首页卡片需要内联图标时用 `iconSvg('package')`，表格图片用 `iconDataUrl('package')`。三个函数都从 `@142vip/vitepress` 导入，在站点配置或数据加载器中调用。

开启 `floatingContact` 后，没有品牌页脚的页面会在右下角显示「联系作者」。如果正文已使用 `VipContactAuthor`，可在该页的 frontmatter 中设置 `floatingContact: false`，避免重复显示。

品牌页脚使用内置二维码时，码点随明暗模式切换，中心图标保持原色。传入 `vipFooter.contactQrItems` 后，主题不会反转自定义图片。给 `VipContactAuthor` 传入 `:show-media="false"` 可只显示联系说明。

## 参考

- [使用手册](https://142vip.github.io/core-x/vitepress-demo/)
- [导航与侧栏](https://142vip.github.io/core-x/vitepress-demo/guide/navigation.html)
- [主题配置](https://142vip.github.io/core-x/vitepress-demo/guide/theme.html)
- [项目目录](https://142vip.github.io/core-x/vitepress-demo/example/projects.html)
- [Mermaid 图表](https://142vip.github.io/core-x/vitepress-demo/example/mermaid-examples.html)
- [页脚配置](https://142vip.github.io/core-x/vitepress-demo/vip/footer.html)

## 许可证

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
