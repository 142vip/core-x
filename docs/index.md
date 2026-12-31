---
title: 开发指南
description: 在 core-x 工作区定位模块和示例，运行单包构建与测试，验证本地改动。
sidebar: false
---

# 开发指南

只想在项目中使用某个包？打开[模块目录](/#project-table)，在对应项目下点「文档」，查看安装和配置。要修改模块源码，再按下面的步骤准备工作区。

查找类型时，在导航栏搜索符号名，例如 `VipDayjs`。站内搜索收录使用文档和 API 标题，不重复收录 Wiki 和历史日志。

## 先选对目录

`packages/` 放对外发布的包，`apps/` 放使用这些包的示例。下图的箭头表示「使用」，不是启动顺序。以文档主题为例，主站和示例站都用工作区里的 `@142vip/vitepress`，不必先发 npm 版本。

```mermaid
flowchart LR
  Main[主站] --> Vite["@142vip/vitepress"]
  ViteDemo[vitepress-demo] --> Vite
  VueDemo[vuepress-demo] --> Vue["@142vip/vuepress"]
  DataDemo[data-source-demo] --> Data["@142vip/data-source"]
```

| 要验证的内容 | 配置与启动说明 |
| --- | --- |
| 文档主题、搜索和图表 | [vitepress-demo](/apps/vitepress-demo/) |
| 专栏导航、博客和外链 | [vuepress-demo](/apps/vuepress-demo/) |
| 数据源接入与查询 | [data-source-demo](/apps/data-source-demo/) |
| Egg 插件的单实例与多实例 | [egg-demo](/apps/egg-demo/) |
| Nest 服务启动与模块注册 | [nest-demo](/apps/nest-demo/) |

## 修改一个包

使用 Node.js 22.22 或更高的 22.x 版本、pnpm 9.6。首次在仓库根目录安装依赖，随后只构建需要调试的包。

```bash
npx fa ci
pnpm --dir packages/vitepress build
pnpm --dir apps/vitepress-demo dev
```

打开 `http://localhost:3080/`。只改示例文章时，保存后即可预览。改了包的构建入口或主题源码，要重新构建这个包，再重启示例站。

## 提交前验证

```bash
pnpm --dir packages/vitepress test
pnpm --dir apps/vitepress-demo test
pnpm build:docs
```

第一条检查模块逻辑，第二条构建示例并检查生成的页面，第三条检查主站。涉及站点路径或静态资源时，继续按[构建与部署](./tech.md)验证完整产物。
