---
title: 构建与部署
description: 说明 core-x 主站、TypeDoc 和三个示例在 GitHub Pages 上的目录、构建顺序与预览方法。
sidebar: false
---

# 构建与部署

`GitHub Pages` 将 `dist/` 发布到 `/core-x/`。例如，访问 `/core-x/vuepress-demo/` 读取的是 `dist/vuepress-demo/index.html`，不用再创建 `dist/core-x/`。

## 构建顺序

`pnpm build:pages` 从当前源码生成站内 API 参考和 Wiki。主站构建会清空 `dist/`，因此独立 API 和三个示例站都在主站之后构建。最后检查页面链接、锚点和静态资源。

```mermaid
flowchart TD
  Source[生成 API 参考和 Wiki] --> Main[主站写入 dist]
  Main --> API[生成独立 API 站点]
  API --> Apps[逐个构建并复制三个示例]
  Apps --> Check[检查入口和静态资源]
  Check --> Pages[工作流部署 GitHub Pages]
  Pages --> Wiki[同步 GitHub Wiki]
```

| 访问路径 | 内容来源 |
| --- | --- |
| `/core-x/` | `docs/README.md` 和工作区项目清单 |
| `/core-x/docs/apis/` | `pnpm typedoc:md` 生成的 Markdown |
| `/core-x/apis/` | `pnpm typedoc:api` 生成的独立 HTML |
| `/core-x/vuepress-demo/` | `apps/vuepress-demo/docs/.vuepress/dist/` |
| `/core-x/vitepress-demo/` | `apps/vitepress-demo/dist/` |
| `/core-x/data-source-demo/` | `apps/data-source-demo/dist/pages/` |

## 修改首页

- **正文**：编辑 `docs/README.md`。根目录的 `README.md` 只用于仓库介绍。
- **站点标识**：主站和独立 API 页共用 `public/core-x.svg`。
- **图标**：在首页的 `features.icon` 中填写 `Lucide` 图标名。导航和项目表的图标由 `.vitepress/icons.ts` 解析。
- **说明**：卡片读取 `features.details`，项目表读取各包 `package.json` 的 `description`。两处都支持行内代码、强调和链接。整张卡片已有链接时，说明只显示链接文字。

## 本地预览

只改主站内容时，运行 `pnpm dev`，打开 `http://localhost:8080/`。此时「示例项目」和独立的 `TypeDoc` 入口指向线上站点。

要在本机检查三个示例站的子路径，先构建，再预览：

```bash
pnpm build:pages
pnpm preview:pages
```

打开 `http://localhost:8082/core-x/`，从「示例项目」进入子站。刷新一篇内页，检查导航、图片和搜索。数据源控制台只展示样例；要执行查询，请[在本机启动服务](/apps/data-source-demo/)。

## 更新 API 参考

### 日常开发

1. 更新接口声明旁的注释和包内 `README.md` 的用法。
2. 运行 `pnpm typedoc:md`，再用 `pnpm dev` 启动主站。
3. 从[模块索引](/docs/apis/)进入对应页面，核对参数、返回值和源码链接。新增或删除导出后，重启开发服务器以刷新侧栏。

### 整体发版

在 `pnpm release` 的模块列表中选择 `main`。**这里的 `main` 指根项目，不是分支名。** 根目录的 `version` 脚本依次执行：

1. 从各包的 `src/index.ts` 生成 Markdown、侧栏和 GitHub Wiki。
2. 构建主站和独立的 `TypeDoc` 站点，检查空链接、缺失页面和无效锚点。
3. 检查通过后，将 `docs/apis/` 和 `docs/wiki/` 加入发版提交。独立 HTML 只保存在 `dist/apis/`。

只想检查文档时运行 `pnpm typedoc`，不会升版本或暂存文件。单包发版和 `pnpm release --dry-run` 不会运行根项目的 `version` 脚本。

## 何时发布

向主仓库的 `next` 或 `fix/cd` 分支推送时，工作流先将 `dist/` 部署到 GitHub Pages。部署成功后，再把同一次构建生成的 `docs/wiki/` 同步到 GitHub Wiki。构建或 Pages 部署失败时，Wiki 保持原样。

本地构建和手动发布 `npm` 包都不会更新线上文档。
