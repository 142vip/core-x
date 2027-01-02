# @142vip/vuepress

技术说明。不随 npm 发布。

配置入口从 `@142vip/utils/icons` 导出 `VipIcons`、`navLabel`、`iconSvg` 和 `iconDataUrl`。仅在构建端调用。导航和侧栏使用 `icon` 字段。离线扫描需要直接解析图标集，保留 `ri:*` 兼容已有配置。

## 定位

`@142vip/vuepress` 统一提供站点配置、阅读布局和交互。`getVipHopeTheme` 用 `ThemeObject.extends` 复用底层主题，站点只需声明差异项。

## 模块结构

```text
src/
├── index.ts            # 主入口：导出 config / helpers / plugins / sidebar / theme 与底层主题透传
├── constants.ts        # 默认文档目录、默认分支
├── config.ts           # defineVipVuepressConfig / resolveVipVuepressLocales
├── helpers.ts          # handleImportCodePath
├── sidebar.ts          # 侧栏类型导出（底层主题类型 + DocsSidebar* 兼容别名）
├── theme/
│   ├── index.ts        # getVipHopeTheme：继承主题、扩展参数、注册内置客户端插件
│   ├── compat.ts       # 上游主题适配层：行为默认值 + hopeTheme 调用
│   ├── options.ts      # baseThemeOptions / baseThemePluginOptions / resolveVipHopeThemeOptions（含闭源生产剪除）
│   ├── dock.ts         # 右下角 Dock 配置类型与解析（VIP 联系作者 / 专栏外链预设、内置图形枚举 VipVuepressDockGraphic，resolveDockOptions / collectDockIconNames）
│   └── merge.ts        # mergeThemeOptions：主题配置递归合并
├── client*.ts          # 客户端修复 / 增强入口（由 plugins 引用）
├── styles/             # 主题样式，在构建阶段按开关合并
│   ├── index.ts        # 生成站点入口 CSS
│   ├── blog.ts         # 文章摘要、标签、分类与分页
│   ├── motion.ts       # 统一动效时长与缓动变量（含 prefers-reduced-motion 降级）
│   ├── surface.ts      # 深浅配色、浮层阴影与悬浮按钮安全区
│   ├── navbar.ts       # 导航栏多级下拉、文字高亮、移动端多级菜单与菜单按钮 / 品牌名重绘
│   ├── search.ts       # 搜索触发按钮、输入建议和分组标题
│   ├── toc.ts          # 窄屏左下目录浮层与宽屏右侧常驻目录
│   ├── sidebar.ts      # 自建侧栏组件样式（分组展开动效、移动端直角抽屉与层级缩进）
│   ├── mobile-actions.ts # 窄屏左下悬浮操作组（侧边栏展开 / 收起、目录切换）
│   ├── pagenav.ts      # 上一页 / 下一页双列卡片
│   ├── home.ts         # 全尺寸首页 Hero 实心标题覆盖与移动端 / 平板首页 Hero 布局
│   ├── content.ts      # 更新日志时间线（Markdown 排版）与贡献者无序列表（超过 5 位折叠）
│   ├── dock.ts         # 右下角悬浮 Dock（联系面板、快捷链接、专栏、明暗切换和回顶）与隐藏上游重复外观入口
│   └── tooltip.ts      # 全局悬浮提示（balloon-css）样式
├── theme-components/   # 覆盖底层主题的组件（覆盖后上游 scss 不再加载，样式由 styles/ 自包含）
│   ├── NavbarDropdown.ts   # 递归多级下拉（替代 @theme-hope/components/navbar/NavbarDropdown）
│   ├── NavScreenMenu.ts    # 移动端多级折叠菜单（替代 @theme-hope/components/navbar/NavScreenMenu）
│   ├── SidebarLinks.ts     # 自建侧栏列表与分组（替代 @theme-hope/components/sidebar/SidebarLinks）
│   ├── SidebarGroup.ts     # 分组组件独立入口（替代 @theme-hope/components/sidebar/SidebarGroup）
│   ├── sidebar-utils.ts    # 侧栏激活态判定与叶子项渲染
│   ├── BlogInfoList.ts     # 文章、分类、标签与时间轴切换
│   ├── BlogTimeline.ts     # 归档页与侧栏共用的时间轴
│   ├── date.ts             # 文章日期与日志共用的日期格式
│   ├── DateInfo.ts         # 文章元信息中的日期
│   ├── PageMeta.ts         # 编辑入口、最近更新与分享，独立于日志开关
│   ├── GitChangelog.ts     # 日志摘要和提交明细
│   ├── GitContributors.ts  # 贡献者上下排列无序列表（超过 5 位折叠，支持 frontmatter.contributors，覆盖 plugin-git 全局 GitContributors）
│   ├── FloatingDock.ts     # 右下角悬浮 Dock（快捷链接 / 专栏外链 / 联系作者 / 外观切换 / 回到顶部）
│   ├── dock-graphics.ts    # Dock 功能按钮内置图形路径与平台品牌 SVG 图标数据
│   └── MobileActions.ts    # 窄屏左下悬浮操作组（侧边栏展开 / 收起与目录切换）
└── plugins/            # 插件与 bundler 封装（含 plugin-closed-source.ts 闭源正文脱敏）
```

## 继承与扩展维护

`shared/docs-theme/` 中的 `navigation.css`、`markdown.css`、`scrollbar.css` 分别对应 `enhance.navbar`、`enhance.content`、`enhance.scrollbar`。`mermaid.css` 随 `enhance.content` 加载，正文和预览共用节点与连线样式。`search.css` 随 `enhance.search` 加载，负责搜索面板、结果和快捷键。`VipGithubPins.vue`、`VipSelect.vue`、`VipContactQr.vue` 由两个包各自编译到 `dist/components/`，其中 `VipContactQr` 由 `VipContact` 异步加载。改公共样式后，同时构建两个包和示例站，核对导航选中、代码复制、容器与表格。

按功能定位维护入口：

| 扩展项 | 维护位置 | 说明 |
| --- | --- | --- |
| 主题默认配置 | `src/theme/options.ts` | 只写与上游默认不同的项；上游默认关闭的插件如需保持关闭可显式写 `false`（如 `watermark`）；图标默认 `icon.offline: true` 离线打包 |
| 主题配置合并 | `src/theme/merge.ts` | 普通对象递归合并、用户优先；`markdown.highlighter` 整体替换 |
| 上游主题适配 | `src/theme/compat.ts` | 上游行为默认值与 `hopeTheme` 调用统一入口；升级上游时优先检查此文件 |
| 主题继承与扩展参数 | `src/theme/index.ts` | 本包扩展 `alias` / `clientFixes` / `enhance` / `dock` / `closedSource` / `mergeMode`；其余行为选项原样透传 |
| 内置客户端修复 | `src/plugins/plugin-color-mode-transition.ts`、`src/plugins/plugin-slim-search.ts` | 随 `getVipHopeTheme()` 注册，不依赖站点配置 |
| 主题视觉增强 | `src/plugins/plugin-theme-enhance.ts`、`src/client-theme.ts`、`src/styles/*` | 随 `getVipHopeTheme()` 注册，`enhance` 开关按 `navbar` / `search` / `scrollbar` / `toc` / `sidebar` / `content` / `home` / `tooltip` 分组注入（`pagenav` 随 `content`、左下操作组随 `sidebar` 或 `toc`）；样式原文在 `src/styles/`，改动后需重新 `pnpm build` |
| 右下角 Dock | `src/theme/dock.ts`、`src/theme-components/FloatingDock.ts`、`src/theme-components/dock-graphics.ts`、`src/styles/dock.ts` | 由 `client-theme.ts` 注册为 `rootComponents`；`define` 注入 `__VIP_VUEPRESS_FLOATING_DOCK__`；`options.ts` 在启用时关闭上游 `backToTop` 并合并 Dock 图标扫描（仅 `dock.links`）；`contact` / `columns` 为 VIP 预设（默认全开） |
| 左下悬浮操作组 | `src/theme-components/MobileActions.ts`、`src/styles/mobile-actions.ts`、`src/client-theme.ts` | 窄屏侧边栏与目录入口；`client-theme.ts` 按 `sidebar` / `toc` 注册 `rootComponents` 并给 `html` 切换 `vip-mobile-actions-sidebar` / `vip-mobile-actions-toc` class |
| 导航栏组件覆盖 | `src/theme-components/{NavbarLinks,NavScreenLinks,NavbarDropdown,NavScreenMenu,navbar-utils}.ts`、`src/theme/index.ts` | `enhance.navbar` 开启时通过精确 alias 替换 `@theme-hope/components/navbar/*`；用户传入的 `alias` 优先 |
| 侧栏组件覆盖 | `src/theme-components/SidebarLinks.ts`、`src/theme-components/SidebarGroup.ts`、`src/theme-components/sidebar-utils.ts`、`src/theme/index.ts` | `enhance.sidebar` 开启时通过精确 alias 替换 `@theme-hope/components/sidebar/*`；样式自包含在 `styles/sidebar.ts` |
| 更新日志与贡献者 | `src/plugins/plugin-git-markdown.ts`、`src/theme-components/{DateInfo,GitChangelog,GitContributors}.ts`、`src/styles/content.ts` | `enhance.content` 开启时限制每篇文章的提交数量，并覆盖全局 `GitContributors` 为上下排列的无序列表（默认 5 位，超出折叠） |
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
- `brand: false` 不合并 `vipSiteDefaults`，关闭默认专栏和联系作者。显式入口优先；联系组件按 `__VIP_CONTACT__` 异步引入共享资源，普通站点不会打包二维码。
- 扩展参数 `VipVuepressThemeBehaviorOptions`：在 `ThemeBehaviorOptions` 基础上增加 `alias`、`clientFixes`（`boolean | { colorModeTransition?: boolean; searchStyle?: boolean }`，默认全部开启）、`enhance`（`boolean | { navbar?: boolean; search?: boolean; scrollbar?: boolean; toc?: boolean; sidebar?: boolean; content?: boolean; home?: boolean; tooltip?: boolean }`，默认全部开启）、`dock`（`boolean | VipVuepressDockOptions`，默认随 `enhance` 开启）、`closedSource`（`boolean`，默认关闭，生产构建剪除仓库 / 编辑此页 / 贡献者 / 更新日志 / 作者外链并注册闭源正文脱敏插件）、`mergeMode`（`'deep' | 'shallow'`，默认 `'deep'`）
- `VIP_THEME_BEHAVIOR_DEFAULTS`、`VipVuepressClientFixOptions`、`VipVuepressThemeEnhanceOptions`、`VipVuepressThemeBehaviorOptions`、`VipVuepressThemeMergeMode`、`VipVuepressDockOptions`、`VipVuepressDockLink`、`VipVuepressDockBehaviorOptions`、`VipVuepressDockColumn`、`VipVuepressDockGraphic`、`VipVuepressDockColumnsOptions`、`VipVuepressDockColumnsBehavior`、`VipVuepressDockPresetItem` 均由主入口导出
- 主题视觉增强：`enhance: false` 整体关闭，或按项关闭（如 `enhance: { search: false }`）；`navbar` 关闭时同时不覆盖导航栏组件，`sidebar` 关闭时不覆盖侧栏组件，`sidebar` / `toc` 任一开启即注册左下悬浮操作组，`content` 关闭时不再增强表格、日期、日志、贡献者和翻页链接
- Dock（`src/theme/dock.ts`）：`false` 关闭；`true` / 对象开启；`enhance: false` 且未传 `dock` 时默认关闭；`resolveDockOptions` 归一化 `links` / `contact` / `columns` / `appearance` / `backToTop` / `backToTopThreshold`（默认 320）；`contact` 默认开启（`VipContact` 展示本地二维码，`VIP_DOCK_CONTACT_ITEMS` 提供平台主页；只在构建端解析地址，避免将仓库地址常量表带到客户端），`columns` 支持 `boolean | { vip?: boolean; exam408?: boolean; code?: boolean }`（未指定项默认开启，仅显式 `false` 隐藏；`VipVuepressDockColumn` 枚举标识 `vip` / `exam408` / `code`）；`VipVuepressDockGraphic` 枚举标识预设项的内置图形（`wechat` / `mail` / `vip` / `exam408` / `code` / `github` / `gitee` / `juejin` / `bilibili` / `csdn`）
- `theme/options.ts` 默认补全：`author` → `OPEN_SOURCE_AUTHOR`；`docsDir` → `VUEPRESS_DEFAULT_DOCS_DIR`；`docsBranch` → `VIP_VUEPRESS_DEFAULT_DOCS_BRANCH`；`contributors` → `'content'`（正文末尾二级标题区块，不在页脚元信息重复；`resolveVipHopeThemeOptions` 将用户显式 `contributors: true` 归一化为 `'content'`，`false` / `'meta'` 保持原语义）；`git.locales['/'].viewChangelog` → `'查看日志'`（局部覆盖，保留用户其它 `git` 配置）；`hostname` → `OPEN_SOURCE_ADDRESS.HOME_PAGE_DOMAIN_VIP`；`favicon` / `logo` → `/favicon.ico`
- 默认 `markdown.math.type: 'katex'`、`markdown.highlighter: { type: 'shiki', langs }`、`plugins.activeHeaderLinks: false`（避免滚动到底部时页面跳回顶部）
- 图标默认离线打包：`baseThemePluginOptions.icon = { offline: true }`，把导航栏 / 侧栏 / 首页 features / frontmatter 与 markdown 中实际使用的 Iconify 图标内联进构建产物，不依赖运行时 CDN / Iconify API；依赖包内声明的 `iconify-icon` 与 `@iconify-json/ri`、`@iconify-json/lucide`，站点若使用其它前缀需自行安装 `@iconify-json/<prefix>`（缺失时构建报错）；可传 `plugins: { icon: { offline: false } }` 恢复上游运行时加载
- Dock 接管与图标合并：`resolveVipHopeThemeOptions` 在 `dockOptions != null` 且用户未显式配置 `plugins.backToTop` 时关闭上游 `backToTop`（上游运行时支持但插件检查清单漏登记该键，这里用不可枚举属性避免构建告警）；同时把 `collectDockIconNames` 收集的图标（仅自定义 `dock.links` 中带前缀的 `icon`；VIP 预设改用内置图形与品牌 SVG，不再经过 Iconify 扫描）追加到 `plugins.icon.scan.scanner`，保证离线打包时被内联；两者都先克隆 `plugins`，避免污染共享默认配置
- 水印默认关闭：`baseThemePluginOptions.watermark = false`，使用方可通过 `getVipHopeTheme({ plugins: { watermark: { enabled: true, watermarkOptions: {...} } } })` 开启或自定义
- `blog` / `copyright` 等上游默认关闭的插件不在默认配置中开启
- `theme/merge.ts`：`mergeThemeOptions` 递归合并普通对象（用户值优先；数组、基本值、`false` 整体替换）；`markdown.highlighter` 为判别联合，用户显式配置时整体替换

### 站点热更新

- `vuepress dev` 默认开启主题的 `hotReload`。已启用的博客和本地搜索分别以 `plugins.blog.hotReload`、`plugins.slimsearch.hotReload` 为准，未设置则跟随主题。生产构建不启用开发监听。
- VuePress rc.33 直接加载 Markdown。自动侧栏通过 `onPageUpdated` 处理页面增删和修改，沿用主题的目录范围、分组与排序。手写侧栏无需重新计算。
- `pnpm --dir apps/vuepress-demo test:dev` 用一个临时站点验证开发预览。修改包本身的 Node 端代码时，仍需按下文的本地联调步骤重建包并重启站点。

### 业务组件与图表

- `business.confirmExternal` 通过主题增强插件注入，默认关闭。`theme-components/Business.ts` 使用原生对话框和浏览器解析的地址，确认按钮保留原链接的打开方式，取消不离开当前页。
- 正文和 Dock 共用 `VipContact`。图片取自 `@142vip/vue/constants`，两套文档主题共用 `shared/docs-theme/VipContactQr.vue`。切换 `html[data-theme="dark"]` 后核对头像颜色与四周码点。
- `business.sponsors` 仅接收公开展示信息，由 `VipSponsors` 决定位置，支持网格和 `compact` 横排。`VipAd` 按 `placement` 读取 `business.ads`，未配置的版位不渲染。广告与赞助位共享链接校验和渲染，打印时均隐藏。
- `styles/business.ts` 与 Dock 开关独立。`styles/content.ts` 管理图片查看器、图表、表格、提示和公式。「查看日志」入口靠右，提交摘要保留一行。
- `markdown.echarts`、`markdown.mermaid` 和 `markdown.mark` 默认开启。图表在客户端按需渲染，切换明暗模式时更新 ECharts 实例和 Mermaid 主题。`applyVipMarkdownEnhance` 只在注册了 Mermaid 渲染器时将 `mmd` 围栏改写为 `mermaid`。
- `client-theme.ts` 仅在正文增强开启且图表插件已注册 `Mermaid` 时注册 `VipMermaid`。传入 `source` 原文，由 `encodeData` 转为插件的 `code`，不另建渲染器。动态示例与页面源码共用 `CacheSequence.vue`。
- 两端共用 `shared/docs-theme/VipDiagram.vue`，`mermaid-engine.ts` 串行初始化和渲染，`mermaid-viewport.ts` 处理缩放、平移与适应画布。右上角的全屏按钮用 `Teleport defer` 移动原 SVG，等当前页面挂载完成再定位弹窗。只刷新页面无法覆盖站内跳转时的挂载时序，回归时必须从导航栏进入图表页。换色使用 CSS 变量；切换明暗模式会重绘，但保留视野。
- `mermaid-layout.ts` 根据已渲染的节点和边排布从左向右的思维导图，遇到无法识别的结构保留原布局。柱宽上限为 32 个 SVG 单位，横向柱图按高度限宽。思维导图多行标签左对齐。流程图沿 Dagre 的通道走圆角折线，`mermaid-route.ts` 负责错开汇入点和安排外侧回路。自环、缺少路径数据和不支持的节点保留原线。升级 Mermaid 时复查矩形、菱形、圆柱、双分支及带文字的回路。
- 两个 Demo 的「Mermaid 图表示例」共用 `shared/docs-examples/mermaid.md`。每张图只写一次围栏，示例站在 Markdown 分块前生成折叠源码。新增图表后，同步核对 `verify-mermaid.mjs` 和 `verify-browser.mjs` 的图表数量，并在两站切换明暗模式，检查坐标轴、图例和中文标签。
- 开发模式下，`extendsBundlerOptions` 以 `@142vip/vuepress > mermaid` 预构建本包的依赖。工作区同时使用多个版本时，直接写 `mermaid` 可能命中根目录的其他版本。若仅开发预览报 dayjs 缺少默认导出，先检查 Vite 缓存的 `deps/_metadata.json`，再重启预览验证。

### 辅助函数（`src/helpers.ts`）

- `handleImportCodePath(pathArray, cwd?)`：Markdown 代码块路径别名替换

### 侧栏类型（`src/sidebar.ts`）

- 再导出底层主题的 `SidebarArrayOptions` / `SidebarGroupOptions` / `SidebarItemOptions` / `SidebarLinkOptions` / `SidebarObjectOptions` / `SidebarOptions` / `SidebarStructureOptions`
- 兼容别名：`DocsSidebarLink` / `DocsSidebarGroup` / `DocsSidebarItem` / `DocsSidebarConfig`（等价于底层主题对应类型）

### 插件（`src/plugins/`）

入口 `index.ts` 统一导出：

- `createVipAppBuildLogPlugin()` → `plugin-app-build-log.ts`；`clientConfigFile` 指向 `dist/client.mjs`；由 `defineVipVuepressConfig` 的 `appBuildLog` 启用
- `createVipColorModeTransitionPlugin()` → `plugin-color-mode-transition.ts`；`clientConfigFile` 指向 `dist/client-color-mode.mjs`；由 `getVipHopeTheme()` 随主题注册
  - 底层主题的深色模式切换使用 View Transitions API，其 `animate()` 未设 `fill`，动画结束到伪元素树销毁之间旧主题快照会完整闪现一帧（浅色→深色表现为整页闪一下）
  - 补充 `fill: 'both'` 的客户端补丁 `src/client-color-mode.ts` 带标记防止热更新重复包装；同时收集本批次带 `pseudoElement` 的动画，在 `transition.finished` 时 `cancel()`，避免残留终态 `clip-path`（如 `::view-transition-old(root)` 停在 `circle(0px)`）作用到下一次切换导致旧快照整页不可见、页面发白
  - 深色→浅色时底层主题在 `await transition.ready` 后才给 `::view-transition-new(root)` 挂 `clip-path` 扩散动画，而新快照处于顶层且未裁剪，等待挂载的空窗期会先整帧显示浅色页面、再播扩散动画；补丁包装 `document.startViewTransition`，仅在 `data-theme` 实际变化时给根元素挂 `.vip-vuepress-color-mode-view-transition`（`finished` 后移除），样式据此在动画挂载前把浅色新快照预裁剪为 `circle(0px)`，扩散由 WAAPI 动画接管，且不影响路由切换等其它 View Transition
  - 页面存在垂直滚动条时，根元素快照不包含原生滚动条，`data-theme` 切换瞬间滚动条会跳色；补丁在支持 View Transitions 时注入样式，在 `html:active-view-transition` 期间对根元素 `scrollbar-color` 做 400ms 线性过渡（与圆形扩散同步），并将后代重置为 `auto` 以避免影响嵌套滚动容器
  - View Transition 不会停止实时 DOM 的 CSS 过渡：`@vuepress/helper` normalize.css 的 `html, body` 背景过渡会让画布在快照透明区域下持续渐变（整页发灰/闪一下），组件 0.15s~0.3s 的颜色过渡会让新快照停在旧色、与导航栏等无过渡元素的切换时机错位；补丁在 `html:active-view-transition` 期间冻结 `body` 及后代的 `transition`（仅保留根元素滚动条过渡），让页面与导航栏在一帧内同步翻转
  - 不支持 View Transition（含 `prefers-reduced-motion: reduce`、主题 `pure` 模式）的直切降级路径，由 `MutationObserver` 监听 `data-theme` 并临时给根元素挂 `.vip-vuepress-color-mode-switching` 两帧禁用过渡，保证所有颜色同帧切换
  - 不拆分 `.vp-navbar` 独立快照组，导航栏与页面主体一起参与根快照的圆形扩散，保持整页切换动效一致
- `createVipClosedSourcePlugin()` → `plugin-closed-source.ts`；仅 `closedSource: true` 且 `NODE_ENV=production` 时随主题注册；在 markdown-it core ruler 的 `inline` 之后剥离 GitHub 链接的 `<a>` 外壳（保留文本，142vip 与 mmdapl 的 HTTPS 账号主页除外），并清理 `text` / `code_inline` 中裸露的 GitHub URL；非全局判定正则与全局替换正则分开使用，避免 `lastIndex` 状态问题
- `createVipSearchStylePlugin()` → `plugin-slim-search.ts`；`clientConfigFile` 指向 `dist/client-search.mjs`；由 `getVipHopeTheme()` 随主题注册
  - `@vuepress/search-helper` 的 `.vp-search-input` 已有 2px 强调色边框，底层主题全局 `:focus-visible` 又叠加 2px 外描边，输入时呈现双层边框；客户端注入样式仅对输入框取消 `outline`，保留组件自身边框
- `createVipGitMarkdownPlugin()` 在 Git 插件生成页面记录后，保留当前文章最近 10 条提交。复用插件清洗过的行内 Markdown 和链接，不再单独读取全仓历史。
- `createVipThemeEnhancePlugin(flags, dockOptions?, business?, brand?)` 在 `clientConfigFile` 中写入 `vip-theme/config.js`，导入同目录的 `theme.css` 并转出 `dist/client-theme.mjs` 的默认配置；由 `getVipHopeTheme()` 随主题注册
  - 通过 `define` 把 `flags` 注入客户端常量 `__VIP_VUEPRESS_THEME_ENHANCE__`、把 Dock 解析结果注入 `__VIP_VUEPRESS_FLOATING_DOCK__`，`client-theme.ts` 在 `enhance()` 中给根元素切换 `vip-mobile-actions-sidebar` / `vip-mobile-actions-toc` class；`rootComponents` 按开关动态挂载 `VipFloatingDock` 与 `VipMobileActions`
  - `content` 开启时通过别名替换 `@vuepress/plugin-git` 的 `client/components/GitChangelog.js` 和 `GitContributors.js` 入口。客户端仅补齐尚未注册的组件。两处日期渲染共用 `date.ts`，避免从日志组件反向加载整个主题。
  - 样式来源：`src/styles/` 按功能拆分。`motion.ts` 处理时长、缓动和减少动态效果偏好，`surface.ts` 管理主题色、悬浮位置与底部安全区。
  - 悬浮提示文案清理：底层主题页面元信息会在 `aria-label` 末尾拼装饰 emoji（如 `写作日期📅`、`作者🖊`）；`client-theme.ts` 在 `enhance.tooltip` 开启时用 `MutationObserver` 持续清理 `[data-balloon-pos]` 元素的末尾 emoji（正则 `[\uFE0F\u200D\p{Extended_Pictographic}]+$`），仅在文案变化时写回避免循环；补充 `.page-info` 提示目标为默认光标而非手型
  - 组件覆盖：`enhance.navbar` 开启时，`getVipHopeTheme()` 在主题 `alias` 中精确替换 `@theme-hope/components/navbar/` 下的 `NavbarLinks`、`NavScreenLinks`、`NavbarDropdown` 与 `NavScreenMenu`；`enhance.sidebar` 开启时精确替换 `@theme-hope/components/sidebar/SidebarLinks` 与 `SidebarGroup`（用户 `alias` 优先）；产物位于 `dist/theme-components/`，`build.config.ts` 的 entries 需包含对应入口文件
  - 导航栏多级配置：`defineVipNavbarConfig([{ text, children: [{ text, link }, { text, children: [...] }] }])`，桌面点击栏目后按配置顺序展示链接和分类，点箭头展开子菜单，空间不足时在原列表展开，移动端初始只显示一级，点击后逐级展开；选中态用主题色和字重，不用底部下划线
  - 滚动条：WebKit 使用透明轨道，纵向 4px、横向 3px。代码块的横轨两端各留 4px，滑块可见高度 4px，拖动区 10px。滑块保留原生比例，悬停时只改变颜色。支持伪元素时保持 `scrollbar-width` 与 `scrollbar-color` 为 `auto`，其他浏览器用 `thin`。
  - 普通 Shiki 围栏只在首行预留复制按钮的宽度。代码组由 VuePress 处理选择和复制，`code-tabs.ts` 记录切换前的选中线位置，`markdown.css` 控制滑动和淡入。开启「减少动态效果」时直接切换。
  - 目录：`metaLocales.toc` 默认「目录」。`toc.ts` 在 1280px 以下使用左下角浮层，宽屏在正文右侧常驻。
  - 更新日志与贡献者：`GitChangelog.ts` 复用 `useChangelog`、`useGitLocale` 与 `VPHeader`，与 `DateInfo.ts` 共用北京时间 `YYYY-MM-DD` 格式。每页最多显示 10 条，窄屏保留日期和编号，过长的摘要以省略号结尾。贡献者由 `GitContributors.ts` 渲染为上下排列的 `ul.vp-contributors > li.vp-contributor` 无序列表且不带链接（`display: block` 覆盖上游 flex 横向布局），默认最多展示 5 位，超出时在列表下方追加「展开全部（N 位）」/「收起」按钮并在路由切换后重置折叠状态；支持 frontmatter `contributors: [{ name, email?, avatar? }]` 显式指定（无提交历史的页面与演示页可用），`contributors: false` 隐藏区块；依赖 plugin-git 的 DOM 类名（`.vp-changelog-header`、`.vp-changelog-menu-icon`、`.vp-changelog-list`、`.vp-changelog-item-commit`、`.vp-changelog-message`、`.vp-changelog-hash`、`.vp-changelog-tag`、`.vp-contributors`、`.vp-contributor-avatar`、`.vp-contributor-name`）与全局组件名 `GitContributors`，升级 `@vuepress/plugin-git` 时需核对
  - 正文：`content.ts` 区分行内代码、代码块与代码组。引用只留左边线，表头默认无底色，行间用横线分隔；宽表格与代码块独立滚动。普通围栏的语言名和复制按钮共用右上角；触屏直接显示复制按钮。表格容器支持键盘聚焦，`--vip-table-head` 和 `--vip-table-hover` 可定制颜色。链接悬停不用下划线，键盘焦点可见。
  - 侧栏：`SidebarLinks.ts` 在挂载后监听 `max-width: 719px`。桌面隐藏整栏折叠按钮，直接渲染所有分组，手机按 `collapsible` / `expanded` 控制开合，进入子页时展开当前组。
  - 配色：`.vuepress/styles/config.scss` 中的 `$theme-color` 为单个色值时不生成调色盘，为列表时提供选色菜单。JSC 与 408 用单色，演示站保留多色。二维码的码点随明暗模式切换，中心图标保留原色。
  - Dock：`FloatingDock.ts` 按 `links`、`columns`、`contact`、外观、回顶排序。宽度 < 1280px 或高度 ≤ 520px 时横排，多个快捷入口合并，单入口直达。`plugin-theme-enhance.ts` 在 `extendsPage` 中从渲染后的 Markdown 识别 `<VipContact />`，设置 `page.data.vipInlineContact`。Dock 根据当前页标记隐藏重复入口，不依赖首页路径或浏览器测量。JSC、408 传 `{ dock: { columns: false } }`，demo 保留专栏以验证站点 Logo 和链接。
  - 首页 Hero：`home.ts` 控制实色标题、插图和小屏排版。`flags.home` 开启时加载 `shared/docs-theme/hero-actions.css`，按按钮的图标和文字总宽度换行，不给小屏按钮分配固定列宽。
  - 导航栏与移动端：`navbar.ts` 桌面高度 `3.875rem`、移动端 `3.25rem`，收窄 `.vp-navbar-start` / `.vp-nav-center` / `.vp-nav-end` 间距与侧栏按钮外边距；`max-width: 959px` 调整三段式弹性布局并在 Logo 右侧展示 `.vp-site-name`（覆盖上游 `hide-in-pad`），左上角仅保留 Logo 与站点名；`719px` 以下重绘 `.vp-toggle-navbar-button`（右侧三横线 ↔ X），旧 `.vp-toggle-sidebar-button` 在启用操作组（`html.vip-mobile-actions-sidebar`）时由 `styles/mobile-actions.ts` 隐藏，由左下悬浮操作组接管
  - `MobileActions.ts` 通过现有侧栏和目录按钮同步状态。手机两组工具共用底栏，打开抽屉、导航或搜索时隐藏。
  - 上一页 / 下一页（`styles/pagenav.ts`）：`nav.vp-page-nav > a.auto-link.prev/.next` 改为等宽双列卡片，悬停轻浮并切换强调色描边、箭头统一重绘为线条 chevron 并随方向滑动，`focus-visible` 显示外描边，仅剩一项时占满整行且左对齐；`<= 959.98px` 与 `<= 419.98px` 收敛间距与内边距
- `getVuepressDefaultViteBundler({ appBuild? })` → `plugin-vite-bundler.ts`；`ssr.noExternal` 含 `VIP_VUEPRESS_SSR_NO_EXTERNAL_PACKAGES`
- `VIP_VUEPRESS_SSR_NO_EXTERNAL_PACKAGES`：`(string | RegExp)[]`，覆盖 `@142vip/vue`、`@142vip/cdn`、`/^@vuepress\//`、`/^vuepress(?:-|$)/`、`vue-router`、`@vue/devtools-api`、`@vue/devtools-kit`
  - 原因：VuePress 生态辅助包常含 CSS / `@internal/*` 虚拟模块；`@vuepress/client` 依赖的 `vue-router`（5.x）与 devtools（8.x）若被 Node 外置，会从产物目录解析到工作区被 hoist 的旧版本导致启动报错
- `VuepressViteBundlerOptions`
- `createVipViteBuildPlugin({ chunkSizeWarningLimit? })` → `plugin-vite-build.ts`；`extendsBundlerOptions` 合并 Vite `chunkSizeWarningLimit`（默认 8192）与 `ssr.noExternal`
- `slimSearchCNLocals` → `plugin-slim-search.ts`（SlimSearch 中文文案）

### 导航栏与侧栏助手（`src/config.ts`）

- `defineVipNavbarConfig(options: NavbarOptions): NavbarOptions` → 调用底层主题 `navbar`，作为导航栏配置的统一入口
- `defineVipSidebarConfig(options: SidebarOptions): SidebarOptions` → 调用底层主题 `sidebar`，作为侧边栏配置的统一入口
- 设计目的：`@142vip/vuepress` 作为下游与 `vuepress-theme-hope` 之间的中间层，下游在配置与处理类型（`NavbarOptions`、`SidebarOptions` 等）时只需从本包导入，不过度依赖上游包；内部固定入口也便于日后统一拓展或替换上游实现

### 透传（`src/index.ts`）

- 值：`arraySidebar`、`hopeTheme`、`navbar`、`objectSidebar`、`sidebar`（来自 `vuepress-theme-hope`）
- 类型：`Author`、`AuthorInfo`、`AuthorName`、`NavbarComponent`、`NavbarGroupOptions`、`NavbarLayoutOptions`、`NavbarLinkOptions`、`NavbarOptions`、`PageInfoType`、`SidebarArrayOptions`、`SidebarGroupOptions`、`SidebarItemOptions`、`SidebarLinkOptions`、`SidebarObjectOptions`、`SidebarOptions`、`SidebarStructureOptions`、`ThemeBehaviorOptions`、`ThemeLocaleOptions`、`ThemeMarkdownOptions`、`ThemeOptions`、`ThemePluginsOptions`

## 配置

无独立运行时配置文件。自定义 / 多语言直接传 `locales`；包内不整表替换，也不覆盖用户已写字段。

依赖：`@142vip/open-source`、`@142vip/vue` `>=0.1.6-alpha.38`（需带 `./utils`、`./constants` 子路径）；更新日志 Markdown 渲染使用 `markdown-it`；图标离线打包使用 `iconify-icon`、`@iconify-json/ri`、`@iconify-json/lucide`（均声明在 `dependencies`，依赖工作区 / 下游 `.npmrc` 的 hoist 解析；离线扫描从插件路径向上查找 icon set 模块）。

当前基线版本：`vuepress` `2.0.0-rc.33`、`vuepress-theme-hope` `2.0.0-rc.112`、`@vuepress/bundler-vite` `2.0.0-rc.33`、`@vuepress/*` 插件 `2.0.0-rc.144`。

> 已知上游提示：升级到 rc.33 后，浏览器控制台可能出现 `[plugin-active-header-links] The scrollBehavior router option is deprecated...`，来源于底层主题生成配置对 `router.options.scrollBehavior` 的写入，属上游行为，不影响功能。
>
> 注意：`markdown` 存在两套作用域——VuePress 核心项（`importCode`、`headers`、`assets` 等）写在 `defineVipVuepressConfig({ markdown })`；底层主题增强项（`math`、`mermaid`、`tabs`、`highlighter` 等）写在 `getVipHopeTheme({ markdown })`。写错作用域时底层主题 `check` 会给出提示。

## 破坏性变更与升级

从 `0.0.1-alpha.28` 及更早版本升级时：

1. `getVipHopeTheme` 返回 `ThemeObject`（`extends: hopeTheme(...)`），不再直接返回主题函数；再继承请用 `extends: getVipHopeTheme(...)`
2. 内置客户端修复改由 `getVipHopeTheme()` 注册；自定义 `theme` 需自行加入 `createVipColorModeTransitionPlugin()` / `createVipSearchStylePlugin()`
3. `defineVipVuepressConfig` 不再注入 favicon `head`；favicon 统一由主题 `favicon` 注入（默认 `/favicon.ico`），自定义图标写在 `getVipHopeTheme({ favicon })`
4. `defineVipVuepressConfig` 不修改入参，返回新对象
5. 主题默认行为变为 `compact: false`、`custom: true`、`check: true`、`checkVuePress: false`；废弃配置按下表迁移（过渡期可 `{ compact: true }`）
6. 嵌套对象改为递归合并；需禁用默认项写 `false`；`markdown.highlighter` 显式配置整体替换

### 上游配置迁移表

升级到 V2 标准配置后（`compact: false`），以下底层主题旧配置不再生效：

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
6. 核对主题视觉增强（升级改动面最大的一处）：
   - 组件覆盖：`src/theme-components/NavbarDropdown.ts` / `NavScreenMenu.ts` 依赖上游 navbar 配置结构（`children`）、`AutoLinkConfig` 字段（`exact` / `activeMatch` / `rel` / `target` / `ariaLabel`）、全局 `VPIcon` 组件与 `useRoute` / `onContentUpdated`；上游组件 props / DOM 类名变化时需同步调整
   - 样式自包含：覆盖 `NavbarDropdown` / `NavScreenMenu` 后上游 `navbar-dropdown.scss` / `nav-screen-menu.scss` 不再加载，`src/styles/navbar.ts` 必须继续自包含基础样式；重点核对上游类名 `.vp-navbar`、`.vp-nav-item`、`.vp-nav-links`、`.vp-dropdown*`、`.vp-nav-screen*`、`.nav-screen-links`、`.navbar-links-item`
   - 搜索与移动端断点：`src/styles/search.ts` 依赖 `@vuepress/search-helper` 的 `.vp-search-*` 类名。`shared/docs-theme/search.css` 在宽度不超过 767px 或高度不超过 480px 时使用全屏面板
   - 悬浮提示：`src/styles/tooltip.ts` 依赖 `balloon-css@1.2` 的 `[aria-label][data-balloon-pos]`、`:before` / `:after` 伪元素与 `--balloon-*` 变量；`client-theme.ts` 的 emoji 清理依赖底层主题页面元信息把装饰 emoji 拼在 `aria-label` 末尾的约定，升级时需核对（主题 `pure: true` 时本就不输出 balloon 属性，清理逻辑自动无副作用）；若 `balloon-css` 规则权重变化导致覆盖失效，可改用 `html body ...` 提升特异性
   - 图标离线打包：`options.ts` 依赖底层主题 `getIconPlugin` 透传的 `plugins.icon.offline` 与 `getThemeIcons` 递归扫描 locale 中所有 `icon` 字段；升级时核对 `offline` 选项类型、扫描范围以及 iconify 依赖名称（`iconify-icon`、`@iconify-json/<prefix>`）是否变化；站点新增图标集前缀时要同步补依赖，否则构建会报缺少 icon set；Dock 通过包装 `plugins.icon.scan.scanner` 追加 `collectDockIconNames` 收集的 `dock.links` 自定义链接图标，升级时核对 `IconScanner` 返回类型仍为图标名数组
   - Dock、左下操作组与侧栏：`FloatingDock.ts` 依赖底层主题配色存储键 `vuepress-theme-hope-scheme`、根元素 `data-theme`、上游外观入口选择器（`button.vp-color-mode-switch`、`.vp-appearance-dropdown`、`.vp-nav-screen .vp-appearance-wrapper`）与 `backToTop` 插件开关；`MobileActions.ts` 与 `styles/toc.ts` / `styles/mobile-actions.ts` 依赖 `.vp-toggle-sidebar-button`、`#sidebar`、`#toc`、`#toc-content`、`.vp-toc-wrapper.open`、`.vp-toc-toggle`、`.theme-container.sidebar-open` / `.no-sidebar` / `.sidebar-collapsed`、`.toggle-sidebar-wrapper`；`SidebarLinks.ts` 依赖 `@theme-hope/components/sidebar/SidebarLinks` / `SidebarGroup` 别名与 `AutoLink` / `VPIcon`；升级时核对别名 key、外观 DOM 结构、TOC 与侧栏类名以及 `plugins.backToTop` 是否已纳入上游插件检查清单（若已登记可改回普通赋值）
   - 构建产物：`dist/theme-components/` 目录层级由 unbuild 嵌套入口输出决定；调整 `build.config.ts` entries 后需确认 alias 路径仍指向正确文件（`SidebarLinks` / `SidebarGroup` 有独立入口）
   - 滚动条优先级：核对 color-mode 补丁是否仍有 `html * { scrollbar-color: auto }`；若移除或改写，`shared/docs-theme/scrollbar.css` 的 `html` 前缀与 `client-color-mode.ts` 中的滚动条变量仍应保持生效
7. `cd apps/vuepress-demo && pnpm build`，并检查构建日志是否有 `check` 提示或废弃配置告警；必要时在浏览器实测导航栏多级下拉、搜索弹窗、滚动条、移动端菜单、移动端直角侧栏抽屉与上下级层级、左下悬浮操作组与目录浮层、更新日志折叠展开、贡献者上下排列与 5 位折叠 / 展开、上一页 / 下一页、Dock 联系作者二维码面板 / 专栏外链扇形与置底的回到顶部（`getVipHopeTheme(options, { enhance: false })` 可用于对比上游原始表现）

## 最佳实践

- 单语言中文站：不必重复写 `locales` / `lang` / `theme`
- 导航栏 / 侧栏配置用 `defineVipNavbarConfig` / `defineVipSidebarConfig`，类型从 `@142vip/vuepress` 导入，不直接依赖 `vuepress-theme-hope`
- 需要控制台版本日志时传 `appBuildLog`
- Markdown 源码引入用 `handleImportCodePath`
- 主题配置只写差异项，包内会递归补全默认项；不要手写 favicon `head`
- 需要水印时在 `plugins.watermark` 开启，不要改包内默认项
- 需要覆盖主题组件时，在 `getVipHopeTheme` 第二参数传 `alias`（或 `custom: true` 下使用 `@theme-hope/...` 别名）；包内增强的导航栏覆盖同样走 `alias`，用户传入的 `alias` 优先
- 桌面和手机共用导航匹配结果：先选当前页，再看 `activeMatch`，最后取最长的目录前缀。悬停和展开不修改选中项。
- 正文表格：`getVipHopeTheme` 的第二个参数接受 `table`。`shared/docs-theme/markdown-table.ts` 解析前一行的 `<!-- vip-table border stripe compact header no-hover -->`，只影响紧随其后的表格。关闭 `enhance.content` 后不添加滚动区。
- `table` 可设置 `size`、`align`、`stickyHeader`、`fixedFirst` 和 `nowrap`。单表可写 `<!-- vip-table size=small sticky-header fixed-first -->`；列对齐以 Markdown 冒号为准。打印时取消固定和高度限制。
- `VipTable` 与 Markdown 共用 `shared/docs-theme/markdown-table.ts` 和 `markdown.css`，支持三态排序、列宽、单元格插槽及空状态。`searchable` 默认关闭，开启后对已配置的列先筛选再排序。列配置 `markdown: true` 时，字符串按行内 Markdown 渲染，不解析图片或原始 HTML。`#cell-列名` 插槽优先。在正文增强开启时按需注册。两个 Demo 复用 `shared/docs-examples/table.md`，交互检查见 `verify-browser.mjs`。
- 导航栏多级菜单直接使用 `children` 嵌套，无需额外配置；不需要包内增强样式时传 `enhance: false` 或按项关闭
- 右下角快捷入口（如主题源码）放到 `getVipHopeTheme(theme, { dock: { links: [...] } })`，不要占首页 Hero 操作按钮；窄屏下按钮会按可用空间换行
- 联系作者与专栏外链（142vip 官网 / 408 / JSC）为 Dock 默认预设，下游零配置即可使用；按需用 `dock.contact` 与 `dock.columns` 关闭或逐项开关，不必自写链接
- 更新日志由提交首行自动渲染，无需额外配置；点击日志头部展开或收起；贡献者默认按上下排列的无序列表展示在正文末尾，超过 5 位时折叠，可在页面 frontmatter 用 `contributors: [{ name, email?, avatar? }]` 指定列表、用 `contributors: false` 隐藏区块

## 本地联调（下游项目使用源码）

`408CSFamily`、`JavaScriptCollection` 等下游站点的 `package.json` 与锁文件始终声明 npm 版本（生产构建、Docker、CI 仍从 npm 安装对应发布包），本地开发通过 pnpm 全局软链把 `@142vip/vuepress` 指向本仓源码构建产物：

```shell
# 1. 本仓：构建一次并注册全局软链，然后监听源码重建 dist
cd packages/vuepress
pnpm build
pnpm link --global
pnpm dev

# 2. 下游项目（各自目录执行一次）：node_modules 指向本仓源码，不改 package.json / 锁文件
cd ../408CSFamily            # 或 ../JavaScriptCollection
pnpm link --global @142vip/vuepress
pnpm dev                     # 需重启已运行的 dev server 才会加载新软链

# 3. 恢复 npm 发布包（执行后即回到 npm 版本，软链失效）
pnpm install --frozen-lockfile
```

说明：

- `pnpm link` 不改写下游 `package.json` 与 `pnpm-lock.yaml`，`git status` 不会出现本地路径；提交与生产发布始终走 npm 版本
- 下游 `pnpm install` 会按锁文件重建 `node_modules` 并移除软链，需要本地联调时重新执行步骤 2 的 `pnpm link --global`
- `pnpm dev`（`unbuild --watch`）重建 `dist` 后，下游 Vite dev server 会自动热更新客户端模块（样式、组件脚本）；改动 Node 侧主题逻辑（如 `src/theme/options.ts`、插件注册）需重启下游 dev server
- watch 模式不重新生成类型声明（`d.ts`），首次联调或改动导出类型时先执行 `pnpm build`；下游实际使用本仓 `dist/` 产物

## 构建

```shell
pnpm --dir packages/vuepress build
```

## 验证

```shell
pnpm --dir packages/vuepress build
pnpm --dir packages/vuepress typecheck
pnpm --dir apps/vuepress-demo build
```

## 演示

`apps/vuepress-demo`。
