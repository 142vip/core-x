---
title: 代码与选项卡
icon: ri:code-box-line
date: 2026-12-28
category:
  - 指南
  - Markdown 增强
tag:
  - 代码
  - 选项卡
---

# 代码与选项卡

包内默认开启 `markdown.highlighter`（Shiki）与 `tabs` / `codeTabs`，下面是常见写法。

## 代码选项卡

::: code-tabs#package-manager

@tab pnpm
```bash
pnpm add -D @142vip/vuepress
```

@tab npm
```bash
npm i @142vip/vuepress -D
```

@tab yarn
```bash
yarn add -D @142vip/vuepress
```

:::

## 普通选项卡

::: tabs

@tab 使用说明
`@tab` 后跟标题，后面是任意 Markdown 内容，支持列表、代码与提示容器。

@tab 配置示例
```ts
export default defineVipVuepressConfig({
  title: 'My Docs',
})
```

@tab 验证点
- 切换选项卡时内容即时切换
- 手机宽度下选项卡按钮可横向滚动或不溢出容器

:::

## 代码块能力

```ts
import { defineVipNavbarConfig } from '@142vip/vuepress'

export const navbar = defineVipNavbarConfig([
  { text: '首页', icon: 'ri:home-5-line', link: '/' },
  { text: '指南', icon: 'ri:book-2-line', link: '/guide/' },
])
```

```json
{
  "name": "vuepress-demo",
  "private": true,
  "scripts": {
    "dev": "vuepress dev docs --clean-cache",
    "build": "vuepress build docs"
  }
}
```

```diff
- const theme = hopeTheme({})
+ const theme = getVipHopeTheme({})
```

::: tip 复制按钮
普通代码块右上角默认显示语言名。鼠标移入代码块或用 Tab 聚焦时，同一位置显示复制按钮；触屏上直接显示按钮。点击后图标变为对勾，即可粘贴。代码组只复制当前标签的内容，不会带上行号。手机上默认开启 `plugins.copyCode.showInMobile`。
:::

## 从文件导入代码

本站在 `markdown.importCode` 里用 `handleImportCodePath([['@demo', '.']])` 将 `@demo` 指向启动目录。以下内容来自实际的配置文件，修改后重新构建即可同步。

```md
@[code ts{1-11}](@demo/vuepress.config.ts)
```

@[code ts{1-11}](@demo/vuepress.config.ts)

## 验证步骤

1. 点击代码选项卡，确认当前标签的文字颜色与代码内容同步切换。
2. 点击代码块复制按钮，确认复制成功提示。
3. 手机宽度检查代码块标题栏与复制按钮不被遮挡。
