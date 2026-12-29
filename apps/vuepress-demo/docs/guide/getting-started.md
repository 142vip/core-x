---
title: 安装与启动
icon: ri:rocket-line
date: 2026-12-28
category:
  - 指南
tag:
  - 安装
  - 启动
---

# 安装与启动

本节演示如何在 VuePress 项目中使用 `@142vip/vuepress`，以及如何运行本演示站。

## 安装依赖

::: code-tabs#install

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

## 站点配置

在独立项目的根目录新建 `vuepress.config.ts`，并在 `docs/README.md` 写入首页内容。运行 `pnpm exec vuepress dev docs` 开始预览。

```ts
import { defineVipVuepressConfig, getVipHopeTheme } from '@142vip/vuepress'

export default defineVipVuepressConfig({
  title: 'My Docs',
  description: '基于 @142vip/vuepress 的文档站',
  theme: getVipHopeTheme({
    navbar: [
      { text: '首页', link: '/' },
    ],
  }, {
    // Dock 默认开启；如需关闭可传 false
    dock: true,
  }),
})
```

::: note 默认注入项
`defineVipVuepressConfig` 会补全 `lang`、`locales`、默认主题、Vite bundler 与 `shouldPrefetch: false`；`getVipHopeTheme` 默认开启 `enhance` 增强与 Dock。
:::

## 在 core-x 中验证

在仓库根目录运行 `./scripts/ci` 统一安装依赖。demo 通过 `workspace:*` 引用本地包，不需要单独升级依赖。修改主题源码后重新构建包，再启动或构建站点。

```bash:no-line-numbers
pnpm --dir packages/vuepress build
pnpm --dir apps/vuepress-demo dev
```

默认端口为 5200。生产构建使用 `pnpm --dir apps/vuepress-demo build`，静态文件输出到 `apps/vuepress-demo/docs/.vuepress/dist`。

## 验证入口

- [三级分组](./theme/hierarchy.md)：展开侧栏，确认当前页对应唯一的高亮链接。
- [长文章](../example/long-article.md)：打开目录跳转到后续章节，再回到顶部。
- [内容增强](./theme/content.md)：对照有无 Git 记录的页面，检查日志和贡献者。
