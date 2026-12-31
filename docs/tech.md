---
title: 构建与部署
description: 说明 core-x 主站、TypeDoc 和三个示例在 GitHub Pages 上的目录、构建顺序与预览方法。
sidebar: false
---

# 构建与部署

GitHub Pages 把 `dist/` 挂在 `/core-x/`。例如，浏览器请求 `/core-x/vuepress-demo/` 时，实际读取的是 `dist/vuepress-demo/index.html`，磁盘上不需要再套一层 `core-x`。

## 构建顺序

运行 `pnpm build:pages`。主站构建会清空输出目录，因此先生成主站，再加入 API 和三个应用。只要某个入口缺失或发现页面中的脚本、样式路径错误，构建就会停止。

```mermaid
flowchart TD
  Main[主站写入 dist] --> API[生成 TypeDoc]
  API --> Apps[逐个构建并复制三个示例]
  Apps --> Check[检查入口和静态资源]
  Check --> Upload[工作流上传 dist]
```

| 访问路径 | 内容来源 |
| --- | --- |
| `/core-x/` | `docs/README.md` 和工作区项目清单 |
| `/core-x/docs/apis/` | `pnpm typedoc:md` 生成的 Markdown |
| `/core-x/apis/` | `pnpm typedoc:api` 生成的独立 HTML |
| `/core-x/vuepress-demo/` | `apps/vuepress-demo/docs/.vuepress/dist/` |
| `/core-x/vitepress-demo/` | `apps/vitepress-demo/dist/` |
| `/core-x/data-source-demo/` | `apps/data-source-demo/dist/pages/` |

仓库根目录的 `README.md` 用于 GitHub，站点首页来自 `docs/README.md`，构建时映射到 `/`。主站和独立 API 页共用 `public/core-x.svg`。首页的 `features.icon` 填 Lucide 图标名，导航和项目表的图标在 `.vitepress/icons.ts` 中解析。构建时只写入用到的 SVG。

## 本地预览

```bash
pnpm preview:pages
```

打开 `http://localhost:8082/core-x/`，从导航栏的「示例项目」依次打开三个站点。刷新一篇内页，检查导航、图片和搜索。数据源控制台只展示样例；要执行查询，请[在本机启动服务](/apps/data-source-demo/)。

只改主站文章时用 `pnpm dev`，无需构建全部示例。单独构建或预览主站时，「示例项目」指向 GitHub Pages 上的示例站。合并构建后，菜单链接指向当前站点的 `/core-x/vuepress-demo/`、`/core-x/vitepress-demo/` 和 `/core-x/data-source-demo/`。

## 何时发布

主仓库向 `next` 或 `fix/cd` 推送时，工作流构建并上传整个 `dist/`。手动选择 npm 包发版不会部署文档。修改公开接口后，先更新 TypeDoc 的 Markdown 与 Wiki，再检查对应模块的 API 链接。
