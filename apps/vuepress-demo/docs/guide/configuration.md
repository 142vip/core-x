---
title: 主题配置
icon: ri:settings-3-line
date: 2026-12-28
category:
  - 指南
tag:
  - 配置
  - 主题
---

# 主题配置

`getVipHopeTheme(userConfig?, behavior?)` 的第一个参数配置站点主题，第二个参数控制下表中的扩展功能。

## 普通站点和品牌站点

```ts
import { getVipHopeTheme } from '@142vip/vuepress'

export const theme = getVipHopeTheme({
  hostname: 'https://example.org',
  author: '编辑部',
  logo: '/mark.svg',
  favicon: '/mark.svg',
}, { brand: false })
```

上例的 `mark.svg` 放在 `docs/.vuepress/public/`。省略 `brand` 时沿用 142VIP 预设；传 `false` 时只使用自己填写的站点信息。要保留专栏或联系作者，可以单独打开 `dock.columns` 或 `dock.contact`。

## 扩展行为

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `brand` | `boolean` | 是否使用 142VIP 预设，默认开启 |
| `business` | `VipBusinessOptions` | [外链确认](../vip/outbound.md)、[广告与赞助商](../example/placements.md)，默认不启用 |
| `alias` | `Record<string, string>` | 自定义组件别名，优先级高于包内覆盖 |
| `clientFixes` | `boolean \| object` | 内置客户端修复（深色切换、搜索描边），默认开启 |
| `enhance` | `boolean \| object` | 主题视觉增强开关，默认全部开启 |
| `table` | `VipTableOptions` | [表格边框、行距、对齐和固定列](./markdown/tables.md)，支持单表覆盖。需要排序或自定义单元格时用 `VipTable` |
| `dock` | `boolean \| object` | [快捷操作](./theme/dock.md)，默认开启 |
| `closedSource` | `boolean` | 生产构建时隐藏仓库和编辑入口，默认关闭 |
| `mergeMode` | `'deep' \| 'shallow'` | 主题配置合并策略，默认深度合并 |

## 主题色

编辑文档目录下的 `.vuepress/styles/config.scss`。单色站点只写一个色值，不显示调色盘，读者仍可切换明暗模式。

```scss
$theme-color: #b55b0a;
```

要让读者自己选色，把上面一行换成颜色列表。第一项是默认色，后面的颜色出现在导航栏的外观菜单中。手机上先打开导航菜单。

```scss
$theme-color:
  (light: #1b62d9, dark: #86baff),
  (light: #087969, dark: #55d3bc),
  (light: #b05214, dark: #ffb77a);
```

同一站点只保留一种写法，不要在 `palette.scss` 中重复定义。若切换后链接颜色没有变化，检查站点样式是否把 `--vp-c-accent` 写成了固定值。

## 不提供在线编辑

`editLink: false` 同时作用于开发和生产环境。需要在生产环境隐藏仓库链接、贡献者和更新日志时，再加上第二个参数中的 `closedSource`。

```ts
getVipHopeTheme({ editLink: false }, { closedSource: true })
```

## 首页入口

标题下的按钮写在 `actions` 中，顺序与配置一致。带图标的按钮会按图标和文字的总宽度排布。缩窄窗口时，放不下的按钮会移到下一行，不需要手动插入换行符。

[首页](../README.md)的四个入口来自 `highlights[].features`。每个入口设置 `title`、`details` 和 `link`，图标可选。四项或八项时，窄屏单列、平板两列、宽屏四列，不用为不同设备写多份内容。

把下面这段写在 `docs/README.md` 开头。删除 `heroImage` 时标题居中；保留图片时桌面左文右图，窄屏先显示图片。正文接在第二个 `---` 分隔符之后。

```yaml
---
home: true
heroText: 站点笔记
heroImage: /mark.svg
tagline: 项目的使用说明与发布记录
actions:
  - text: 开始阅读
    type: primary
    link: /guide/
highlights:
  - features:
      - title: 安装
        icon: lucide:rocket
        details: 安装依赖，预览第一篇文章。
        link: /guide/getting-started.md
---
```

## 主题 Markdown 增强

主题默认启用 `tasklist`、`tabs`、`codeTabs`、`math`（KaTeX）、`mermaid`、`include`、`sub`、`sup`、`vPre`。演示站还启用了 `gfm` 与 `footnote`：

```ts
getVipHopeTheme({
  markdown: {
    gfm: true,
    footnote: true,
  },
})
```

::: warning 作用域区分
VuePress 核心的 `markdown` 选项（`importCode`、`headers`、`assets`）写在 `defineVipVuepressConfig`；主题增强项（`math`、`mermaid`、`tabs`、`highlighter`）写在 `getVipHopeTheme` 的 `markdown` 中。
:::

## 增强开关

```ts
getVipHopeTheme({}, {
  enhance: {
    navbar: true,
    sidebar: true,
    toc: true,
    content: true,
    home: true,
    search: true,
    scrollbar: true,
    tooltip: true,
  },
  // 完全关闭所有增强时：enhance: false
})
```

关闭 `content` 后不再增强表格、文章日期、博客列表、更新日志、贡献者和翻页链接。`enhance: false` 会一起关闭视觉增强和默认快捷工具栏，但不会禁用 Markdown 插件。
