# @142vip/vitepress

技术说明。不随 npm 发布。

## 定位

VitePress 文档站工具包：默认主题配置、Mermaid 图表、Element Plus 组件、全局页脚、TypeDoc 默认项、workspace 包索引。core-x 根文档站（`.vitepress/`）与 `apps/vitepress-demo` 都通过包导出使用它。

## 功能

### 子路径（`package.json` exports）

- `@142vip/vitepress`：主入口 → `src/core`（配置、Mermaid、TypeDoc、vip 工具）
- `@142vip/vitepress/components`：Vue 组件
- `@142vip/vitepress/theme`：`defineVipExtendsTheme` 主题扩展
- `@142vip/vitepress/workspace`：Monorepo `package.json` glob 索引

### 配置 API（`src/core/vitepress.ts` / `config.ts`）

- `defineVipVitepressConfig(userConfig, options?): UserConfig`
  - 合并 `defaultVipThemeConfig`、`mergeVipDefaultHead`、`mergeVipMarkdownConfig`、`mergeVipViteConfig`
  - `options.mermaid` 为 `true` 或对象时启用 Mermaid fence + Vite 预构建
  - `options.appBuildLog` 注入构建版本控制台输出
- `defineVipMarkdownConfig(markdown?, mermaid?): MarkdownOptions`。独立调用时开启图表。两种配置入口都为 Markdown 表格生成可聚焦的滚动区域，最后执行站点的 `markdown.config`。
- `defineVipNavbarConfig(options): NavbarConfig`
- `defineVipSidebarConfig(options): SidebarConfig`
- `getDocsThemeConfig(theme?)` 提供通用中文配置；`getVipThemeConfig(themeConfig?)` 叠加品牌预设。
- `mergeVipDefaultHead(head?)`、`getVipBrandCdnUrl(relativePath)`
- `resolveVipSocialLinks(input?)`
- `defaultVipThemeConfig`、`defaultVipMarkdown`、`defaultVipFaviconHead`
- `VIP_DEFAULT_FAVICON`、`VIP_DEFAULT_LOGO`
- `VIP_SOCIAL_LINK_ICONS`：`github` | `gitee` | `npm` | `csdn` | `bilibili` | `juejin`
- `i18n`、`zhLocalSearch`（本地搜索）、`zhSearch`（Algolia 中文 locales）

### Mermaid（`src/core/mermaid.ts` / `mermaid-theme.ts`）

- `vipMermaidMarkdown(md)`：注册 mermaid fence
- `mergeVipMermaidViteConfig(vite)`
- `configureVipMermaid(options?)`、`getVipMermaidOptions()`
- `resolveVipMermaidTheme(isDark, fenceTheme?)`、`createVipMermaidConfig(theme?)`
- `renderVipMermaidSvg(...)`、`parseVipMermaidFenceInfo(info)`
- `VIP_MERMAID_THEMES`：`default` | `dark` | `forest` | `neutral` | `base`
- 类型：`VipMermaidOptions`、`VipMermaidTheme`

### Vite 合并（`src/core/vite.ts`）

- `mergeVipViteConfig` 保留用户分包和预处理器配置。SSR 时由 Vite 解析 `@142vip/vue`、`@142vip/cdn`、`mark.js`，数组去重，`noExternal: true` 保持原值。
- VitePress 自行管理 Vue 运行时与主题分包，不强制指定 `manualChunks`。Element Plus 使用组件子路径，Mermaid 在浏览器首次渲染图表时加载。
- 围栏插件把选定的主题名写入组件属性，不依赖构建进程和客户端共享模块变量。按 SVG 的 viewBox 尺寸适配视口，窄屏允许初始缩放小于 25%。

### 页脚与首页数据（`src/core/vip.ts`）

- `getVipFooter(params)`：VitePress 默认单行 footer 文案
- `enableVipFooter(params?)`：返回 `{ footer: false, vipFooter }`
- `toVipFooterComponentProps(config)`
- `VipFooterConfig`、`VipFooterLabels`、`VipThemeFooterSlice`
- `vipTeamMembers`
- `VipPackageJSON`、`VipProject`、`VipProjectTableProps`、`VipHomeTableConfig`

### TypeDoc（`src/core/typedoc.ts`）

- `getVipTypedocDefaultConfig(): TypeDocOptions`
- `defineVipTypedocConfig<T>(userConfig): TypeDocOptions & T`
- `VitepressPluginOptions`、`VitepressSidebar`

### 类型（`src/core/types.ts`）

- `NavbarConfig`、`NavbarConfigItem`、`SidebarConfig`、`SidebarConfigItem`、`ZhSearchConfig`

### Workspace（`src/workspace/`）

- `resolveWorkspacePackageMaps(...)`
- `normalizeGlobPackageJsonModule<T>(module)`
- `indexWorkspacePackageJsonGlob<T>(...)`
- `WorkspacePackageMaps`

### Vue 组件（`@142vip/vitepress/components`）

- `VipContactAuthor`
- `VipGithubPins`：`items`、`title`、`layout`、`theme`；按容器宽度切换，统计图加载失败时显示链接。
- `VipHomePage`
- `VipMermaid`
- `VipOpenSource`：`repoNames` 指定趋势图，`showPins` 默认开启；不向浏览器分发访问凭据。
- `VipProjectTable`：`data`、`title`、`searchable`、`compact`、`emptyText`。按容器宽度重排四列、三列和移动端列表，不监听窗口尺寸。
- `VipTeam`

### 主题（`@142vip/vitepress/theme`）

- `defineVipExtendsTheme(theme?, options?)`（default export）
- `VipExtendsThemeOptions`：`layoutSlots?`、`homePage?`（`false` | `VipHomePageThemeOptions` | 自定义 VNode 函数）
- `VipHomePageThemeOptions`：`tables?`、`tableSectionId?`、`showTeam?`、`showOpenSource?`、`defaultSlot?`
- 行为：extends VitePress DefaultTheme；注册 Element Plus 基础组件 + `VipMermaid`；`layout-bottom` 注入首页块 + 用户插槽 + `VipFooter` / `VipBackTop`；`setupVipAppBuildLog`（`@142vip/vue/utils`）

### `defaultVipThemeConfig` 站点默认

- `lang: 'zh-CN'`
- `srcDir: './'`、`srcExclude: ['node_modules', 'scripts']`
- `outDir: './dist'`、`cacheDir: './.vitepress/.vite'`
- `assetsDir: 'static'`、`metaChunk: true`

## 配置

### `defineVipVitepressConfig` 第二参数 `DefineVipVitepressConfigOptions`

- `brand?: boolean`：默认保留原行为；设为 `false` 使用不带品牌资源的中文默认值。
- `mermaid?: boolean | VipMermaidOptions`
- `appBuildLog?: VipAppBuildLogOptions`

### `getVipThemeConfig` / `VipThemeConfig`

- 标准 VitePress `themeConfig` 字段。原生 `footer` 优先，避免出现两个页脚。
- `backTop?: boolean` 独立于页脚，单页 frontmatter 优先，未配置时回退到 `vipFooter.showBackTop`。
- `vipFooter?: false | VipFooterConfig`（配合 `enableVipFooter`）
- `socialLinks` 支持数组或 `VipSocialLinkMap` 按 icon 覆盖

### peer / 依赖注意

- `element-plus` 锁定 2.13.x（主题内注册组件）
- `vitepress` 1.6.x
- 品牌资源经 `@142vip/cdn` `getProductionCdnUrl`

## 最佳实践

- 根站：`defineVipVitepressConfig(config, { mermaid: true })` + `.vitepress/theme/index.ts` 使用 `defineVipExtendsTheme(undefined, { homePage: ... })`
- 首页表格用 `.vitepress/theme/projects.data.ts` 在构建端读清单，按侧栏链接取目录。demo 的数据加载器只导入示例所需的清单。
- Mermaid 主题在 fence info 或 `configureVipMermaid` 设置；全屏与视口逻辑在 `VipMermaid.vue`
- 社交链接只补 `github` / `gitee` 时用 `resolveVipSocialLinks({ github: '...' })`
- 修改公开 API 时同步 `apps/vitepress-demo` 与根 `.vitepress/`
- 自定义 Markdown / 主题中直接使用 Element Plus 标签时须在组件或 `enhanceApp` 内自行 `import` 并注册（主题不再全局注册 `ElTable` 等）

## 构建

`unbuild` 生成 ESM、CJS 和类型声明。根配置入口的 `require` 使用支持同步加载 ESM 的 Node.js；组件和主题交由 Vite 处理。`sideEffects` 含 `**/*.css`、`dist/theme/**`

```shell
cd packages/vitepress && pnpm build
```

## 验证

```shell
pnpm --dir packages/vitepress build
pnpm --dir packages/vitepress typecheck
pnpm --dir packages/vitepress test
pnpm --dir apps/vitepress-demo typecheck
pnpm --dir apps/vitepress-demo test
pnpm --dir apps/vitepress-demo build:proxy
pnpm --dir apps/vitepress-demo test:dist
pnpm build:docs
```

## 演示

- `apps/vitepress-demo`：主题与组件用法
- 根仓库 `.vitepress/` + `pnpm dev`：core-x 文档站完整集成
