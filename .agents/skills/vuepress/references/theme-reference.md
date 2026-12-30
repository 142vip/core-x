# @142vip/vuepress 主题参考

> 本文件是 `SKILL.md` 的补充，记录包内 API、默认配置、插件与上游适配细节。

## 包导出总览

主入口 `@142vip/vuepress`（`src/index.ts`）导出：

| 分类 | 导出 |
|------|------|
| 站点配置 | `defineVipVuepressConfig`、`resolveVipVuepressLocales`、`VipVuepressUserConfig`、`DefineVipVuepressConfigOptions`、`VipVuepressAppBuildLogOptions` |
| 导航 / 侧栏助手 | `defineVipNavbarConfig`、`defineVipSidebarConfig`、`handleImportCodePath` |
| 主题 | `getVipHopeTheme`、`VIP_THEME_BEHAVIOR_DEFAULTS`、`baseThemePluginOptions`、`VipVuepressThemeBehaviorOptions`、`VipVuepressClientFixOptions`、`VipVuepressThemeEnhanceOptions`、`VipVuepressThemeMergeMode`、`VipVuepressThemeAlias` |
| Dock | `VipVuepressDockOptions`、`VipVuepressDockLink`、`VipVuepressDockBehaviorOptions`、`VipVuepressDockColumnsOptions`、`VipVuepressDockColumnsBehavior`、`VipVuepressDockColumn`、`VipVuepressDockGraphic`、`VipVuepressDockPresetItem` |
| 业务组件配置 | `VipBusinessOptions`、`VipSponsor`。平台入口预设 `VIP_DOCK_CONTACT_ITEMS` 仅供构建时注入，不从包入口导出。 |
| 常量 | `VUEPRESS_DEFAULT_DOCS_DIR`（`'docs'`）、`VIP_VUEPRESS_DEFAULT_DOCS_BRANCH`（`'next'`） |
| 插件工厂 | `createVipAppBuildLogPlugin`、`createVipColorModeTransitionPlugin`、`createVipSearchStylePlugin`、`createVipGitMarkdownPlugin`、`createVipThemeEnhancePlugin`、`createVipClosedSourcePlugin`、`getVuepressDefaultViteBundler`、`VuepressViteBundlerOptions`、`createVipViteBuildPlugin`、`VIP_VUEPRESS_SSR_NO_EXTERNAL_PACKAGES`、`slimSearchCNLocals` |
| 侧栏类型 | theme-hope 侧栏类型 + `DocsSidebarLink` / `DocsSidebarGroup` / `DocsSidebarItem` / `DocsSidebarConfig` 兼容别名 |
| 透传 theme-hope | 值：`arraySidebar`、`hopeTheme`、`navbar`、`objectSidebar`、`sidebar`；类型：`Author`、`AuthorInfo`、`AuthorName`、`Navbar*Options`、`PageInfoType`、`Sidebar*Options`、`ThemeBehaviorOptions`、`ThemeLocaleOptions`、`ThemeMarkdownOptions`、`ThemeOptions`、`ThemePluginsOptions` 等 |

bin：`vuepress`（`bin/vuepress.js`，转发 VuePress CLI，并修正配置中漏写 `./` 的相对路径导入，兼容 VuePress `rc.33` rolldown 配置加载）。

## `defineVipVuepressConfig(config, options?)`

不修改入参，返回新对象，补全：

- `lang`：缺省 `'zh-CN'`
- `locales`：未传 → `{ '/': { lang: 'zh-CN' } }`；已传则保留用户配置，仅当存在 `'/'` 且缺 `lang` 时补
- `theme`：缺省 `getVipHopeTheme()`
- `bundler`：缺省 `getVuepressDefaultViteBundler({ appBuild })`
- `shouldPrefetch`：缺省 `false`
- `markdown.assets`：非 `false` 且未显式配置 `aliasSupport` 时 → `'@-prefix'`（`images/a.png` 按相对路径解析，`@` 开头按别名解析）
- 不注入 favicon `head`
- `options.appBuildLog: { version, buildTime? }`：追加 `buildTime` meta 与 `createVipAppBuildLogPlugin()`

## `getVipHopeTheme(userConfig?, behavior?)`

返回 `ThemeObject`：

```ts
const theme = {
  name: '@142vip/vuepress',
  extends: createUpstreamTheme(resolveVipHopeThemeOptions(userConfig, mergeMode, dockOptions, closedSource), hopeBehavior),
  plugins: [
    ...resolveClientFixPlugins(clientFixes),
    createVipThemeEnhancePlugin(enhanceFlags, dockOptions),
    ...(enhanceFlags.content ? [createVipGitMarkdownPlugin()] : []),
    ...(closedSource === true && process.env.NODE_ENV === 'production' ? [createVipClosedSourcePlugin()] : []),
  ],
  alias, // enhance.navbar → NavbarDropdown/NavScreenMenu；enhance.sidebar → SidebarLinks/SidebarGroup；用户 alias 最后合入优先
}
```

### 行为默认（`VIP_THEME_BEHAVIOR_DEFAULTS`）

- `custom: true`、`compact: false`、`check: true`、`debug: false`、`checkVuePress: false`
- 用户传入的其它 theme-hope 行为字段逐项透传给 `hopeTheme`，上游新增字段不改代码即可使用
- 过渡期兼容旧配置：`{ compact: true }`

### 扩展行为字段

- `brand` 默认 `true`。普通站点设 `false`，不合并预设的 `hostname`、`author`、`favicon`、`logo`，`dock.contact` 和 `dock.columns` 默认关闭。显式配置优先。
- `alias`：`ThemeObject['alias']`，覆盖 `@theme-hope/...` 组件
- `clientFixes`：`false` 关闭全部；对象 `{ colorModeTransition?: boolean; searchStyle?: boolean }` 逐项开关；默认全开
- `enhance`：`false` 全关；对象逐项开关 `navbar` / `search` / `scrollbar` / `toc` / `sidebar` / `content` / `home` / `tooltip`；默认全开
  - `navbar` 关闭同时取消导航栏组件覆盖；`sidebar` 关闭取消侧栏组件覆盖
  - `sidebar || toc` 任一开启即注册左下悬浮操作组
  - `content` 关闭时不注册更新日志 Markdown 插件、不增强表格、日期、日志与贡献者组件、不注入上一页 / 下一页样式
- `dock`：见下节
- `closedSource`：仅 `NODE_ENV=production` 生效；同时影响 `resolveVipHopeThemeOptions` 与插件注册
- `mergeMode`：`'deep'` 默认；`'shallow'` 恢复旧顶层覆盖行为

### 默认主题配置（`baseThemeOptions`）

- `darkmode: 'toggle'`、`print: false`
- `hostname: OPEN_SOURCE_ADDRESS.HOME_PAGE_DOMAIN_VIP`（非 142vip 站点显式覆盖）
- `favicon: '/favicon.ico'`、`logo: '/favicon.ico'`
- `author: OPEN_SOURCE_AUTHOR`、`docsDir: 'docs'`、`docsBranch: 'next'`
- `contributors: 'content'`（`resolveVipHopeThemeOptions` 将 `true` 归一化为 `'content'`）
- `navbarLayout: { start: ['Brand'], center: [], end: ['Links', 'Language', 'Search', 'Outlook', 'Repo'] }`
- `pageInfo: ['Author', 'Original', 'Date', 'Category', 'Tag', 'ReadingTime']`
- `repoLabel: 'GitHub'`、`repoDisplay: true`、`changelog: true`
- 调色盘由 `$theme-color` 的类型决定：单个色值不显示，列表显示。`darkmode` 单独控制明暗模式。
- `externalLinkIcon: false`、`displayFooter: true`
- `markdown`：`tasklist`、`playground: { presets: ['ts', 'vue'] }`、`sub`、`sup`、`vPre`、`vuePlayground`、`include`、`math: { type: 'katex' }`、`mermaid`、`align`、`tabs`、`codeTabs`、`highlighter: { type: 'shiki', langs: [...] }`（ts/js/vue/json/json5/jsonc/jsx/lua/diff/c/c++/dockerfile/nginx/proto/java/javascript/typescript/yaml/text/graphql/http/python/xml）

### 默认插件（`baseThemePluginOptions`）

- `readingTime: { wordPerMinute: 100 }`
- `copyCode: { showInMobile: true }`
- `catalog: false`
- `slimsearch: { locales: { '/': slimSearchCNLocals } }`
- `nprogress: true`
- `git: { locales: { '/': { viewChangelog: '查看日志' } } }`
- `icon: { offline: true }`（依赖 `iconify-icon`、`@iconify-json/ri`、`@iconify-json/lucide`；其它前缀需自装）
- `activeHeaderLinks: false`
- `watermark: false`

### 合并规则（`merge.ts`）

- 普通对象递归合并，用户值优先
- 数组、基本值、`false` 整体替换；关闭默认插件写 `false`
- `markdown.highlighter` 为判别联合，用户显式配置时整体替换（避免 Shiki `langs` 混入 PrismJS 配置）
- `resolveVipHopeThemeOptions` 处理 Dock 时先克隆 `plugins`，再定义不可枚举的 `backToTop: false` 并包装 `plugins.icon.scan.scanner` 追加 `dock.links` 图标

## 业务组件

- 第二个参数 `business: { confirmExternal: true, sponsors: [{ name, link, logo?, description? }] }`。`business.ads` 按位置名映射到相同字段，`<VipAd placement="reading" />` 对应 `ads.reading`。广告和赞助链接要求 HTTPS；只放公开字段，构建后客户端可读。未配置时不显示。
- `<VipContact />` 与 Dock 共用本地图片，首页避免重复引入合图。`<VipSponsors />` 是响应式网格，`compact` 为横排。
- 外链确认检查同源、142vip 主域和子域、普通外站、带查询和片段的 URL、下载和邮件；检查取消、继续、焦点恢复。对话框只处理网页链接点击，不能当作访问控制。
- `markdown.echarts` 采用 JSON 围栏。检查明暗切换后坐标轴、窄屏重排、预览层和下载。两站联调前先确认依赖解析到本地构建产物，不能只看版本号或构建退出码。

## Dock（`src/theme/dock.ts`）

- `resolveDockOptions(dock, enabledByDefault)` → `ResolvedVipDockOptions | null`
- 默认值：`links: []`、`contact: true`、`columns: ['vip', 'exam408', 'code']`、`appearance: true`、`backToTop: true`、`backToTopThreshold: 320`
- `columns` 解析：`false` 全隐藏；`true` / 未传全开；对象按项启用，未指定项默认开启（仅显式 `false` 隐藏）
- `links` 归一化：过滤缺 `text` / `link` 的项，trim 字符串
- 预设：
  - 专栏外链 `DOCK_COLUMN_PRESETS`（在 `plugin-theme-enhance.ts` 按启用项注入，不在客户端引入完整地址表）：`142vip 官网 (142vip.cn)`、`408 考试 (408.142vip.cn)`、`工作编程 (code.142vip.cn)`，链接来自 `@142vip/open-source`
  - 联系作者 `VIP_DOCK_CONTACT_ITEMS`：公众号和微信好友二维码取自 `VIP_CONTACT_QR_ITEMS`，平台入口包括 GitHub `github.com/142vip`、Gitee `gitee.com/chufan443`、掘金、哔哩哔哩、CSDN
- 组件行为（`FloatingDock.ts`）：
  - 顺序：快捷链接 → 专栏外链 → 联系作者 → 外观切换 → 回到顶部
  - 外观切换写 `localStorage['vuepress-theme-hope-scheme']` 并派发合成 `StorageEvent`，复用 View Transition 圆形扩散（不支持或减少动效时直切）
  - 回顶滚动监听 rAF 节流，仅按钮无进度环
  - 外部点击 / Escape / 路由切换自动关闭展开面板
  - 窄屏（`< 1280px`）或低高度（`<= 520px`）横排，多个快捷入口收进「展开快捷操作」，单项直接显示，外观与回顶始终可用
  - `VIP_DOCK_CONTACT_ITEMS` 之外的自定义链接图标：`icon` 为 Iconify 名（含 `:`）会被 `collectDockIconNames` 收集；否则视为图片 URL

## 插件详解

| 插件 | 作用 | 关键点 |
|------|------|--------|
| `createVipAppBuildLogPlugin` | 浏览器控制台打印站点版本与构建时间 | 由 `defineVipVuepressConfig` 的 `appBuildLog` 启用；`clientConfigFile` 指向 `dist/client.mjs` |
| `createVipColorModeTransitionPlugin` | 深色模式切换 View Transition 修复 | 补 `fill: 'both'`、清理残留 clip-path、深色→浅色预裁剪、滚动条颜色 400ms 过渡、冻结 `html:active-view-transition` 期间 DOM 过渡；不支持时 `MutationObserver` 两帧禁用过渡；不拆分导航栏快照 |
| `createVipSearchStylePlugin` | 修正搜索框双层边框 | 仅取消 `.vp-search-input` 的 outline |
| `createVipGitMarkdownPlugin` | 每页最多保留 10 条提交，沿用 Git 插件生成的行内 Markdown | `extendsPage` 在 Git 插件之后截断，摘要保持单行，页脚时间靠右 |
| `createVipThemeEnhancePlugin(flags, dockOptions?, business?, brand?)` | 注入增强样式与客户端组件 | `define` 注入 `__VIP_VUEPRESS_THEME_ENHANCE__`、`__VIP_VUEPRESS_FLOATING_DOCK__`；`clientConfigFile` 生成 `vip-theme/config.js`，导入 CSS 并转出 `dist/client-theme.mjs` 的默认配置 |
| `createVipClosedSourcePlugin` | 闭源生产构建正文脱敏 | markdown-it core ruler 在 `inline` 后处理：剥离 `<a>` 外壳（GitHub 链接，142vip 与 mmdapl 的 HTTPS 主页除外），清理 `text` / `code_inline` 中的裸 GitHub URL；正则区分非全局判定与全局替换，避免 `lastIndex` 状态问题 |

其他 `bundle` 插件：

- `getVuepressDefaultViteBundler({ appBuild? })`：锁定 `@vueuse/*` 版本、`ssr.noExternal` 含 `VIP_VUEPRESS_SSR_NO_EXTERNAL_PACKAGES`（`@142vip/vue`、`@142vip/cdn`、`/^@vuepress\//`、`/^vuepress(?:-|$)/`、`vue-router`、`@vue/devtools-api`、`@vue/devtools-kit`）
- `createVipViteBuildPlugin({ chunkSizeWarningLimit? })`：默认 8192，合并 `ssr.noExternal`

## 样式模块与开关（`styles/index.ts`）

在构建阶段写入临时目录的 `vip-theme/theme.css`。检查发布产物时，从首页的样式表链接定位 CSS：

| 模块 | 内容 | 注入条件 |
|------|------|----------|
| `motion.ts` | `--vip-motion-*` 动效变量 + `prefers-reduced-motion` 降级 | 始终 |
| `surface.ts` | 深浅配色、accent `color-mix` 派生令牌（`--vip-menu-active` / `--vip-accent-soft` / `--vip-accent-border` / `--vip-accent-ring`）、字体抗锯齿与 `::selection`、浮层阴影、悬浮按钮安全区变量、`html:has(...)` 隐藏悬浮操作组 | 任一增强或 Dock 启用 |
| `shared/docs-theme/scrollbar.css` | 纵向 4px、横向 3px（WebKit + `@supports` 分支，Firefox `thin` 降级） | `enhance.scrollbar` |
| `navbar.ts` | 桌面 3.875rem / 移动端 3.25rem 导航栏、多级下拉、移动端初始一级菜单与重绘菜单按钮 | `enhance.navbar` |
| `search.ts` / `search.css` | 搜索触发按钮、补全建议、分组标题及共用的弹窗与命中高亮 | `enhance.search` |
| `toc.ts` | `< 1280px` 左下浮层目录（`metaLocales.toc` 默认「目录」）；`>= 1280px` 右侧常驻 14rem | `enhance.toc` |
| `sidebar.ts` | 720px 起固定展开，手机抽屉按配置折叠 | `enhance.sidebar` |
| `home.ts` | Hero 实心标题覆盖、移动端 Hero 布局 | `enhance.home` |
| `content.ts` / `mermaid.css` | 正文插图、Mermaid 节点配色、预览与下载、行内代码、引用、提示容器、表格、代码组、日志和贡献者 | `enhance.content` |
| `blog.ts` | 文章、分类、标签和时间轴文字切换，归档入口不重复显示计数 | `enhance.content` |
| `pagenav.ts` | 上一页 / 下一页双列卡片 | `enhance.content` |
| `mobile-actions.ts` | 左下悬浮操作组（目录切换、侧栏开关），隐藏上游重复侧栏按钮 | `enhance.sidebar \|\| enhance.toc` |
| `dock.ts` | 右下 Dock 按钮、联系作者双二维码面板、专栏外链扇形、隐藏上游重复外观入口 | Dock 启用 |
| `tooltip.ts` | balloon-css 气泡统一、`hover: none` 隐藏触屏气泡 | `enhance.tooltip` |

客户端行为：

- `enhance()` 给 `html` 切换 `vip-mobile-actions-sidebar` / `vip-mobile-actions-toc`
- `content` 开启时通过别名替换日志和贡献者组件，客户端只补齐未注册的入口。升级插件后对照临时目录 `git/config.js` 核对两个导入路径，检查开发环境无重复注册或循环依赖报错。
- `tooltip` 开启时 `MutationObserver` 清理 `[data-balloon-pos]` 的 `aria-label` 末尾装饰 emoji，仅在内容变化时写回
- `rootComponents`：Dock 启用挂载 `VipFloatingDock`；`sidebar || toc` 挂载 `VipMobileActions`
- `MobileActions.ts`：监听 `pointerdown`，点击侧栏外部（排除 `#sidebar`、`.vip-mobile-actions`、`.vp-toggle-sidebar-button`、`.vp-sidebar-mask`）关闭侧栏

## 主题组件覆盖映射

| 组件 | 替代的上游组件 | 条件 | 依赖要点 |
|------|----------------|------|----------|
| `theme-components/NavbarDropdown` | `@theme-hope/components/navbar/NavbarDropdown` | `enhance.navbar` | 上游 navbar `children` 结构、`AutoLinkConfig`、全局 `VPIcon`、`useRoute` / `onContentUpdated` |
| `theme-components/NavScreenMenu` | `@theme-hope/components/navbar/NavScreenMenu` | `enhance.navbar` | 同上 |
| `theme-components/SidebarLinks` | `@theme-hope/components/sidebar/SidebarLinks` | `enhance.sidebar` | `@theme-hope/components/sidebar/SidebarGroup` 别名、`AutoLink`、`VPIcon` |
| `theme-components/SidebarGroup` | `@theme-hope/components/sidebar/SidebarGroup` | `enhance.sidebar` | 独立入口，`build.config.ts` entries 需包含 |
| `theme-components/DateInfo` | `@theme-hope/components/info/DateInfo` | `enhance.content` | 北京时间，复用 `renderDate` |
| `theme-components/GitChangelog` | plugin-git 全局 `GitChangelog` | `enhance.content` | `useChangelog`、`useLastUpdated` |
| `theme-components/GitContributors` | plugin-git 全局 `GitContributors` | `enhance.content` | `.vp-contributors` 等类名 |
| `theme-components/FloatingDock` | 无（新增根组件） | Dock 启用 | `vuepress-theme-hope-scheme`、`data-theme`、上游外观入口选择器 |
| `theme-components/MobileActions` | 无（新增根组件） | `sidebar \|\| toc` | `.vp-toggle-sidebar-button`、`#sidebar`、`#toc`、`.vp-toc-wrapper.open` |

覆盖组件后上游 SCSS 不再加载，样式必须继续自包含在 `src/styles/*.ts`。

## 上游升级核对清单

1. 升级 `vuepress-theme-hope`、`vuepress`、`@vuepress/*` 依赖
2. `pnpm typecheck`：定位 `options.ts` / `merge.ts` 中失效配置项
3. 检查 `src/theme/compat.ts`：行为默认值、`hopeTheme` 签名与返回类型
4. 检查 `src/theme/merge.ts`：`markdown.highlighter` 判别联合
5. 检查 `src/plugins/*` 客户端 API 与 `src/index.ts` / `src/sidebar.ts` 再导出名称
6. 核对主题视觉增强：
   - 导航栏 / 侧栏组件依赖的 props、类名（`.vp-navbar`、`.vp-nav-item`、`.vp-nav-links`、`.vp-dropdown*`、`.vp-nav-screen*`、`.nav-screen-links`、`.navbar-links-item`）
   - 搜索 `.vp-search-*` 与 719px / 959px 断点
   - balloon-css `[aria-label][data-balloon-pos]` 与 `--balloon-*` 变量、页面元信息 emoji 约定
   - 图标 `plugins.icon.offline` 与 `IconScanner` 返回类型
   - Dock / 操作组依赖的配色存储键 `vuepress-theme-hope-scheme`、`.vp-color-mode-switch`、`.vp-appearance-dropdown`、`.vp-nav-screen .vp-appearance-wrapper`、`plugins.backToTop`、TOC 与侧栏类名
   - `build.config.ts` entries 与 `dist/theme-components/` 输出层级
   - 滚动条优先级：`client-color-mode` 中 `html * { scrollbar-color: auto }` 是否仍在
7. `cd packages/vuepress && pnpm build && pnpm typecheck`，`cd apps/vuepress-demo && pnpm build`，按需浏览器回归

## 上游配置迁移速查（compact: false 后废弃项）

| 旧配置 | 替代 |
|--------|------|
| `hideSiteNameonMobile` / `fullScreen` / `wideBreakPoint` | `hideSiteNameOnMobile` / `fullscreen` / `pcBreakPoint` |
| `navbarIcon` / `sidebarIcon` | SCSS preset `hide-navbar-icon.scss` / `hide-sidebar-icon.scss` |
| `blogger.roundAvatar` | preset `round-blogger-avatar.scss` / `squircle-blogger-avatar.scss` |
| `sidebarDisplay`、`addThis` | 已移除 |
| `copyright: true` / 对象 | `plugins.copyright`（页脚 `copyright` 仍有效） |
| `blog.links` / `perPage` / `autoExcerpt` | `blog.medias` / `articlePerPage` / `plugins.blog.excerptLength` |
| `footer.copyright` / `display` / `content` | `copyright` / `displayFooter` / `footer` |
| `headingDepth` / `headerDepth` | `toc.levels` |
| `encrypt.status` / 旧 `encrypt.global` | `encrypt.global`（boolean） / `encrypt.admin`（密码） |
| `iconAssets` / `iconPrefix` | `plugins.icon.assets` / `plugins.icon.prefix` |
| `plugins.linksCheck` | `markdown.linksCheck` |
| `plugins.markdownHint` | `markdown.alert` / `markdown.hint` |
| `plugins.markdownImage` | `markdown.figure` / `imgLazyload` / `imgMark` / `imgSize` / `obsidianImgSize` |
| `plugins.markdownMath` | `markdown.math` |
| `plugins.markdownTab` | `markdown.tabs` / `markdown.codeTabs` |
| `plugins.revealjs` | `markdown.revealjs` |
| `plugins.prismjs` / `plugins.shiki` | `markdown.highlighter` |
| `plugins.search` / `plugins.searchPro` | `plugins.slimsearch`（或 `plugins.orama`） |
| `plugins.mdEnhance` | `markdown` |
