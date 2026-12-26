# @142vip/vuepress

技术说明。不随 npm 发布。

## 定位

在 [vuepress-theme-hope](https://theme-hope.vuejs.press/) 之上做主题继承与站点配置封装：`getVipHopeTheme` 通过 `ThemeObject.extends` 继承 `hopeTheme(...)`（默认 `custom: true`，启用 `@theme-hope` 别名 / `hope-custom` 条件导出），在继承结果上叠加包内默认配置与客户端修复，并透传 theme-hope 的助手与类型。供 `apps/vuepress-demo` 与历史 VuePress 站点使用。

## 模块结构

```text
src/
├── index.ts            # 主入口：导出 config / helpers / plugins / sidebar / theme 与 theme-hope 透传
├── constants.ts        # 默认文档目录、默认分支
├── config.ts           # defineVipVuepressConfig / resolveVipVuepressLocales
├── helpers.ts          # handleImportCodePath
├── sidebar.ts          # 侧栏类型导出（theme-hope 类型 + DocsSidebar* 兼容别名）
├── theme/
│   ├── index.ts        # getVipHopeTheme：继承主题、扩展参数、注册内置客户端插件
│   ├── compat.ts       # 上游主题适配层：行为默认值 + hopeTheme 调用
│   ├── options.ts      # baseThemeOptions / baseThemePluginOptions / resolveVipHopeThemeOptions
│   └── merge.ts        # mergeThemeOptions：主题配置递归合并
├── client*.ts          # 客户端修复入口（由 plugins 引用）
└── plugins/            # 插件与 bundler 封装
```

## 继承与扩展维护

在 theme-hope 基础上新增 / 拓展的能力统一归口如下，后续改动按此维护：

| 扩展项 | 维护位置 | 说明 |
| --- | --- | --- |
| 主题默认配置 | `src/theme/options.ts` | 只写与上游默认不同的项；上游默认关闭的插件如需保持关闭可显式写 `false`（如 `watermark`） |
| 主题配置合并 | `src/theme/merge.ts` | 普通对象递归合并、用户优先；`markdown.highlighter` 整体替换 |
| 上游主题适配 | `src/theme/compat.ts` | 上游行为默认值与 `hopeTheme` 调用统一入口；升级上游时优先检查此文件 |
| 主题继承与扩展参数 | `src/theme/index.ts` | 本包扩展 `alias` / `clientFixes` / `mergeMode`；其余行为选项原样透传 |
| 内置客户端修复 | `src/plugins/plugin-color-mode-transition.ts`、`src/plugins/plugin-slim-search.ts` | 随 `getVipHopeTheme()` 注册，不依赖站点配置 |
| 站点配置补全 | `src/config.ts` | `locales` / `lang` / 默认主题 / Vite bundler / `markdown.assets` |
| 构建与 SSR 适配 | `src/plugins/plugin-vite-bundler.ts`、`src/plugins/plugin-vite-build.ts`、`src/plugins/plugin-app-build-log.ts` | `@vueuse/*` 版本锁定、`ssr.noExternal`、chunk 阈值、构建日志 |
| 上游助手与类型适配 | `src/config.ts`、`src/index.ts`、`src/sidebar.ts` | 提供 `defineVipNavbarConfig` / `defineVipSidebarConfig`，再导出 `navbar` / `sidebar` 与类型，下游只需依赖本包 |

维护约定：

- 默认值只写与上游默认不同的项，并在注释里说明原因
- 新增包内扩展时，优先补在对应模块，不把站点配置、主题默认、客户端修复混在一起
- 上游升级后，按 `vuepress-theme-hope` 的类型与废弃清单核对本包配置；已移除项不留兼容代码

## 功能

### 子路径

- `@142vip/vuepress`：主入口（`src/index.ts`）
- bin：`vuepress`（`bin/vuepress.js`，转发 VuePress CLI；自动修正配置中漏写 `./` 的相对路径导入，兼容 VuePress `rc.33` rolldown 配置加载）

### 常量（`src/constants.ts`）

- `VUEPRESS_DEFAULT_DOCS_DIR = 'docs'`
- `VIP_VUEPRESS_DEFAULT_DOCS_BRANCH = 'next'`
- 独立模块，避免 `config.ts` 与 `theme/` 互相引用；两者均由主入口导出

### 站点配置（`src/config.ts`）

```text
defineVipVuepressConfig(config, options?): VipVuepressUserConfig
```

不修改入参，返回新对象。默认补全：

- `locales`：未传 → `{ '/': { lang: 'zh-CN' } }`；已传则保留用户配置，仅当存在 `'/'` 且缺 `lang` 时补全（不新增路径、不覆盖字段）
- `lang` 缺失时 → `'zh-CN'`
- `theme` 缺失时 → `getVipHopeTheme()`
- `bundler` 缺失时 → `getVuepressDefaultViteBundler({ appBuild })`
- `shouldPrefetch` 缺失时 → `false`
- `markdown.assets` 不为 `false` 且未显式配置 `aliasSupport` 时 → `'@-prefix'`（`images/a.png` 等按相对路径解析，`@` 开头仍按别名解析，保留用户其余 `markdown` / `assets` 配置）
- 不注入 favicon `head`（主题 `favicon` 负责，避免与主题重复注入 link）
- `plugins` 仅保留用户配置；启用 `appBuildLog` 时追加 `createVipAppBuildLogPlugin()`，`head` 追加 `buildTime` meta

第二参数：

```text
options.appBuildLog?: { version: string; buildTime?: string }
```

启用时：`createVipAppBuildTime`（`@142vip/vue/vite`）+ `createVipAppBuildLogPlugin`（客户端 `setupVipAppBuildLog` 从 `@142vip/vue/utils` 导入，**不**走主入口）。

另有：`resolveVipVuepressLocales`、`VipVuepressUserConfig`。

### 主题（`src/theme/`）

```text
getVipHopeTheme(userConfig?, behavior?): ThemeObject
```

- `theme/index.ts`：返回 `ThemeObject`（`name: '@142vip/vuepress'`、`extends: createUpstreamTheme(...)`，`plugins` 注册内置客户端修复，可选 `alias`）
- `theme/compat.ts`：`VIP_THEME_BEHAVIOR_DEFAULTS` 行为默认（`custom: true`、`compact: false`、`check: true`、`debug: false`、`checkVuePress: false`），`createUpstreamTheme` 负责与上游 `hopeTheme` 交互；用户行为选项逐项透传，上游新增字段自动生效
- 扩展参数 `VipVuepressThemeBehaviorOptions`：在 `ThemeBehaviorOptions` 基础上增加 `alias`、`clientFixes`（`boolean | { colorModeTransition?: boolean; searchStyle?: boolean }`，默认全部开启）、`mergeMode`（`'deep' | 'shallow'`，默认 `'deep'`）
- `VIP_THEME_BEHAVIOR_DEFAULTS`、`VipVuepressClientFixOptions`、`VipVuepressThemeBehaviorOptions`、`VipVuepressThemeMergeMode` 均由主入口导出
- `theme/options.ts` 默认补全：`author` → `OPEN_SOURCE_AUTHOR`；`docsDir` → `VUEPRESS_DEFAULT_DOCS_DIR`；`docsBranch` → `VIP_VUEPRESS_DEFAULT_DOCS_BRANCH`；`contributors` → `true`；`hostname` → `OPEN_SOURCE_ADDRESS.HOME_PAGE_DOMAIN_VIP`；`favicon` / `logo` → `/favicon.ico`
- 默认 `markdown.math.type: 'katex'`、`markdown.highlighter: { type: 'shiki', langs }`、`plugins.activeHeaderLinks: false`（避免滚动到底部时页面跳回顶部）
- 水印默认关闭：`baseThemePluginOptions.watermark = false`，使用方可通过 `getVipHopeTheme({ plugins: { watermark: { enabled: true, watermarkOptions: {...} } } })` 开启或自定义
- `blog` / `copyright` 等上游默认关闭的插件不在默认配置中开启
- `theme/merge.ts`：`resolveVipHopeThemeOptions` 递归合并普通对象（用户值优先；数组、基本值、`false` 整体替换）；`markdown.highlighter` 为判别联合，用户显式配置时整体替换

### 辅助函数（`src/helpers.ts`）

- `handleImportCodePath(pathArray, cwd?)`：Markdown 代码块路径别名替换

### 侧栏类型（`src/sidebar.ts`）

- 再导出 theme-hope 的 `SidebarArrayOptions` / `SidebarGroupOptions` / `SidebarItemOptions` / `SidebarLinkOptions` / `SidebarObjectOptions` / `SidebarOptions` / `SidebarStructureOptions`
- 兼容别名：`DocsSidebarLink` / `DocsSidebarGroup` / `DocsSidebarItem` / `DocsSidebarConfig`（等价于 theme-hope 对应类型）

### 插件（`src/plugins/`）

入口 `index.ts` 统一导出：

- `createVipAppBuildLogPlugin()` → `plugin-app-build-log.ts`；`clientConfigFile` 指向 `dist/client.mjs`；由 `defineVipVuepressConfig` 的 `appBuildLog` 启用
- `createVipColorModeTransitionPlugin()` → `plugin-color-mode-transition.ts`；`clientConfigFile` 指向 `dist/client-color-mode.mjs`；由 `getVipHopeTheme()` 随主题注册
  - theme-hope 的深色模式切换使用 View Transitions API，其 `animate()` 未设 `fill`，动画结束到伪元素树销毁之间旧主题快照会完整闪现一帧（浅色→深色表现为整页闪一下）
  - 补充 `fill: 'both'` 的客户端补丁 `src/client-color-mode.ts` 带标记防止热更新重复包装；同时收集本批次带 `pseudoElement` 的动画，在 `transition.finished` 时 `cancel()`，避免残留终态 `clip-path`（如 `::view-transition-old(root)` 停在 `circle(0px)`）作用到下一次切换导致旧快照整页不可见、页面发白
  - 深色→浅色时 theme-hope 在 `await transition.ready` 后才给 `::view-transition-new(root)` 挂 `clip-path` 扩散动画，而新快照处于顶层且未裁剪，等待挂载的空窗期会先整帧显示浅色页面、再播扩散动画；补丁包装 `document.startViewTransition`，仅在 `data-theme` 实际变化时给根元素挂 `.vip-vuepress-color-mode-view-transition`（`finished` 后移除），样式据此在动画挂载前把浅色新快照预裁剪为 `circle(0px)`，扩散由 WAAPI 动画接管，且不影响路由切换等其它 View Transition
  - 页面存在垂直滚动条时，根元素快照不包含原生滚动条，`data-theme` 切换瞬间滚动条会跳色；补丁在支持 View Transitions 时注入样式，在 `html:active-view-transition` 期间对根元素 `scrollbar-color` 做 400ms 线性过渡（与圆形扩散同步），并将后代重置为 `auto` 以避免影响嵌套滚动容器
  - View Transition 不会停止实时 DOM 的 CSS 过渡：`@vuepress/helper` normalize.css 的 `html, body` 背景过渡会让画布在快照透明区域下持续渐变（整页发灰/闪一下），组件 0.15s~0.3s 的颜色过渡会让新快照停在旧色、与导航栏等无过渡元素的切换时机错位；补丁在 `html:active-view-transition` 期间冻结 `body` 及后代的 `transition`（仅保留根元素滚动条过渡），让页面与导航栏在一帧内同步翻转
  - 不支持 View Transition（含 `prefers-reduced-motion: reduce`、主题 `pure` 模式）的直切降级路径，由 `MutationObserver` 监听 `data-theme` 并临时给根元素挂 `.vip-vuepress-color-mode-switching` 两帧禁用过渡，保证所有颜色同帧切换
  - 不拆分 `.vp-navbar` 独立快照组，导航栏与页面主体一起参与根快照的圆形扩散，保持整页切换动效一致
- `createVipSearchStylePlugin()` → `plugin-slim-search.ts`；`clientConfigFile` 指向 `dist/client-search.mjs`；由 `getVipHopeTheme()` 随主题注册
  - `@vuepress/search-helper` 的 `.vp-search-input` 已有 2px 强调色边框，theme-hope 全局 `:focus-visible` 又叠加 2px 外描边，输入时呈现双层边框；客户端注入样式仅对输入框取消 `outline`，保留组件自身边框
- `getVuepressDefaultViteBundler({ appBuild? })` → `plugin-vite-bundler.ts`；`ssr.noExternal` 含 `VIP_VUEPRESS_SSR_NO_EXTERNAL_PACKAGES`
- `VIP_VUEPRESS_SSR_NO_EXTERNAL_PACKAGES`：`(string | RegExp)[]`，覆盖 `@142vip/vue`、`@142vip/cdn`、`/^@vuepress\//`、`/^vuepress(?:-|$)/`、`vue-router`、`@vue/devtools-api`、`@vue/devtools-kit`
  - 原因：VuePress 生态辅助包常含 CSS / `@internal/*` 虚拟模块；`@vuepress/client` 依赖的 `vue-router`（5.x）与 devtools（8.x）若被 Node 外置，会从产物目录解析到工作区被 hoist 的旧版本导致启动报错
- `VuepressViteBundlerOptions`
- `createVipViteBuildPlugin({ chunkSizeWarningLimit? })` → `plugin-vite-build.ts`；`extendsBundlerOptions` 合并 Vite `chunkSizeWarningLimit`（默认 8192）与 `ssr.noExternal`
- `slimSearchCNLocals` → `plugin-slim-search.ts`（SlimSearch 中文文案）

### 导航栏与侧栏助手（`src/config.ts`）

- `defineVipNavbarConfig(options: NavbarOptions): NavbarOptions` → 调用 theme-hope `navbar`，作为导航栏配置的统一入口
- `defineVipSidebarConfig(options: SidebarOptions): SidebarOptions` → 调用 theme-hope `sidebar`，作为侧边栏配置的统一入口
- 设计目的：`@142vip/vuepress` 作为下游与 `vuepress-theme-hope` 之间的中间层，下游在配置与处理类型（`NavbarOptions`、`SidebarOptions` 等）时只需从本包导入，不过度依赖上游包；内部固定入口也便于日后统一拓展或替换上游实现

### 透传（`src/index.ts`）

- 值：`arraySidebar`、`hopeTheme`、`navbar`、`objectSidebar`、`sidebar`（来自 `vuepress-theme-hope`）
- 类型：`Author`、`AuthorInfo`、`AuthorName`、`NavbarComponent`、`NavbarGroupOptions`、`NavbarLayoutOptions`、`NavbarLinkOptions`、`NavbarOptions`、`PageInfoType`、`SidebarArrayOptions`、`SidebarGroupOptions`、`SidebarItemOptions`、`SidebarLinkOptions`、`SidebarObjectOptions`、`SidebarOptions`、`SidebarStructureOptions`、`ThemeBehaviorOptions`、`ThemeLocaleOptions`、`ThemeMarkdownOptions`、`ThemeOptions`、`ThemePluginsOptions`

## 配置

无独立运行时配置文件。自定义 / 多语言直接传 `locales`；包内不整表替换，也不覆盖用户已写字段。

依赖：`@142vip/open-source`、`@142vip/vue` `>=0.1.6-alpha.32`（需带 `./utils` 子路径）。

当前基线版本：`vuepress` `2.0.0-rc.33`、`vuepress-theme-hope` `2.0.0-rc.112`、`@vuepress/bundler-vite` `2.0.0-rc.33`、`@vuepress/*` 插件 `2.0.0-rc.144`。

> 已知上游提示：升级到 rc.33 后，浏览器控制台可能出现 `[plugin-active-header-links] The scrollBehavior router option is deprecated...`，来源于 theme-hope 生成配置对 `router.options.scrollBehavior` 的写入，属上游行为，不影响功能。
>
> 注意：`markdown` 存在两套作用域——VuePress 核心项（`importCode`、`headers`、`assets` 等）写在 `defineVipVuepressConfig({ markdown })`；theme-hope 增强项（`math`、`mermaid`、`tabs`、`highlighter` 等）写在 `getVipHopeTheme({ markdown })`。写错作用域时 theme-hope `check` 会给出提示。

## 破坏性变更与升级

从 `0.0.1-alpha.28` 及更早版本升级时：

1. `getVipHopeTheme` 返回 `ThemeObject`（`extends: hopeTheme(...)`），不再直接返回主题函数；再继承请用 `extends: getVipHopeTheme(...)`
2. 内置客户端修复改由 `getVipHopeTheme()` 注册；自定义 `theme` 需自行加入 `createVipColorModeTransitionPlugin()` / `createVipSearchStylePlugin()`
3. `defineVipVuepressConfig` 不再注入 favicon `head`；favicon 统一由主题 `favicon` 注入（默认 `/favicon.ico`），自定义图标写在 `getVipHopeTheme({ favicon })`
4. `defineVipVuepressConfig` 不修改入参，返回新对象
5. 主题默认行为变为 `compact: false`、`custom: true`、`check: true`、`checkVuePress: false`；废弃配置按下表迁移（过渡期可 `{ compact: true }`）
6. 嵌套对象改为递归合并；需禁用默认项写 `false`；`markdown.highlighter` 显式配置整体替换

### 上游配置迁移表

升级到 V2 标准配置后（`compact: false`），以下 theme-hope 旧配置不再生效：

| 旧配置 | 替代方案 |
| --- | --- |
| `hideSiteNameonMobile` / `fullScreen` / `wideBreakPoint` | `hideSiteNameOnMobile` / `fullscreen` / `pcBreakPoint` |
| `navbarIcon` / `sidebarIcon` | 已移除，使用 SCSS preset：`vuepress-theme-hope/presets/hide-navbar-icon.scss`、`hide-sidebar-icon.scss` |
| `blogger.roundAvatar` | 已移除，使用 `vuepress-theme-hope/presets/round-blogger-avatar.scss`（或 `squircle-blogger-avatar.scss`） |
| `sidebarDisplay` | 已移除 |
| `addThis` | 已移除 |
| `copyright: true` / 对象（复制版权） | `plugins.copyright`（页脚 `copyright: string \| false` 仍有效） |
| `blog.links` / `blog.perPage` / `blog.autoExcerpt` | `blog.medias` / `blog.articlePerPage` / `plugins.blog.excerptLength`（并启用 `plugins.blog: true`） |
| `footer.copyright` / `footer.display` / `footer.content` | `copyright` / `displayFooter` / `footer` |
| `headingDepth` / `headerDepth`（locale / frontmatter） | `toc.levels` |
| `encrypt.status` / 旧 `encrypt.global`（密码） | `encrypt.global`（boolean） / `encrypt.admin`（密码） |
| `iconAssets` / `iconPrefix` | `plugins.icon.assets` / `plugins.icon.prefix` |
| `plugins.linksCheck` | `markdown.linksCheck` |
| `plugins.markdownHint` | `markdown.alert` / `markdown.hint` |
| `plugins.markdownImage` | `markdown.figure` / `imgLazyload` / `imgMark` / `imgSize` / `obsidianImgSize` |
| `plugins.markdownMath` | `markdown.math` |
| `plugins.markdownTab` | `markdown.tabs` / `markdown.codeTabs` |
| `plugins.revealjs` | `markdown.revealjs` |
| `plugins.prismjs` / `plugins.shiki` | `markdown.highlighter: { type: 'prismjs' \| 'shiki', ... }` |
| `plugins.search` / `plugins.searchPro` | `plugins.slimsearch`（或 `plugins.orama`） |
| `plugins.mdEnhance` | `markdown` |

## 上游升级适配

为后续跟进 `vuepress-theme-hope` 版本，预留以下口子：

- 行为参数透传：`createUpstreamTheme` 将用户行为选项逐项合并后传给 `hopeTheme`，上游新增的行为字段不改代码即可使用
- `clientFixes`：`getVipHopeTheme(options, { clientFixes: false })` 或按项关闭，上游修复闪屏 / 搜索描边后可直接关掉内置补丁
- `mergeMode`：`'deep'`（默认）与 `'shallow'` 可切换，上游配置结构变化时可临时恢复顶层覆盖
- `check` / `compact` / `custom` 等行为参数可覆盖 `VIP_THEME_BEHAVIOR_DEFAULTS`
- 透传 `hopeTheme`：需要完全绕过包内默认项时，可直接用 `hopeTheme` 组装主题
- 默认关闭项显式声明：如水印 `watermark: false`，上游默认值调整时不会被动开启

上游升级检查顺序：

1. 升级 `vuepress-theme-hope`、`vuepress`、`@vuepress/*` 依赖
2. `pnpm typecheck`：类型报错会直接指出 `options.ts` / `merge.ts` 中已不存在的配置项
3. 检查 `src/theme/compat.ts`：行为默认值、`hopeTheme` 签名与返回类型
4. 检查 `src/theme/merge.ts`：`markdown.highlighter` 判别联合是否仍成立
5. 检查 `src/plugins/*` 客户端插件 API，以及 `src/index.ts` / `src/sidebar.ts` 中再导出的助手与类型名称
6. `cd apps/vuepress-demo && pnpm build`，并检查构建日志是否有 `check` 提示或废弃配置告警

## 最佳实践

- 单语言中文站：不必重复写 `locales` / `lang` / `theme`
- 导航栏 / 侧栏配置用 `defineVipNavbarConfig` / `defineVipSidebarConfig`，类型从 `@142vip/vuepress` 导入，不直接依赖 `vuepress-theme-hope`
- 需要控制台版本日志时传 `appBuildLog`
- Markdown 源码引入用 `handleImportCodePath`
- 主题配置只写差异项，包内会递归补全默认；不要手写 favicon `head`
- 需要水印时在 `plugins.watermark` 开启，不要改包内默认项
- 需要覆盖主题组件时，在 `getVipHopeTheme` 第二参数传 `alias`（或 `custom: true` 下使用 `@theme-hope/...` 别名）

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
