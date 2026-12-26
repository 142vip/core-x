# @142vip/vuepress

[![NPM version](https://img.shields.io/npm/v/@142vip/vuepress?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/vuepress)

VuePress 2 站点配置与主题封装。包内已带 `vuepress` 和主题依赖，安装后可以直接搭建文档站。

## 安装

```shell
# npm
npm install -D @142vip/vuepress

# pnpm
pnpm add -D @142vip/vuepress
```

## 快速开始

`vuepress.config.ts`：

```ts
import { defineVipVuepressConfig } from '@142vip/vuepress'

export default defineVipVuepressConfig({
  title: '我的文档',
  description: '……',
})
```

不传 `theme` 时默认使用内置主题 `getVipHopeTheme()`。需要自定义导航、侧栏等信息时显式传入：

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
    navbar: defineVipNavbarConfig([
      { text: '首页', link: '/' },
    ]),
    sidebar: defineVipSidebarConfig({
      '/guide/': ['README.md', 'start.md'],
    }),
  }),
}, {
  // 可选：控制台输出版本与构建时间
  appBuildLog: { version: '1.0.0' },
})
```

导航栏与侧栏统一使用 `defineVipNavbarConfig` / `defineVipSidebarConfig`；`NavbarOptions`、`SidebarOptions` 等类型也由 `@142vip/vuepress` 统一导出，下游无需直接依赖 `vuepress-theme-hope`。透传的 `navbar` / `sidebar` 仍保留可用。

## 默认配置

`defineVipVuepressConfig` 会在不改动原对象的前提下补全：

- `lang` / `locales`：默认中文（`'/' → zh-CN`）；已传 `locales` 时保留原配置，只在根路径缺 `lang` 时补 `zh-CN`
- `theme`：未传时使用 `getVipHopeTheme()`
- `bundler`：Vite
- `shouldPrefetch: false`
- `markdown.assets.aliasSupport: '@-prefix'`：`images/a.png` 按相对路径解析，`@` 开头仍按别名解析
- 不注入 favicon `head`，站点图标统一由主题的 `favicon` 处理

`getVipHopeTheme(options?, behavior?)` 继承上游主题并叠加以下默认项：

- 主题行为默认 `custom: true`、`compact: false`、`check: true`、`debug: false`、`checkVuePress: false`
- 默认注册两个客户端修复：深色切换闪屏（含滚动条同步）与搜索框聚焦外描边；可用 `clientFixes` 全部或按项关闭
- 默认 `author`、`docsDir`、`docsBranch`、`contributors`、`hostname`、`favicon`、`logo`、`navbarLayout`、`pageInfo`、`changelog`、`repoLabel`
- Markdown 默认开启任务列表、KaTeX、Mermaid、代码块选项卡、行内代码对齐、`<sub>`/`<sup>`、代码演示等，代码高亮使用 Shiki 并内置常用语言
- 插件默认启用阅读时间、移动端复制代码按钮、SlimSearch 中文文案、进度条、Git 信息；默认关闭 `activeHeaderLinks`，避免页面触底时跳回顶部
- 水印默认关闭，需要时在 `plugins.watermark` 中自行开启

## 常用配置

### 配置合并规则

用户配置与包内默认项递归合并，用户值优先：

- `plugins`、`markdown` 等普通对象只写差异项即可，不会丢掉默认能力
- 数组、基本值和 `false` 整体替换；关闭某个默认插件写 `false`，例如 `plugins: { slimsearch: false }`
- `markdown.highlighter` 显式配置时整体替换，避免默认 Shiki 的 `langs` 混入 PrismJS 配置
- 需要临时恢复旧的顶层覆盖行为时，可传 `getVipHopeTheme(options, { mergeMode: 'shallow' })`
- 站点配置里的 `markdown` 是 VuePress 核心配置（如 `importCode`、`headers`、`assets`）；主题增强项（如 `math`、`mermaid`、`tabs`、`highlighter`）写在 `getVipHopeTheme({ markdown })`

### 覆盖主题组件

`getVipHopeTheme` 第二个参数支持主题行为选项，并额外支持 `alias`：

```ts
import path from 'node:path'
import { getVipHopeTheme } from '@142vip/vuepress'

export default getVipHopeTheme(
  {
    navbar: [],
    sidebar: {},
  },
  {
    alias: {
      '@theme-hope/components/home/HomePage': path.resolve(__dirname, './components/HomePage.vue'),
    },
  },
)
```

需要再包一层自定义主题时，直接继承即可：

```ts
export default defineVipVuepressConfig({
  theme: {
    name: 'my-theme',
    extends: getVipHopeTheme({ navbar: [], sidebar: {} }),
  },
})
```

### 完全接管主题配置

不使用包内默认项时，可以直接用透传的 `hopeTheme`：

```ts
import { defineVipVuepressConfig, hopeTheme } from '@142vip/vuepress'

export default defineVipVuepressConfig({
  theme: hopeTheme({
    navbar: [],
    sidebar: {},
  }),
})
```

使用时注意 `hopeTheme` 不会合并包内默认项，也不会注册内置客户端修复；`locales`、`bundler` 等站点配置仍由 `defineVipVuepressConfig` 补全。

### 水印（默认关闭）

水印不随主题开启，可在 `plugins.watermark` 中启用或自定义：

```ts
theme: getVipHopeTheme({
  plugins: {
    watermark: {
      enabled: true,
      watermarkOptions: {
        content: '我的站点',
      },
    },
  },
})
```

`watermark: true` 也可以开启，使用插件默认参数；更多样式项参考 `@vuepress/plugin-watermark` 的 `watermarkOptions`。

### 自定义 favicon

```ts
theme: getVipHopeTheme({
  logo: 'https://cdn.example.com/logo.svg',
  // favicon 由主题写入页头，不要再在站点 head 里手写 <link rel="icon">
  favicon: 'https://cdn.example.com/favicon.ico',
})
```

站点 `head` 用于其它标签，例如 `meta` 或统计脚本。使用 `appBuildLog` 时，`buildTime` meta 会自动追加。

### 多语言

```ts
export default defineVipVuepressConfig({
  locales: {
    '/': {
      // 可省略，默认补 zh-CN
      title: '中文站',
    },
    '/en/': {
      lang: 'en-US',
      title: 'English',
    },
  },
  theme: getVipHopeTheme({ navbar: [], sidebar: {} }),
})
```

### 大文档站 chunk 告警

```ts
import { createVipViteBuildPlugin, defineVipVuepressConfig } from '@142vip/vuepress'

export default defineVipVuepressConfig({
  plugins: [createVipViteBuildPlugin()],
})
```

## 升级说明

当前版本重构了主题参与 VuePress 构建的方式，从旧版本升级时注意：

1. `getVipHopeTheme` 现在返回 `ThemeObject`（`{ name, extends, plugins, alias? }`），不再返回主题函数。作为 `theme` 使用时无需改动；需要再次继承时用 `extends: getVipHopeTheme(...)`
2. 内置客户端修复改为随 `getVipHopeTheme()` 注册。使用 `defineVipVuepressConfig` 默认主题或 `getVipHopeTheme` 时自动生效；若自行提供 `theme`，需要手动加入 `createVipColorModeTransitionPlugin()` 和 `createVipSearchStylePlugin()`
3. `defineVipVuepressConfig` 不再往 `head` 注入 favicon，默认图标由主题 `favicon: '/favicon.ico'` 注入。自定义 favicon 改写到 `getVipHopeTheme({ favicon })`，并删除手写的 `<link rel="icon">`
4. `defineVipVuepressConfig` 不再修改入参对象，请使用返回值
5. 主题默认从 `compact: true`、`custom: false` 调整为 `compact: false`、`custom: true`。使用旧版废弃配置时请按迁移表调整，短期过渡可传 `getVipHopeTheme(options, { compact: true })`
6. 主题配置改为递归合并。若之前依赖「传 `plugins` 或 `markdown` 整体覆盖默认」，现在请显式关闭不需要的项（如 `plugins: { slimsearch: false }`），或临时传 `{ mergeMode: 'shallow' }`
7. `DocsSidebar*` 类型现在等价于上游侧栏类型，字段按最新类型调整
8. 上游主题升级若带来个别默认项变化，可通过 `clientFixes`、`mergeMode`、`check: false` 等参数临时规避，或直接使用透传的 `hopeTheme`；升级检查清单见 [FEATURES.md](./FEATURES.md)

上游主题已移除或废弃配置的逐项迁移表、模块结构说明见 [FEATURES.md](./FEATURES.md)。

## 使用

开发与构建：

```shell
pnpm vuepress dev docs
pnpm vuepress build docs
```

Markdown 引入代码文件时的路径替换：

```ts
import { handleImportCodePath } from '@142vip/vuepress'

const resolver = handleImportCodePath([['@code', './code']])
```

常量：`VUEPRESS_DEFAULT_DOCS_DIR`（`'docs'`）、`VIP_VUEPRESS_DEFAULT_DOCS_BRANCH`（`'next'`）。

## 更新依赖

```shell
pnpm upgrade @142vip/vuepress
```

## 参考

- [@142vip/vuepress](https://www.npmjs.com/package/@142vip/vuepress)

## 证书

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
