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
    details: 提供请求封装、数据源接入和文档主题。
    icon: blocks
  - title: 适用工程化
    details: 在 Monorepo 中复用配置，按包构建和发布。
    icon: workflow
---

## 开发流程

首次开发时，在仓库根目录运行 `npx fa ci`。修改模块后，重新构建该包，再运行对应的[示例项目](#project-table)验证，无需先发布到 npm。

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

推送到 `next` 或 `fix/cd` 时都会[部署文档](/docs/tech.md)。只有最后一条提交符合发版格式，才会自动发布版本。

```mermaid
flowchart TD
  Push[推送代码] --> Commit[识别发版提交]
  Commit --> Package[单包发版]
  Commit --> Repo[仓库发版]
  Package --> Npm[发布到 npm]
  Repo --> Release["创建 Release<br/>更新 Wiki"]
```

单包发版的提交以 `release(@142vip/xxx):` 开头，仓库发版以 `chore(release):` 开头。手动选择包发布到 npm 不会重新部署文档。
