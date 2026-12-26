# @142vip/vuepress

技术说明。不随 npm 发布。

## 定位

基于 [vuepress-theme-hope](https://theme-hope.vuejs.press/) 的 VuePress 2 封装：默认中文 `locales`、Vite bundler、SlimSearch 中文、阅读时间、Mermaid 插件预设；可选 `appBuildLog`。供 `apps/vuepress-demo` 与历史 VuePress 站点使用。

## 功能

### 子路径

- `@142vip/vuepress`：主入口（`src/index.ts` → `config` + `theme`）
- bin：`vuepress`（`bin/vuepress.js`，转发 VuePress CLI；自动修正配置中漏写 `./` 的相对路径导入，兼容 VuePress `rc.33` rolldown 配置加载）

### 站点配置（`src/config.ts`）

```text
defineVipVuepressConfig(config, options?): VipVuepressUserConfig
```

默认补全：

- `locales`：未传 → `{ '/': { lang: 'zh-CN' } }`；已传则保留用户配置，仅当存在 `'/'` 且缺 `lang` 时补全（不新增路径、不覆盖字段）
- `lang` 缺失时 → `'zh-CN'`
- `bundler` 缺失时 → `getVuepressDefaultViteBundler({ appBuild })`
- `plugins` 末尾默认追加 `createVipColorModeTransitionPlugin()`（闪屏修复）与 `createVipSearchStylePlugin()`（搜索框聚焦描边修复）；启用 `appBuildLog` 时再追加 `createVipAppBuildLogPlugin()`
- `head` 缺失时 → favicon link；若启用 `appBuildLog` 另追加 `buildTime` meta
- `shouldPrefetch` 缺失时 → `false`
- `markdown.assets` 不为 `false` 且未显式配置 `aliasSupport` 时 → `'@-prefix'`（`images/a.png` 等按相对路径解析，`@` 开头仍按别名解析，默认保留用户其余 `markdown` / `assets` 配置）

第二参数：

```text
options.appBuildLog?: { version: string; buildTime?: string }
```

启用时：`createVipAppBuildTime`（`@142vip/vue/vite`）+ `createVipAppBuildLogPlugin`（客户端 `setupVipAppBuildLog` 从 `@142vip/vue/utils` 导入，**不**走主入口）。

另有：`resolveVipVuepressLocales`、`defineVipNavbarConfig` / `defineVipSidebarConfig`、`VUEPRESS_DEFAULT_DOCS_DIR`、`VipVuepressUserConfig`。

### 主题（`src/theme.ts`）

- `getVipHopeTheme(userConfig)`：合并 `baseThemeOptions` 与用户配置，`checkVuePress: false`；`markdown` / `plugins` 采用浅合并，避免用户只改子项时丢失默认 Mermaid、高亮语言、SlimSearch 中文等能力
- 用户未写时默认补全：`author` → `OPEN_SOURCE_AUTHOR`；`docsDir` → `VUEPRESS_DEFAULT_DOCS_DIR`（`'docs'`）；`docsBranch` → `VIP_VUEPRESS_DEFAULT_DOCS_BRANCH`（`'next'`）；`contributors` → `true`
- 默认 `favicon` / `logo` 指向 `/favicon.ico`；`markdown.math.type` 默认 `katex`，`plugins.activeHeaderLinks` 默认 `false`（避免滚动到底部时页面跳回顶部）
- `VIP_VUEPRESS_DEFAULT_DOCS_BRANCH`：默认文档分支常量
- `handleImportCodePath(pathArray, cwd?)`：Markdown 代码块路径别名

### 插件（`src/plugins/`）

入口 `index.ts` 统一导出：

- `createVipAppBuildLogPlugin()` → `plugin-app-build-log.ts`；`clientConfigFile` 指向 `dist/client.mjs`
- `createVipColorModeTransitionPlugin()` → `plugin-color-mode-transition.ts`；`clientConfigFile` 指向 `dist/client-color-mode.mjs`
  - theme-hope 的深色模式切换使用 View Transitions API，其 `animate()` 未设 `fill`，动画结束到伪元素树销毁之间旧主题快照会完整闪现一帧（浅色→深色表现为整页闪一下）
  - 客户端补丁（`src/client-color-mode.ts`）仅对带 `pseudoElement` 的动画补 `fill: 'both'`，并带标记防止热更新重复包装
  - 页面存在垂直滚动条时，根元素快照不包含原生滚动条，`data-theme` 切换瞬间滚动条会跳色；补丁在支持 View Transitions 时注入样式，在 `html:active-view-transition` 期间对根元素 `scrollbar-color` 做 400ms 线性过渡（与圆形扩散同步），并将后代重置为 `auto` 以避免影响嵌套滚动容器
  - 不拆分 `.vp-navbar` 独立快照组，导航栏与页面主体一起参与根快照的圆形扩散，保持整页切换动效一致
- `createVipSearchStylePlugin()` → `plugin-slim-search.ts`；`clientConfigFile` 指向 `dist/client-search.mjs`
  - `@vuepress/search-helper` 的 `.vp-search-input` 已有 2px 强调色边框，theme-hope 全局 `:focus-visible` 又叠加 2px 外描边，输入时呈现双层边框；客户端注入样式仅对输入框取消 `outline`，保留组件自身边框
- `getVuepressDefaultViteBundler({ appBuild? })` → `plugin-vite-bundler.ts`；`ssr.noExternal` 含 `VIP_VUEPRESS_SSR_NO_EXTERNAL_PACKAGES`
- `VIP_VUEPRESS_SSR_NO_EXTERNAL_PACKAGES`：`(string | RegExp)[]`，覆盖 `@142vip/vue`、`@142vip/cdn`、`/^@vuepress\//`、`/^vuepress(?:-|$)/`、`vue-router`、`@vue/devtools-api`、`@vue/devtools-kit`
  - 原因：VuePress 生态辅助包常含 CSS / `@internal/*` 虚拟模块；`@vuepress/client` 依赖的 `vue-router`（5.x）与 devtools（8.x）若被 Node 外置，会从产物目录解析到工作区被 hoist 的旧版本导致启动报错
- `VuepressViteBundlerOptions`
- `createVipViteBuildPlugin({ chunkSizeWarningLimit? })` → `plugin-vite-build.ts`；`extendsBundlerOptions` 合并 Vite `chunkSizeWarningLimit`（默认 8192）与 `ssr.noExternal`
- `slimSearchCNLocals` → `plugin-slim-search.ts`（SlimSearch 中文文案）

### 侧栏类型（`src/sidebar.ts`）

- `DocsSidebarLink` / `DocsSidebarGroup` / `DocsSidebarItem` / `DocsSidebarConfig`：手写侧栏配置的类型辅助，由主入口导出

包内 `config.ts` / `theme.ts` 从 `./plugins` 导入；主入口 `index.ts` 导出 `./plugins` 与 `./sidebar`（类型）。

## 配置

无独立运行时配置文件。自定义 / 多语言直接传 `locales`；包内不整表替换，也不覆盖用户已写字段。

依赖：`@142vip/open-source`、`@142vip/vue` `>=0.1.6-alpha.32`（需带 `./utils` 子路径）。

当前基线版本：`vuepress` `2.0.0-rc.33`、`vuepress-theme-hope` `2.0.0-rc.112`、`@vuepress/bundler-vite` `2.0.0-rc.33`、`@vuepress/*` 插件 `2.0.0-rc.144`。

> 已知上游提示：升级到 rc.33 后，浏览器控制台可能出现 `[plugin-active-header-links] The scrollBehavior router option is deprecated...`，来源于 theme-hope 生成配置对 `router.options.scrollBehavior` 的写入，属上游行为，不影响功能。

## 最佳实践

- 单语言中文站：不必重复写 `locales` / `lang`
- 需要控制台版本日志时传 `appBuildLog`
- Markdown 源码引入用 `handleImportCodePath`
- 主题插件合并时展开 `userConfig.plugins`，避免覆盖默认 `slimsearch` / `readingTime`（包内已做浅合并，仍建议只写差异项）

## 构建

```shell
cd packages/vuepress && pnpm build
```

## 验证

```shell
cd packages/vuepress && pnpm build && pnpm typecheck
cd apps/vuepress-demo && pnpm build
```

## 演示

`apps/vuepress-demo`。
