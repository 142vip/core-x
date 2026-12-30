# @142vip/vuepress 常用任务配方

> 本文件是 `SKILL.md` 的补充，按任务给出可执行步骤与验证方式。示例中的路径与仓库名按实际站点替换。

## 1. 站点接入与基础配置

```ts
import {
  defineVipNavbarConfig,
  defineVipSidebarConfig,
  defineVipVuepressConfig,
  getVipHopeTheme,
} from '@142vip/vuepress'

export default defineVipVuepressConfig({
  title: '我的文档',
  theme: getVipHopeTheme({
    navbar: defineVipNavbarConfig([{ text: '首页', link: '/' }]),
    sidebar: defineVipSidebarConfig({ '/guide/': ['README.md', 'start.md'] }),
  }),
})
```

- 不要重复写 `lang` / `locales` / `theme` / `bundler` / `shouldPrefetch`
- 不在站点 `head` 写 `<link rel="icon">`，favicon 写 `getVipHopeTheme({ favicon, logo })`
- 主题增强 Markdown 写 `getVipHopeTheme({ markdown })`，核心 Markdown 写 `defineVipVuepressConfig({ markdown })`

## 2. 主题色切换

固定品牌色：在 `.vuepress/styles/config.scss` 写 `$theme-color: #455fca;`，保留明暗切换。不要用 `themeColor: false` 代替单色配置，当前版本按 Sass 值的类型判断是否渲染调色盘。

提供调色盘：把单个色值换成列表，首项默认，后续项可选：

```scss
$theme-color:
  (light: #455fca, dark: #455fca),
  (light: #087969, dark: #087969),
  (light: #b55b0a, dark: #b55b0a);
```

不要在 `palette.scss` 重复声明。站点样式引用 `var(--vp-c-accent)`，而非固定色。切换第二色、深浅模式，再刷新，核对链接、选中项、代码组选项卡与焦点轮廓。

## 3. 闭源站点

JSC、408 在开发和生产环境都隐藏编辑入口，保留联系作者和回顶：

```ts
getVipHopeTheme({ editLink: false }, {
  closedSource: true,
  dock: { columns: false },
})
```

`closedSource` 仅处理生产构建的主题信息和部分正文链接，不是权限控制。首页、页脚、自定义组件、静态资源、搜索索引和源映射另查。用下列命令统计含编辑入口的 HTML 文件数；先确认产物存在且可读。命中时在本地核对是否只是文档示例，不输出整行 HTML。

```shell
rg -l -g '*.html' '编辑此页|vp-edit-link' .vuepress/dist | wc -l
```

## 4. Dock 配置

`columns: true` 恢复全部专栏，`columns: false` 只关闭专栏。下面仅隐藏 JSC，未指定的专栏默认开启：

```ts
getVipHopeTheme({}, {
  dock: {
    links: [{ text: '主题源码', link: 'https://github.com/142vip/core-x', icon: 'ri:github-line' }],
    contact: true,
    columns: { code: false },
    appearance: true,
    backToTop: true,
    backToTopThreshold: 320,
  },
})
```

- 整体关闭 `dock: false`（还原上游外观入口与 `backToTop` 插件）
- 自定义 `icon` 使用 Iconify 前缀时安装对应 `@iconify-json/<prefix>`；不想装图标集改用内置图形或图片 URL
- 不要在站点 CSS 里单独隐藏 Dock 按钮或上游外观切换按钮

联系作者复用 `@142vip/vue/constants` 的 `VIP_CONTACT_QR_ITEMS`。二维码保留白底和四周留白，图片用 `object-fit: contain`，不要对整张图反色。明暗模式下分别检查手机和桌面截图，本地扫码只统计识别数量，不输出内容。

## 5. 「编辑此页」异常排查

| 现象 | 原因 | 处理 |
|------|------|------|
| 链接出现 `docs/docs/...` 或 404 | `docsDir` 默认 `'docs'` 与 `filePathRelative` 叠加 | 主题配置 `docsDir: ''` |
| 不显示「编辑此页」 | 未设 `repo` / `docsRepo`，或 `editLink: false`，或生产环境 `closedSource: true` | 开发模式确认传了 `repo`；生产隐藏是预期 |
| 分支名错误 | `docsBranch` 默认 `'next'` | 需要时显式覆盖 |
| 贡献者或提交记录不显示 | `closedSource` 生产构建、或 `contributors: false` / `plugins.git: false` | 属闭源预期；否则检查配置 |

## 6. 样式不生效 / 移动端排查

- 改 `packages/vuepress/src/styles/*.ts` 或 `theme-components/*` 后先 `pnpm build`，再重建站点；下游 dev 只对客户端模块热更新，Node 侧（`theme/index.ts`、`options.ts`、`plugins/*`）改动需要重启 dev server
- 下游联调用 `pnpm link --global @142vip/vuepress`（先在本包 `pnpm build` + `pnpm link --global`），不改站点 `package.json` 与锁文件
- 移动端侧栏打开应隐藏左下 `.vip-mobile-actions` 与右下 `.vip-floating-dock`（由 `surface.ts` 的 `html:has(.sidebar-open, .vp-toggle-navbar-button.is-active, .vp-search-modal)` 实现），点击侧栏外区域关闭侧栏（`MobileActions.ts` 的 `pointerdown`）
- 若站点自定义了 `.vp-sidebar-mask` / `.vp-toggle-sidebar-button` 类名或结构，上述规则可能失效，优先恢复上游类名而不是在站点重写一遍
- 浅色模式出现刺眼色块：检查站点是否残留固定色值或把 `--vp-c-accent*` 覆写为深色模式色值；改用 `color-mix` 派生或绑定主题令牌

## 7. 包内开发与验证命令

在 core-x 根目录执行。缺依赖时按仓库约定走 `./scripts/ci`，不要改 demo 的依赖版本。先核对实际解析的模块位置，再判断改动是否生效。

```shell
pnpm --dir apps/vuepress-demo exec node -p "require.resolve('@142vip/vuepress')"
pnpm exec eslint --config packages/fairy-cli/config/default-eslint.config.mjs packages/vuepress apps/vuepress-demo --max-warnings 0
pnpm --dir packages/vuepress typecheck
pnpm --dir packages/vuepress build
pnpm --dir apps/vuepress-demo build
```

浏览器检查生产构建，复用同一标签来回调整宽度，不能只看首屏截图：

| 场景 | 检查点 |
| --- | --- |
| 320 / 375px | 菜单初始一级；点开子项可跳转；侧栏、目录、搜索与底栏不互相遮挡；末行可见 |
| 719 / 720px | 手机分组可操作，桌面全部展开、无折叠按钮；调整宽度后当前页仍可见 |
| 959 / 960px、1024 × 380px | 首页图文重排，快捷操作横排；分别验证无快捷项、单入口、多入口；浮层不越界 |
| 1279 / 1280 / 1440px | 目录从浮层切到右栏，快捷操作横竖切换，长标题换行；首页随宽度调整列数 |
| 明暗、键盘与减少动效 | Tab 焦点可辨，Esc 关闭弹层；代码切换、复制、表格横滚不带动整页；没有 hydration 报错 |

- 改包后需同步检查 `packages/vuepress/README.md` 与 `FEATURES.md`，涉及通用能力时同步回写 skill 真源（`@142vip/agent-skills`）
- 不执行 `git push`；提交遵循 `commit` skill
