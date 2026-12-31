---
title: 搜索与发布
icon: lucide:search
---

# 搜索与发布

点击导航栏的放大镜，输入「表格与对齐」。用方向键选中结果，按回车跳转，或按 `Esc` 返回；如果仍在候选列表里，再按一次。搜索索引和站点一起构建，不需要申请第三方服务。

输入 `Vue` 时，搜索框下方会列出补全建议。按 Tab 补全当前建议。下方的结果按文章分组，命中词使用主题色。只想保留结果列表，可以设置 `plugins.slimsearch.suggestion: false`。

## 搜索正文

`@142vip/vuepress` 默认启用本地搜索。要让读者搜到段落内的词，给 `plugins.slimsearch` 加上 `indexContent`。本站已开启，试搜「小数点位置」，结果应指向[表格与对齐](./markdown/tables.md)。

```ts
getVipHopeTheme({
  plugins: {
    slimsearch: {
      indexContent: true,
      locales: { '/': { placeholder: '搜索标题和正文' } },
    },
  },
})
```

`enhance.search: false` 只关闭搜索样式，不会停止生成索引。要移除搜索功能，设置 `plugins: { slimsearch: false }`。

## 发布到子目录

假设访问地址是 `https://example.org/notes/`，`base` 写路径，`hostname` 写域名和协议。两处不要重复写 `/notes/`。

```ts
import { defineVipVuepressConfig, getVipHopeTheme } from '@142vip/vuepress'

export default defineVipVuepressConfig({
  title: '站点笔记',
  base: '/notes/',
  theme: getVipHopeTheme({
    hostname: 'https://example.org',
    logo: '/mark.svg',
  }, { brand: false }),
})
```

把 `mark.svg` 放在 `docs/.vuepress/public/`。运行 `pnpm exec vuepress build docs`，将 `docs/.vuepress/dist/` 里的文件部署到 `/notes/` 下。直接打开一篇内页并刷新，检查图标、搜索和站内跳转。

## 私有仓库

`closedSource: true` 在生产构建时移除主题的仓库链接、编辑入口、贡献者和更新日志。开发时也不需要编辑入口，就同时设置 `editLink: false`。

```ts
getVipHopeTheme({ editLink: false }, { brand: false, closedSource: true })
```

这不会限制谁能访问站点。导航、页脚、正文和快捷链接里手写的地址也不会自动删除，发布前要单独检查。
