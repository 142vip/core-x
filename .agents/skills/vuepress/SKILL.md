---
name: agent-vuepress
description: "@142vip/vuepress 文档站开发与主题定制规范（vuepress）。当使用 @142vip/vuepress 搭建或改造 VuePress 2 站点、配置 getVipHopeTheme、导航与侧栏、主题色、Dock、闭源模式，或在 vuepress-theme-hope 继承链上排查样式 / 构建 / 移动端问题时使用。整合包内 API、默认配置、样式与组件覆盖、已知坑与下游约束，避免重复误改。按意图触发。"
---

# @142vip/vuepress 开发与定制规范

## 目标

站点定制：优先用 `@142vip/vuepress` 已提供的配置能力，其次写站点差异配置，最后才改包内真源；避免下游重复造轮子、覆盖主题色令牌或直接手改 `node_modules`。

## 通用执行协议（跨 Agent / 模型）

本技能只依赖 Markdown 与现有工具，不绑定特定 IDE / 模型。文中 `<skill-dir>` 指本 `SKILL.md` 所在目录：下游镜像为 `.agents/skills/vuepress`，从 npm 包加载为 `node_modules/@142vip/agent-skills/skills/vuepress`。

详细资料在 `<skill-dir>/references/`，按需读取：

- `references/theme-reference.md`：完整 API、`getVipHopeTheme` 行为参数、默认配置清单、Dock、样式与组件覆盖映射、上游升级核对项
- `references/recipes.md`：常见任务配方（主题色、闭源站点、Dock、编辑此页、样式排查）与验证命令

## 触发场景

- 新建或改造基于 `@142vip/vuepress` 的 VuePress 2 文档站 / 博客
- 配置 `defineVipVuepressConfig`、`getVipHopeTheme`、导航栏、侧栏、首页
- 主题色 / 多主题色切换、浅色与深色模式、导航栏与悬浮按钮视觉统一
- 右下角 Dock、移动端侧栏 / 目录 / 悬浮按钮交互
- 闭源站点：开发保留「编辑此页」，生产隐藏仓库相关开源信息
- 排查 `docsDir` / `editLink`、构建告警、图标离线打包、样式不生效问题

## 核心事实（先读，避免重复踩坑）

### 继承链与入口

- `getVipHopeTheme(userConfig?, behavior?)` 返回 `ThemeObject`：`name` 为 `'@142vip/vuepress'`，`extends` 指向 `hopeTheme(...)` 的上游主题，`plugins` 注册包内客户端修复与增强，`alias` 精确覆盖上游组件。**不直接返回主题函数**，再继承时使用 `extends: getVipHopeTheme(...)`。
- 站点配置统一用 `defineVipVuepressConfig(config, options?)`：不修改入参，补全 `lang: 'zh-CN'`、`locales`（`'/' → zh-CN`）、默认 `theme: getVipHopeTheme()`、Vite bundler、`shouldPrefetch: false`、`markdown.assets.aliasSupport: '@-prefix'`、可选 `appBuildLog`。**不注入 favicon `head`**，站点图标只写主题的 `favicon`。
- 导航 / 侧栏用 `defineVipNavbarConfig` / `defineVipSidebarConfig`，类型从 `@142vip/vuepress` 导入，下游无需直接依赖 `vuepress-theme-hope`。
- 完全绕过包内默认项时才用透传的 `hopeTheme`；它不合并默认、不注册内置修复。
- 透传值：`arraySidebar`、`hopeTheme`、`navbar`、`objectSidebar`、`sidebar`；类型含 `NavbarOptions`、`SidebarOptions`、`ThemeOptions`、`ThemeBehaviorOptions` 等。

### `getVipHopeTheme` 第二个参数（behavior）

除 theme-hope 原生的 `ThemeBehaviorOptions` 外，本包扩展：

| 字段 | 取值 | 说明 |
|------|------|------|
| `custom` / `compact` / `check` / `debug` / `checkVuePress` | 默认 `true` / `false` / `true` / `false` / `false` | 行为默认值见 `VIP_THEME_BEHAVIOR_DEFAULTS`，其余字段原样透传上游 |
| `brand` | `boolean`，默认 `true` | 普通站点设为 `false`，不附带 142VIP 作者、域名、图标、联系与专栏。仍可显式开启单项 |
| `alias` | 组件别名映射 | 覆盖 `@theme-hope/...` 组件，用户传入优先于包内覆盖 |
| `clientFixes` | `boolean \| { colorModeTransition?, searchStyle? }` | 默认全开；深色切换闪屏 / 搜索外描边修复 |
| `enhance` | `boolean \| { navbar?, search?, scrollbar?, toc?, sidebar?, content?, home?, tooltip? }` | 默认全开；`false` 全部关闭并还原上游样式与组件 |
| `dock` | `false \| true \| VipVuepressDockOptions` | 默认随 `enhance` 开启；`false` 关闭并还原上游外观入口与 `backToTop` 插件；`enhance: false` 且未传 `dock` 时默认关闭 |
| `closedSource` | `boolean`，默认 `false` | 仅生产构建（`NODE_ENV=production`）剥离仓库、编辑此页、贡献者、更新日志、作者外链，并剥离正文 GitHub 仓库链接；开发期由 `editLink` 控制 |
| `mergeMode` | `'deep'`（默认）\| `'shallow'` | `'deep'` 普通对象递归合并、用户值优先；`markdown.highlighter` 显式配置时整体替换 |

### 默认配置摘要（包内已给，无需重复写）

- 主题：`darkmode: 'toggle'`、`print: false`、`hostname: 'https://142vip.cn'`、`favicon` / `logo: '/favicon.ico'`、`author: OPEN_SOURCE_AUTHOR`、`docsDir: 'docs'`、`docsBranch: 'next'`、`contributors: 'content'`（页脚不重复）、`navbarLayout.end: ['Links','Language','Search','Outlook','Repo']`、`pageInfo`、`repoLabel: 'GitHub'`、`repoDisplay: true`、`changelog: true`、`externalLinkIcon: false`、`displayFooter: true`
- Markdown 增强（写在 `getVipHopeTheme({ markdown })`）：`tasklist`、`playground`（ts/vue）、`sub`、`sup`、`vPre`、`vuePlayground`、`include`、`math: { type: 'katex' }`、`mermaid`、`align`、`tabs`、`codeTabs`、Shiki 高亮（内置常用 `langs`）
- 业务配置用第二个参数 `business`：`confirmExternal` 开启站外确认，`ads` 按版位名供 `<VipAd placement="reading" />` 使用，`sponsors` 供 `<VipSponsors />` 使用；`<VipContact />` 在首页复用本地二维码。默认支持 ECharts JSON 和 `==标记==`，详见主题参考。
- 图表在 `mermaid` 代码块里写 `mindmap`、`sequenceDiagram` 或 `flowchart TD`。正文增强开启时也识别 `mmd`，动态图用 `<VipMermaid :source="source" />`，传入不带围栏的原文，不要自行压缩或 URL 编码；关闭图表用 `getVipHopeTheme({ markdown: { mermaid: false } })`。验证深浅两种外观、移动端预览与下载、`Esc` 退出、预览时隐藏悬浮按钮。有历史的文章点击「查看日志」可展开最近 10 条提交，入口不重复显示时间；只要更新时间时，关闭 `contributors` 和 `changelog`，不要禁用整个 Git 插件。
- 插件：`readingTime(100 字/分)`、`copyCode(showInMobile: true)`、`catalog: false`、SlimSearch 中文文案、`nprogress`、`git`（`viewChangelog: '查看日志'`）、`icon.offline: true`（离线打包）、`activeHeaderLinks: false`、`watermark: false`
- 注意 `markdown` 两套作用域：VuePress 核心项（`importCode`、`headers`、`assets`）写在 `defineVipVuepressConfig({ markdown })`；主题增强项写在 `getVipHopeTheme({ markdown })`，写错会触发主题 `check` 提示。

### 主题色动态化（重点约束）

- JSC 使用 `$theme-color: #b55b0a;`，408 使用 `$theme-color: #455fca;`。单个色值不渲染调色盘，仍可切换明暗模式。不要用 CSS 隐藏整个外观菜单。
- 多主题色在 `.vuepress/styles/config.scss` 配置 `$theme-color`，首项为默认色，其余项在外观菜单中选择。每项用 `(light: #455fca, dark: #455fca)` 配对。切换后检查 `html` 的 `theme-N` 和 `localStorage['VUEPRESS_THEME_COLOR']`，刷新确认选择保留。
- 包内所有视觉令牌（`--vip-menu-active`、`--vip-accent-soft`、`--vip-accent-border`、`--vip-accent-ring`、导航悬停、侧栏、搜索高亮、表格、目录、悬浮按钮、Dock 等）均通过 `color-mix` 从 `--vp-c-accent` / `--vp-c-accent-bg` / `--vp-c-accent-hover` 派生，切换主题色自动跟随。
- **站点禁止把 `--vp-c-accent`、`--vp-c-accent-bg`、`--vp-c-accent-hover`、`--vp-c-accent-soft`、`--vp-c-accent-text` 覆写为固定色值**（含 `[data-theme="dark"]` 里的覆写），否则主题色切换失效。站点自有变量应绑定主题令牌，如 `--c-brand: var(--vp-c-accent); --c-brand-light: var(--vp-c-accent-hover);`；需要半透明底色用 `color-mix(in srgb, var(--vp-c-accent) 12%, transparent)`。
- 不要把列表重复写入 `palette.scss`。遇到 `Unexpected variable value` 先查两处定义和每一组颜色的格式，示例见 `references/recipes.md`。

### 编辑此页、`docsDir` 与闭源模式

- 「编辑此页」链接路径为 `${removeEndingSlash(docsDir)}/${filePathRelative}`；`filePathRelative` 相对 `sourceDir`。当仓库的文档根与 `docsDir` 默认值（`'docs'`）叠加后链接出现 `docs/docs` 或 404 时，在主题配置中设 `docsDir: ''`。
- 未配置 `repo` / `docsRepo` 或 `editLink: false` 时不显示编辑此页。`docsBranch` 默认 `'next'`。
- 闭源站点（如 408、JSC）：
  1. 主题配置保留 `repo: '<owner>/<repo>'` 与 `docsDir: ''`，第二个参数传 `{ closedSource: true }`。两端都不显示编辑入口时显式传 `editLink: false`（JSC、408）；生产构建 `stripOpenSourceInfo` 删除 `repo` / `docsRepo`、置 `editLink: false`、`repoDisplay: false`、`contributors: false`、`changelog: false`，从 `navbarLayout` 过滤 `'Repo'`，`author` 仅保留 `name`。
  2. 生产构建同时注册 `createVipClosedSourcePlugin()`：清理 Markdown 行内的 GitHub 链接和裸地址，保留 142vip 和 mmdapl 的 HTTPS 主页。覆盖单页的编辑、日志和贡献者设置，清理页面数据中的提交与贡献者，保留时间。
  3. 从 `pagePatterns` 和导航移除独立日志页。检查页脚、首页、徽章、原始 HTML 和代码示例。生产构建后检查页面、搜索索引和站点地图，确认无仓库地址、编辑入口、贡献者与提交记录。
  4. Dock 联系作者中的平台主页（如 `github.com/142vip`）属于联系信息，默认保留；如站点要求彻底隐藏再单独关闭 `dock.contact`。

### 样式与组件结构

- `src/styles/index.ts` 按 `enhance` 和 Dock 开关合并样式，由插件生成 `vip-theme/theme.css`，随首屏 CSS 加载。`client-theme.ts` 注册组件和交互，不再拼接样式标签。博客列表、表格和翻页跟随 `enhance.content`，移动操作组随 `sidebar || toc`。
- 组件覆盖位于 `src/theme-components/`：`NavbarDropdown`、`NavScreenMenu`（`enhance.navbar`）、`SidebarLinks`、`SidebarGroup`、`sidebar-utils`（`enhance.sidebar`）、`BlogInfoList`、`BlogTimeline`、`DateInfo`、`GitChangelog`、`GitContributors`（`enhance.content`）、`FloatingDock`、`dock-graphics`、`MobileActions`。覆盖后上游 SCSS 不再加载，样式必须自包含；新增组件入口需同步 `build.config.ts` 的 entries。
- 改包内样式或组件后**必须**重新 `pnpm build`（产出 `dist/`），下游 dev / build 才会生效；改动 `theme/index.ts`、`options.ts` 等 Node 侧逻辑需重启下游 dev server。
- 移动端交互：侧栏打开（`.sidebar-open`）、移动端导航菜单激活（`.vp-toggle-navbar-button.is-active`）或搜索弹窗打开（`.vp-search-modal`）时，`surface.ts` 用 `html:has(...)` 隐藏左下 `.vip-mobile-actions` 与右下 `.vip-floating-dock`；`MobileActions.ts` 监听 `pointerdown`，点击侧栏与操作按钮之外区域关闭侧栏（排除 `#sidebar`、`.vip-mobile-actions`、`.vp-toggle-sidebar-button`、`.vp-sidebar-mask`）。

### 阅读布局与断点

- `NavScreenMenu.ts`：打开菜单只见一级，点分组再显示子项。不要删除配置中的 `children`，桌面下拉也用这份数据。
- `SidebarLinks.ts`：720px 起分组全部展开且没有折叠按钮。手机抽屉中 `expanded: false` 只收起非当前组，`collapsible: false` 固定展开。服务端和首次渲染保持一致，挂载后再监听断点。
- `metaLocales.toc` 默认「目录」。1280px 起右侧常驻，其余尺寸从左下打开。手机底栏避开系统安全区，检查文章末行和页脚可滚到工具栏上方。
- `content.ts`：正文样式限定在阅读区。表格滚动容器由 `src/markdown.ts` 生成，不要给每个页面再套容器。区分行内代码、代码块、代码组；链接悬停不加下划线，保留键盘焦点。文章与提交日期共用北京时间 `YYYY-MM-DD`。

### Dock

- JSC、408 只设置 `{ dock: { columns: false } }`。demo 保留专栏用于验证，官网 Logo 对照 vip-main 的品牌资源，408 和 JSC 分别使用站点 Logo。
- 宽度不足 1280px 或高度不超过 520px 时横排。快捷项只有一个时直接显示，多个时折叠到「展开快捷操作」，外观、回顶独立。
- 顺序固定：快捷链接（`links`）→ 专栏外链（`columns`）→ 联系作者（`contact`）→ 外观主题切换（`appearance`）→ 回到顶部（`backToTop`，位于末端）。
- `VipVuepressDockOptions`：`links`、`contact`（默认 `true`）、`columns`（`boolean | { vip?, exam408?, code? }`，默认全开，仅显式 `false` 隐藏）、`appearance`、`backToTop`、`backToTopThreshold`（默认 `320`）。
- 枚举：`VipVuepressDockColumn`（`vip` / `exam408` / `code`）、`VipVuepressDockGraphic`（`wechat` / `mail` / `vip` / `exam408` / `code` / `github` / `gitee` / `juejin` / `bilibili` / `csdn`）；`VIP_DOCK_CONTACT_ITEMS` 为联系作者预设。
- 启用 Dock 且用户未显式配置 `plugins.backToTop` 时，包内用不可枚举属性把 `plugins.backToTop` 置 `false`（绕过上游插件检查清单告警）并接管外观入口；`dock.links` 中的 Iconify 图标自动并入离线图标扫描。**只用内置图形或已安装图标集**；自定义链接使用其它前缀时需安装 `@iconify-json/<prefix>`。
- `dock: false` 还原上游外观与 `backToTop`；站点不需要 Dock 时显式关闭，不要在样式里单独隐藏 Dock 按钮。

### 图标与 favicon

- 默认 `plugins.icon.offline: true`，把页面、配置与 `dock.links` 用到的 Iconify 图标内联进产物；包内自带 `iconify-icon`、`@iconify-json/ri`、`@iconify-json/lucide`，其它前缀需站点自装。
- favicon 由主题 `favicon` 注入，站点 `head` 不要再写 `<link rel="icon">`。

### 排查提示

- 浏览器控制台 `[plugin-active-header-links] The scrollBehavior router option is deprecated...` → 上游 theme-hope 行为
- `activeHeaderLinks` 默认关闭，避免页面触底时跳回顶部
- `contributors: true` 会被归一化为 `'content'`（正文末尾二级标题区块）；`false` / `'meta'` 保持原语义
- 下游本地联调用 `pnpm link --global @142vip/vuepress`，不改 `package.json` / 锁文件；`pnpm install` 会移除软链

## 下游工作约束（强制）

1. **不改 `node_modules`**：禁止直接修改 `node_modules/@142vip/vuepress` 或 `vuepress-theme-hope` 的源码、样式与产物；通用能力改 `core-x` 的 `packages/vuepress` 真源，站点只写差异配置与少量 `styles/index.scss`。
2. **不覆写主题色令牌**：见「主题色动态化」，站点自定义色必须绑定 `--vp-c-accent*` 或 `color-mix`。
3. **通用改动回写真源**：本包处于 monorepo 时，修改 `packages/vuepress` 后执行 `pnpm build` + `pnpm typecheck`，再构建 `apps/vuepress-demo` 与受影响站点。
4. **配置只写差异**：`getVipHopeTheme` 默认项会递归合并，站点只写与默认不同的项；关闭默认插件写 `false`（如 `plugins: { slimsearch: false }`）。
5. **不重复实现**：Dock、联系作者、专栏外链、贡献者折叠、更新日志折叠、目录浮层、多级导航等已有能力直接用，不要站点内另写一套。
6. **不引入未声明依赖**：新增图标前缀、组件覆盖或别名时，确认依赖与 `build.config.ts` 入口已补齐。
7. **不引用内部规则路径**：交付说明与文档不出现 `.cursor/rules` 等内部路径。

## 常见任务 → 做法速查

| 需求 | 做法 |
|------|------|
| 站点跟随主题色动态变色 | 站点不覆写 `--vp-c-accent*`；`config.scss` 配 `$theme-color` 明暗配对列表；自有变量绑定 `var(--vp-c-accent)` |
| 导航栏 / 侧栏 / 表格 / Dock 颜色统一 | 已由包内 `color-mix` 派生自动跟随；不要单独给导航栏写固定色 |
| 站点闭源、隐藏编辑此页 | 主题 `editLink: false`，行为 `{ closedSource: true }`；生产构建后检查产物；清理站点 footer / README / 首页仓库信息 |
| 开通 / 关闭 Dock 某项 | `getVipHopeTheme(theme, { dock: { contact: false, columns: { code: false }, links: [...] } })`；整体关闭 `dock: false` |
| 手机侧栏打开时隐藏悬浮按钮 | 包内 `surface.ts` 已实现（`html:has(.sidebar-open, ...)`）；若站点覆盖 `.vp-sidebar-mask` / `.vp-toggle-sidebar-button` 需保持类名 |
| 关闭全部包内视觉增强 | `getVipHopeTheme({}, { enhance: false })` 或按项关闭（如 `{ enhance: { search: false, scrollbar: false } }`） |
| 自定义 favicon / logo | `getVipHopeTheme({ favicon, logo })`，不要在站点 `head` 写 icon link |
| 覆盖主题组件 | 在 behavior 传 `alias`（`@theme-hope/components/...`）或 `custom: true` 下使用 `@theme-hope` 别名 |
| 图表只在开发预览空白 | 先看浏览器是否报 dayjs 缺少默认导出。pnpm 工作区核对 Vite 缓存中的 `@142vip/vuepress > mermaid` 是否来自本包，别把根目录的另一版强制设为全局别名。 |
| 构建后没有新样式 | 先在 `packages/vuepress` 执行 `pnpm build`；Node 侧主题逻辑改动重启下游 dev server |
| 交互示例 | 直接用 `VipSelect`，`v-model` 保存字符串，`options` 是键与显示名的映射，`label` 为必填。检查键盘确认和 Esc 取消，窄屏核对菜单是否超出视口。 |
| 公开仓库卡片 | Markdown 可直接用 `<VipGithubPins :items="[{ username: 'vuejs', repo: 'core' }]" />`。只填公开仓库。切换深浅主题、检查第三方图片失败后的链接。 |
| 两站共用样式 | 在 core-x 中修改 `shared/docs-theme/` 后重建两个包，再检查 VuePress（3090）与 VitePress（3080）的导航选中、本地搜索与补全、代码块右上角的语言与复制按钮切换、表格滚动及图表配色。两个站点启用色盘的配置不同。 |
| 检查调色盘 | 单色站点桌面和手机菜单都没有 `.vp-theme-color-picker`；多色站点切换第二色，检查 `--vp-c-accent` 是否变化 |

## 验证清单

改 `packages/vuepress` 后：

1. `cd packages/vuepress && pnpm build && pnpm typecheck`
2. 在仓库根执行 `pnpm --dir apps/vuepress-demo typecheck` 与 `pnpm --dir apps/vuepress-demo test`，分别构建示例站和 `starter.ts` 普通站点，检查主题 CSS、静态链接、图表和品牌隔离。
3. 下游站点生产构建后按文件统计校验，不输出 HTML 原文：闭源站点无仓库地址、无「编辑此页」、无 Contributors / Changelog 区块；有主题色切换的站点产物含多组 `--vp-c-accent`
4. 浏览器检查：浅色 / 深色模式、导航栏、移动端侧栏打开隐藏悬浮按钮、点击外部关闭侧栏、Dock 展开收起与动效。按 `references/recipes.md` 第 7 节复查断点、键盘和深浅色

## 参考

- `references/theme-reference.md` · `references/recipes.md`
- 仓库内 `packages/vuepress/README.md`、`packages/vuepress/FEATURES.md`
- 上游文档：`https://theme-hope.vuejs.press/`、`https://vuepress.vuejs.org/`
