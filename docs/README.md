---
layout: home
title: '@142vip/core-x 开发文档'
titleTemplate: false
description: 查找 @142vip 的 TypeScript 模块、接入示例和 API，在线试用 VuePress、VitePress 文档主题与数据源控制台。
hero:
  # name: '@142vip/core-x'
  text: TypeScript 工具库
  tagline: 易学易用、功能丰富、适用工程化的通用型工具包
  image:
    src: /core-x.svg
    alt: ''
  actions:
    - theme: brand
      text: 快速开始
      link: /packages/fairy-cli/
    - theme: alt
      text: API 参考
      link: /docs/apis/
features:
  - title: 易学易用
    details: 对照示例项目，从安装到配置一步步上手。
    icon: book-open-check
  - title: 功能丰富
    details: 提供 `HTTP` 客户端、数据库连接器和文档主题。
    icon: blocks
  - title: 适用工程化
    details: 在 `pnpm` 工作区中按包构建和发布。
    icon: workflow
---

## 开发流程

在仓库根目录运行 `npx fa ci` 安装依赖。

以 [`@142vip/vitepress`](/packages/vitepress/) 为例，修改主题后，重新构建模块并启动示例站：

```bash
pnpm --dir packages/vitepress build
pnpm --dir apps/vitepress-demo dev
```

```mermaid
flowchart TD
  Edit[修改模块和文档] --> Build[构建改动的模块]
  Build --> Test[单元测试]
  Build --> Demo[示例验证]
  Test --> PR[向 next 提交 PR]
  Demo --> PR
  PR --> CI[运行 CI 检查]
```

## 发布流程

运行 `pnpm release`，按发布范围选择目标。想先看版本号和更新日志，用 `pnpm release --dry-run`。

| 发布范围 | 选择项 | 提交前缀 |
| --- | --- | --- |
| 单个包 | 包名，例如 `@142vip/utils` | `release(@142vip/utils):` |
| 整个仓库 | `main` | `chore(release):` |

```mermaid
flowchart TD
  Push[推送代码] --> Commit[识别发版提交]
  Commit --> Package[单包发版]
  Commit --> Repo[仓库发版]
  Package --> Npm[发布到 npm]
  Repo --> Release[创建 GitHub Release]
  Push --> Docs[构建文档和示例]
  Docs --> Pages[部署 GitHub Pages]
  Pages --> Wiki[同步 GitHub Wiki]
```

**整体发版**会在提交前[更新 API 参考和 Wiki](/docs/tech.md#更新-api-参考)。推送到 `next` 或 `fix/cd` 时，流水线会[部署文档](/docs/tech.md)，成功后同步 GitHub Wiki。只有最后一条提交符合发版格式时才会发布版本。
