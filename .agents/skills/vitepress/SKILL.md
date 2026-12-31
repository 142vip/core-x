---
name: agent-vitepress
description: "用 @142vip/vitepress 搭建或维护 VitePress 博客、文档站与包目录。适用于首页、文章导航、本地搜索、Mermaid、页脚、子路径部署和 SSR 构建排错。VuePress 2 项目改用 vuepress。"
---

# 用 @142vip/vitepress 做博客

先看站点的启动脚本、`.vitepress/config.*` 和 `.vitepress/theme/index.*`。有 `defineVipVitepressConfig` 就在原配置上改；若命令是 `vitepress dev docs`，站点根在 `docs`，不要再建一套根配置。别把 VuePress 的 `getVipHopeTheme`、`permalink` 或 `business` 配置搬进来。

## 新站：从一篇文章开始

使用本技能目录的 [起步项目](assets/starter/)。它包含首页、文章索引、侧栏、本地搜索、时序图和页脚。只在目标目录不存在时创建；已有站点只取需要的文件。以下命令从已同步技能的项目根执行，其他宿主把源路径换成本技能下的 `assets/starter`：

```sh
mkdir notes-blog && cp -R .agents/skills/vitepress/assets/starter/. notes-blog/ && mv notes-blog/package.json.tpl notes-blog/package.json
```

在新应用内按项目包管理器安装依赖，执行 `pnpm dev`、`pnpm build`、`pnpm preview`。在 core-x 内新增应用则用独立的 `apps/<name>` 目录和工作区依赖，统一从根目录运行 `./scripts/ci`。不要在技能目录里安装或构建。模板基于 VitePress 1.6 和 Vue 3，发布版本以目标项目可用的包和 peer 约束为准。

- [站点配置](assets/starter/.vitepress/config.ts) 在 Node 侧。模板从应用根运行，`srcDir: 'docs'` 使 `docs/index.md` 对应 `/`，`docs/posts/index.md` 对应 `/posts/`。包默认的 `srcDir` 是 `./`，不要把两种目录结构混用。
- [主题入口](assets/starter/.vitepress/theme/index.ts) 默认导入 `@142vip/vitepress/theme` 的 `defineVipExtendsTheme`。仅写站点配置无法注册 `VipMermaid` 或挂载全局页脚。
- 新文章按 [示例](assets/starter/docs/posts/http-cache.md) 放到 `docs/posts/<slug>.md`。同时更新 [文章索引](assets/starter/docs/posts/index.md) 和配置中的 `articles`。首页入口在 [首页](assets/starter/docs/index.md) 的 `hero.actions`。有现成文章加载器则沿用，不另维护手写列表。
- 发布前换掉示例文案与默认品牌，检查页脚链接、站点标题、搜索结果和外链。不要把用户的私有仓库地址、构建密钥或未发布文章打进客户端或搜索索引。

## 按需求改一处

| 需求 | 入口和判断 |
| --- | --- |
| 导航与分类 | `defineVipNavbarConfig`、`defineVipSidebarConfig` 接收数组，不扫描目录。按路径匹配的映射放在 `themeConfig.sidebar`，如 `{ '/posts/': items }`。 |
| 站点类型 | 普通站点传第二参数 `brand: false`，直接用原生 `themeConfig`，本地搜索用 `search: zhLocalSearch`。先核对所装版本有这些导出；旧版缺少时优先升级，不能直接复制新配置。 |
| 页脚与回顶 | 142VIP 站点移除 `brand: false`，用 `getVipThemeConfig({ ...enableVipFooter(), backTop: true })`，不再传标准 `footer`。带侧栏页面不显示品牌页脚。用 `backTop` 独立控制回顶，单页 frontmatter 优先。 |
| 图表 | 第二参数 `{ mermaid: true }` 或 `{ mermaid: { theme: 'neutral' } }`，正文用 `mermaid` 或 `mmd` 围栏。默认节点使用站点主题色，单图用 `theme=forest` 或 `theme=neutral` 覆盖，深色模式优先。保留原 `markdown.config`，包会先装围栏再执行回调。 |
| 首页区块 | 用 `defineVipExtendsTheme(undefined, { homePage: () => h(MySection) })`，从 Vue 导入 `h`。仅 `layout: home` 生效。项目表可用 `homePage: { tables: [{ title, data }] }`。需要插槽优先用第二参数 `layoutSlots`，第一参数的 `enhanceApp` 在内置注册后执行，替换 `Layout` 会接管布局。 |
| 包目录 | 在 VitePress 的 `.data.ts` 中读取清单，`@142vip/vitepress/workspace` 的 `resolveWorkspacePackageMaps` 按目录名索引，接受路径到裸清单或默认导出的映射。浏览器只接收展示字段，不要在客户端展开整个清单。 |
| 导航色盘 | 在 `themeConfig` 中写 `themeColor: true`，保留 `defineVipExtendsTheme()`，不依赖品牌配置。固定配色不启用色盘。换色后刷新并切换明暗模式，检查链接与选中菜单。 |
| 表格 | Markdown 用冒号标列对齐，宽表默认可聚焦滚动。项目清单用 `VipProjectTable`，支持 `searchable`、`compact`、`emptyText`；`private` 只禁用 npm 链接。首页 `tables` 与正文共用这些选项。 |
| 下拉选择 | 从 `@142vip/vitepress/components` 导入 `VipSelect`。用 `label` 标注用途，`v-model` 绑定 `options` 的字符串键。源码在 `shared/docs-theme/VipSelect.vue`。 |
| 开源信息 | 展示公开仓库从 `@142vip/vitepress/components` 导入 `VipGithubPins`，与 VuePress 共用 `shared/docs-theme/VipGithubPins.vue`，不要给统计图设固定宽高比，142VIP 赞赏与趋势用 `VipOpenSource`。单独展示卡片时传 `:show-pins="false"`。检查第三方图片失败时的链接，不要在前端放凭据。 |
| 品牌和资源 | `head` 里设置 `rel: 'icon'` 替换 favicon，`themeConfig.logo` 改标志，`getVipBrandCdnUrl` 接受相对 media 路径。子路径部署在站点层设置 `base: '/blog/'`，主题内手写的资源地址用 VitePress 的 `withBase`。 |

## 怎么验收

从构建产物预览，依次打开首页、文章列表、正文，刷新正文地址。搜索 `ETag`，切到深色再看时序图，窄屏打开侧栏。默认产物在应用根的 `dist/`，不在 `.vitepress/dist`。

- 本地搜索结果样式在 `shared/docs-theme/search.css`，路径和摘要样式在 `vip-theme.scss`。变更共享样式后，重建两个包，检查键盘选中、窄屏清空和明暗模式。普通代码块悬停时，右上角语言名应让位给复制按钮。
- 本地搜索报 `mark.js/src/lib/mark` 时检查是否覆盖了内置的 `vite.ssr.noExternal`。
- 开发正常、生产预览报 `Cannot access … before initialization` 时，检查主题和 Vue 是否被手动拆进互相依赖的文件。包默认沿用 VitePress 的分包策略，无需手写 `manualChunks`。
- 静态 SVG 加载报错先检查是否覆盖了包合并的 `@142vip/vue` 和 `@142vip/cdn`。不要靠关闭死链检查交付。

在 core-x 中需要核对实现时，站点配置看 `packages/vitepress/src/core/vitepress.ts`，主题看 `src/theme/index.ts`，已有站点看 `apps/vitepress-demo/.vitepress/`。`pnpm --dir apps/vitepress-demo test` 构建并检查产物；子路径构建后使用 `test:dist`，另在浏览器检查表格窄屏重排和深浅色切换。下游只装 npm 包时，先看该版本的导出类型和本模板。
