# @142vip/vitepress

技术说明。不随 npm 发布。

配置入口从 `@142vip/utils/icons` 导出 `VipIcons`、`navLabel`、`iconSvg` 和 `iconDataUrl`。仅在构建端调用。主题用 `ChatDotRound` 渲染联系按钮。`floatingContact` 与品牌页脚互斥，下游不需要覆盖布局。

## 定位

VitePress 文档站工具包：默认主题配置、Mermaid 图表、Element Plus 组件、全局页脚、TypeDoc 默认项、workspace 包索引。core-x 根文档站（`.vitepress/`）与 `apps/vitepress-demo` 都通过包导出使用它。

维护入口：`src/core/config.ts` 处理站点配置，`src/theme/` 提供主题，`src/core/mermaid-theme.ts` 处理图表配色。文档示例在 `apps/vitepress-demo`，工作区索引还需用根文档站验证。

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
- `defineVipMarkdownConfig(markdown?, mermaid?, table?): MarkdownOptions`。独立调用时开启图表。两种配置入口都为 Markdown 表格生成可聚焦的滚动区域，最后执行站点的 `markdown.config`。
- `defineVipVitepressConfig` 的第二个参数可传 `table`。`border`、`stripe`、`compact`、`header` 默认关闭，`hover` 默认开启。表格前写 `<!-- vip-table border no-hover -->` 可单独覆盖，规则与 VuePress 共用。
- `table` 可设置 `size`、`align`、`stickyHeader`、`fixedFirst` 和 `nowrap`。单表可写 `<!-- vip-table size=small sticky-header fixed-first -->`；列对齐以 Markdown 冒号为准。打印时取消固定和高度限制。
- `VipTable` 与 Markdown 共用 `shared/docs-theme/markdown-table.ts` 和 `markdown.css`，支持可选筛选（`searchable`，默认关闭）、三态排序、列宽、单元格插槽及空状态。列配置 `markdown: true` 时，字符串按行内 Markdown 渲染，不解析图片或原始 HTML。`#cell-列名` 插槽优先。从 `@142vip/vitepress/components` 按需导入。两个 Demo 复用 `shared/docs-examples/table.md`，交互检查见 `verify-browser.mjs`。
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

- `vipMermaidMarkdown(md)`：注册 `mermaid` 和 `mmd` 围栏。`mermaid.css` 统一流程图、时序图、思维导图、排期和统计图的颜色，预览层与正文使用相同的主题变量。宽图按正文宽度等比缩放。
- 两端共用 `shared/docs-theme/VipDiagram.vue`，`mermaid-engine.ts` 串行初始化和渲染，`mermaid-viewport.ts` 处理缩放、平移与适应画布。右上角的全屏按钮用 `Teleport defer` 移动原 SVG，等当前页面挂载完成再定位弹窗。只刷新页面无法覆盖站内跳转时的挂载时序，回归时必须从导航栏进入图表页。换色使用 CSS 变量；切换明暗模式会重绘，但保留视野。
- `mermaid-layout.ts` 根据已渲染的节点和边排布从左向右的思维导图，遇到无法识别的结构保留原布局。柱宽上限为 32 个 SVG 单位，横向柱图按高度限宽。思维导图多行标签左对齐。流程图沿 Dagre 的通道走圆角折线，`mermaid-route.ts` 负责错开汇入点和安排外侧回路。自环、缺少路径数据和不支持的节点保留原线。升级 Mermaid 时复查矩形、菱形、圆柱、双分支及带文字的回路。
- 两个 Demo 的「Mermaid 图表示例」共用 `shared/docs-examples/mermaid.md`。只写一次围栏，示例站在 Markdown 分块前生成折叠源码，不改变主题包的默认渲染。新增图表后，同步核对 `verify-mermaid.mjs` 和 `verify-browser.mjs` 的图表数量，并在两站检查浅色、深色和窄屏全屏预览。
- `mergeVipMermaidViteConfig(vite)`
- `configureVipMermaid(options?)`、`getVipMermaidOptions()`
- `resolveVipMermaidTheme(isDark, fenceTheme?)`、`createVipMermaidConfig(theme?)`
- `renderVipMermaidSvg(...)`、`parseVipMermaidFenceInfo(info)`
- `VIP_MERMAID_THEMES`：`default` | `dark` | `forest` | `neutral` | `base`
- 类型：`VipMermaidOptions`、`VipMermaidTheme`

### Vite 合并（`src/core/vite.ts`）

- `mergeVipViteConfig` 保留用户分包和预处理器配置。SSR 时由 Vite 解析 `@142vip/vitepress`、`@142vip/vue`、`@142vip/cdn`、`mark.js`，数组去重，`noExternal: true` 保持原值。
- VitePress 自行管理 Vue 运行时与主题分包，不强制指定 `manualChunks`。Element Plus 使用组件子路径，Mermaid 在浏览器首次渲染图表时加载。
- 围栏插件把选定的主题名写入组件属性，不依赖构建进程和客户端共享模块变量。按 SVG 的 viewBox 尺寸适配视口，窄屏允许初始缩放小于 25%。

### 页脚与首页数据（`src/core/vip.ts`）

- `getVipFooter(params)`：VitePress 默认单行 footer 文案
- `enableVipFooter(params?)`：返回 `{ footer: false, vipFooter }`
- `toVipFooterComponentProps(config)`：只传 `pkgVersion` 时显示 `Release Version` 和版本号，同时传入 `pkgName` 时保留包名。
- 品牌页脚和独立回顶按钮会异步加载组件。开发时提前解析这些依赖，避免首次打开页面后 Vite 再次预构建。Mermaid 共用同一套合并规则：保留 `optimizeDeps.include`，跳过 `exclude` 中的包及其子路径，关闭自动发现或开发预构建时不追加依赖。
- `VipFooter` 用 `ElImage` 显示二维码。仅内置图片应用 `vip-default-contact` 样式，站点传入的 `contactQrItems` 保持原样。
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

- `resolveWorkspacePackageMaps` 按目录名分别索引应用和包。兼容 Vite 的正斜杠和 Windows 路径，只收录各项目根目录的 `package.json`，忽略构建产物中的嵌套清单。
- `@142vip/vitepress/workspace` 导出上述函数和返回类型 `WorkspacePackageMaps`。内部的 `indexWorkspacePackageJsonGlob` 兼容默认导出与普通清单。

### Vue 组件（`@142vip/vitepress/components`）

- `VipContactAuthor` 使用 `@142vip/vue/constants` 的联系码，与 VuePress 共用 `shared/docs-theme/VipContactQr.vue`。更换图片后检查明暗两种背景和扫码结果。
- `VipGithubPins`：`items`、`title`、`layout`、`theme`；源码在 `shared/docs-theme/VipGithubPins.vue`，构建时输出到 `dist/components/`。卡片按容器宽度排列，图片高度取决于原始比例。统计图加载失败时显示链接。
- `VipHomePage`
- `VipMermaid`
- `VipOpenSource`：`repoNames` 指定趋势图，`showPins` 默认开启；不向浏览器分发访问凭据。
- `VipProjectTable`：`data`、`title`、`searchable`、`emptyText`，另可传 `border`、`stripe`、`size`、`compact`、`header`、`hover`。说明默认支持行内 Markdown。按容器宽度重排四列、三列和移动端列表，不监听窗口尺寸。
- `VipSelect`：以 `v-model` 绑定字符串选项键，`label` 是控件名称，`options` 是键与显示文字的映射。与 VuePress 共用 `shared/docs-theme/VipSelect.vue`。
- `VipTeam`

### 主题（`@142vip/vitepress/theme`）

- 首页 `hero.actions` 的布局与 VuePress 共用 `shared/docs-theme/hero-actions.css`。VitePress 以 `.action` 为换行单元，按钮宽度由内容决定。

- `defineVipExtendsTheme(theme?, options?)`（default export）
- 站点开启 `lastUpdated: true` 后，页脚右侧显示文章提交时间；`themeConfig.lastUpdated` 可替换默认文案和格式。
- `defineVipExtendsTheme()` 在布局内将 `nav` 分组交给 `VipNavGroup.vue`。桌面点击分类展开下一级，手机沿用原生导航屏；普通链接和自定义组件不变。
- `themeConfig.themeColor: true` 启用导航色盘，默认关闭。首屏脚本和 `VipThemeColor.vue` 共用 `core/theme-color.ts` 的颜色编号与存储键，站点自定义的 `nav-bar-content-after` 插槽仍保留。
- `src/theme/vip-theme.scss` 在构建时引入 `shared/docs-theme/` 中的导航、本地搜索、Markdown、Mermaid 和滚动条样式。`search.css` 只匹配本地搜索，路径与摘要样式由 `vip-theme.scss` 补充。
- `code-tabs.ts` 在切换前记录选中线的位置，`markdown.css` 控制滑动和淡入。开启「减少动态效果」时直接切换。选择和复制由 VitePress 处理。
- Shiki 普通围栏只在首行预留复制按钮的宽度。行号列在滚动区外，`scrollbar.css` 按原生比例显示滑块，横轨两端各留 4px。修改后用两个示例站检查长行滚动和代码组切换。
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
- `floatingContact: true` 复用 `VipContactAuthor`。由 `LayoutFooter` 判断品牌页脚显隐，切页时重置浮层。正文已展示联系方式的页面可设置 `floatingContact: false`。
- `floatingAppearance: true` 将明暗切换放在右下角。宽度小于 960px 时，底栏左侧按当前页面的侧栏与大纲配置显示菜单和目录。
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
- Mermaid 主题在 fence info 或 `configureVipMermaid` 设置；全屏与视口逻辑在 `shared/docs-theme/VipDiagram.vue` 和 `mermaid-viewport.ts`
- 社交链接只补 `github` / `gitee` 时用 `resolveVipSocialLinks({ github: '...' })`
- 修改公开 API 时同步 `apps/vitepress-demo` 与根 `.vitepress/`
- 自定义 Markdown / 主题中直接使用 Element Plus 标签时须在组件或 `enhanceApp` 内自行 `import` 并注册（主题不再全局注册 `ElTable` 等）

## 构建

`unbuild` 生成 ESM、CJS 和类型声明。根配置入口的 `require` 使用支持同步加载 ESM 的 Node.js；组件和主题交由 Vite 处理。`sideEffects` 含 `**/*.css`、`dist/theme/**`

```shell
pnpm --dir packages/vitepress build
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
