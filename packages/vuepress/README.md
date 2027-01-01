# @142vip/vuepress

[![NPM version](https://img.shields.io/npm/v/@142vip/vuepress?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/vuepress)

用 Markdown 搭建文档站和博客。安装一个包即可使用主题、中文搜索、文章目录、代码高亮和图表。参看[使用手册](https://142vip.github.io/core-x/vuepress-demo/)、[博客示例](https://142vip.github.io/core-x/vuepress-demo/article/)与 [142VIP 专区](https://142vip.github.io/core-x/vuepress-demo/vip/)。

## 安装

```shell
# npm
npm install -D @142vip/vuepress

# pnpm
pnpm add -D @142vip/vuepress
```

## 快速开始

普通站点在项目根目录新建 `vuepress.config.ts`：

```ts
import { defineVipVuepressConfig, getVipHopeTheme } from '@142vip/vuepress'

export default defineVipVuepressConfig({
  title: '我的笔记',
  description: '记录开发中的常见问题。',
  theme: getVipHopeTheme({
    navbar: [{ text: '首页', link: '/' }],
    author: '编辑部',
  }, { brand: false }),
})
```

在 `docs/README.md` 写入首页内容。运行 `pnpm exec vuepress dev docs` 预览，运行 `pnpm exec vuepress build docs` 生成 `docs/.vuepress/dist/`。

`brand: false` 与 `@142vip/vitepress` 的品牌开关同名。它不预设作者、域名、Logo、favicon、联系作者和专栏入口，不影响自己传入的主题配置、外观和回顶按钮。未传时保持 142VIP 预设。需要恢复某个入口时，单独设置 `dock.contact: true` 或 `dock.columns: true`。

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

导航栏与侧栏统一使用 `defineVipNavbarConfig` / `defineVipSidebarConfig`；`NavbarOptions`、`SidebarOptions` 等类型也由 `@142vip/vuepress` 统一导出，下游无需另装主题依赖。透传的 `navbar` / `sidebar` 仍保留可用。

## 开发时热更新

运行 `pnpm exec vuepress dev docs` 后保持终端开启。日常启动复用缓存，不需要 `--debug` 或 `--clean-cache`。

- 保存 Markdown 正文、页面引用的 Vue 组件或 `docs/.vuepress/styles/index.scss` 后，当前页面会局部更新。
- 新增、删除文章或修改标题时，按文件结构生成的侧栏、已启用的博客列表和本地搜索索引会重新计算。结构变化可能触发整页刷新。手写的导航和侧栏仍以配置为准。
- 修改 `vuepress.config.ts` 或它静态导入的本地配置文件时，开发服务自动重启。若改了端口，请打开终端打印的新地址。

文档很多、只想预览正文时，可以在 `getVipHopeTheme` 的第一个参数中设置 `hotReload: false`。这不会关闭正文和样式的热更新。博客和搜索也可以单独设置，例如只暂停搜索索引更新：

```ts
import { getVipHopeTheme } from '@142vip/vuepress'

export const theme = getVipHopeTheme({
  plugins: {
    slimsearch: { hotReload: false },
  },
})
```

## 默认配置

`defineVipVuepressConfig` 会在不改动原对象的前提下补全：

- `lang` / `locales`：默认中文（`'/' → zh-CN`）；已传 `locales` 时保留原配置，只在根路径缺 `lang` 时补 `zh-CN`
- `theme`：未传时使用 `getVipHopeTheme()`
- `bundler`：Vite
- `shouldPrefetch: false`
- `markdown.assets.aliasSupport: '@-prefix'`：`images/a.png` 按相对路径解析，`@` 开头仍按别名解析
- 不注入 favicon `head`，站点图标统一由主题的 `favicon` 处理

`getVipHopeTheme(options?, behavior?)` 的默认配置如下：

- 主题行为默认 `custom: true`、`compact: false`、`check: true`、`debug: false`、`checkVuePress: false`
- 默认注册两个客户端修复：深色切换闪屏（含滚动条同步）与搜索框聚焦外描边；可用 `clientFixes` 全部或按项关闭
- 默认增强导航、侧栏、搜索、滚动条、目录、首页、内容区和悬浮提示；可用 `enhance` 全部或按项关闭（`false` / `{ navbar?: boolean; search?: boolean; scrollbar?: boolean; toc?: boolean; sidebar?: boolean; content?: boolean; home?: boolean; tooltip?: boolean }`）
- 默认开启 Dock，提供快捷链接、专栏、联系作者、明暗切换和回到顶部。`behavior.dock` 可按项配置；`dock: false` 关闭整组工具。
- 闭源站点开关：`behavior.closedSource: true` 时仅生产构建移除仓库链接、编辑此页、贡献者、更新日志与作者外链，并剥离 Markdown 中的 GitHub 仓库链接；如开发环境也不允许编辑，在第一个参数设置 `editLink: false`
- 导航、代码组、提示框和表格与 `@142vip/vitepress` 共用样式。点代码块右上角复制当前代码，成功后显示对勾。宽表可左右滑动，也能用 Tab 聚焦后按方向键滚动。
- 主题色动态化：包内视觉令牌（导航、侧栏、搜索、表格、目录、Dock、悬浮按钮等）统一由 `--vp-c-accent*` 经 `color-mix` 派生，配合站点 `$theme-color` 多色列表即可跟随主题色切换器动态变色
- 默认 `author`、`docsDir`、`docsBranch`、`contributors`（默认 `'content'`，贡献者以二级标题区块展示在正文末尾，不再重复出现在页脚元信息；显式传 `true` 时同样按 `'content'` 处理；页面 frontmatter 支持 `contributors: [{ name, email?, avatar? }]` 显式指定列表，`contributors: false` 隐藏区块）、`hostname`、`favicon`、`logo`、`navbarLayout`、`pageInfo`、`changelog`、`repoLabel`
- 页脚右侧的「最近更新」取自文章的 Git 记录，例如 `最近更新: 2026/12/29 13:50`。用 `lastUpdated: false` 隐藏时间。若只需隐藏提交列表，设置 `changelog: false`，保留 Git 插件。
- 更新日志沿用 Git 插件的提交、标签与仓库链接，点击标题右侧的「查看日志」展开或收起最近 10 条提交。文章日期与提交日期统一使用北京时间 `YYYY-MM-DD`，例如 `2026-01-04`。
- 正文插图按可用宽度缩放。思维导图、流程图和时序图使用 `mermaid` 代码块，首行分别写 `mindmap`、`flowchart TD` 或 `sequenceDiagram`。点击图表右上角的全屏按钮查看细节，按 `Esc` 返回正文。
- Markdown 默认开启任务列表、KaTeX、Mermaid、代码块选项卡、行内代码对齐、`<sub>`/`<sup>`、代码演示等，代码高亮使用 Shiki 并内置常用语言
- 插件默认启用阅读时间、移动端复制代码按钮、SlimSearch 中文文案、进度条、Git 信息；默认关闭 `activeHeaderLinks`，避免页面触底时跳回顶部
- 图标默认离线打包（`plugins.icon.offline: true`）：将导航栏、侧栏、页面与 Dock 快捷链接实际使用的 Iconify 图标内联进构建产物，不依赖运行时 CDN / Iconify API，弱网或受限网络下也能稳定显示图标；包内已声明 `iconify-icon` 与 `@iconify-json/ri`、`@iconify-json/lucide`，站点若使用其它前缀需自行安装 `@iconify-json/<prefix>`，也可在 `plugins.icon` 中传入 `offline: false` 恢复上游运行时加载
- 水印默认关闭，需要时在 `plugins.watermark` 中自行开启

## 常用配置

### 博客与搜索

把文章放在 `docs/posts/`，在文章开头填写 `date`、`category`、`tag`。下面的配置只把该目录中的页面列入博客，文档仍然可以被搜索。

```ts
import { getVipHopeTheme } from '@142vip/vuepress'

export const theme = getVipHopeTheme({
  navbar: [
    { text: '文章', link: '/article/' },
    { text: '分类', link: '/category/' },
    { text: '标签', link: '/tag/' },
    { text: '时间轴', link: '/timeline/' },
  ],
  blog: { articlePerPage: 8, articleInfo: ['Date', 'Category', 'Tag'] },
  plugins: {
    blog: { filter: page => page.path.startsWith('/posts/') },
    slimsearch: { indexContent: true },
  },
}, { brand: false })
```

`plugins.blog` 控制文章收录，`blog` 控制列表展示。只想关闭搜索样式时设 `enhance.search: false`；要停用搜索插件则设 `plugins.slimsearch: false`。

侧栏的「文章」优先列出标有 `star: true` 的文章，未设置星标时显示前五篇。时间轴按年份归档，日期和文章页一样按北京时间显示。设置 `blog.timeline` 可修改归档页的引导语。

### GitHub 仓库卡片

`getVipHopeTheme()` 已注册 `VipGithubPins`。在 Markdown 中传入公开仓库，页面使用组件时才加载它：

```md
<VipGithubPins
  title="相关项目"
  :items="[{ username: 'vuejs', repo: 'core' }]"
  layout="auto"
  theme="auto"
/>
```

每项必填 `repo`，`username` 默认为 `142vip`。可用 `href` 指定跳转地址，`alt` 指定图片说明。布局可选 `auto`、`grid` 或 `scroll`；配色默认跟随站点，也可固定为 `light` 或 `dark`。统计图由 GitHub Stats Extended 提供，加载失败时显示仓库链接。不要传入私有仓库名。

要让读者切换布局，用 `VipSelect` 绑定字符串。选项的键是组件收到的值，值是读者看到的文字。方向键移动，回车确认，Esc 放弃本次选择。

```vue
<script setup>
import { ref } from 'vue'

const layout = ref('auto')
</script>

<template>
  <VipSelect v-model="layout" label="布局" :options="{ auto: '自适应', grid: '网格', scroll: '横向滚动' }" />
  <VipGithubPins :items="[{ username: 'vuejs', repo: 'core' }]" :layout="layout" />
</template>
```

### 配置合并规则

用户配置与包内默认项递归合并，用户值优先：

- `plugins`、`markdown` 等普通对象只写差异项即可，不会丢掉默认能力
- 数组、基本值和 `false` 整体替换；关闭某个默认插件写 `false`，例如 `plugins: { slimsearch: false }`
- `markdown.highlighter` 显式配置时整体替换，避免默认 Shiki 的 `langs` 混入 PrismJS 配置
- 需要临时恢复旧的顶层覆盖行为时，可传 `getVipHopeTheme(options, { mergeMode: 'shallow' })`
- 站点配置里的 `markdown` 是 VuePress 核心配置（如 `importCode`、`headers`、`assets`）；主题增强项（如 `math`、`mermaid`、`tabs`、`highlighter`）写在 `getVipHopeTheme({ markdown })`

### 主题视觉增强

鼠标悬停或键盘聚焦站点名称时，左侧 Logo 逆时针旋转 8°。系统开启“减少动态效果”时保持静止。

`getVipHopeTheme` 按开关生成首屏 CSS，浏览器无需等待客户端脚本拼接样式。颜色沿用站点主题色；在 `docs/.vuepress/styles/index.scss` 里可用 `--vip-table-head` 与 `--vip-table-hover` 单独调整表头和行悬停色。

- 导航栏：桌面端点击栏目，点带箭头的 `children` 分类继续展开，空间不足时在面板内展开；手机上先显示一级栏目，再按需展开分类。与 `@142vip/vitepress` 共用展开动效，系统开启「减少动态效果」时直接切换。顶栏仅保留细分隔线，当前栏目以主题色和字重标记
- 搜索：顶栏只显示放大镜，不绘制圆底或键帽。输入建议排在搜索框下方，结果按文章分组。用方向键切换结果，按回车打开文章。
- 悬浮提示：统一 balloon 气泡的圆角、留白、投影与亮暗自适应底色，缩短出现 / 消失动效并延迟出现避免误触闪烁，清理页面元信息提示文案末尾的装饰 emoji（如「写作日期📅」→「写作日期」），触屏设备不显示气泡
- 滚动条：页面、侧边栏、目录、下拉面板、搜索结果等滚动区统一为细滚动条（WebKit 纵向 4px、横向 3px，代码块的横向滑块为 1px，指针移至滑块上时加粗至 2px，Firefox 使用 `thin`），亮 / 暗色与 hover / active 状态自适应
- 目录：标题默认为「目录」，可用 `metaLocales.toc` 改名。1280px 以下从左下角打开，宽屏在正文右侧常驻。
- 更新日志与贡献者：日志按日期对齐，摘要单行截断，保留行内 Markdown。贡献者按二级标题区块上下排列为无序列表，不提供点击跳转，默认最多展示 5 位，超过后折叠并提供「展开全部（N 位）」/「收起」按钮
- Markdown：行内代码用等宽字和浅底，引用仅保留左边线。链接悬停变色，不加下划线；键盘聚焦有轮廓。表头与单元格按 Markdown 的冒号位置对齐，宽表格可聚焦后用方向键滚动，普通代码块右上角默认显示语言名。鼠标移入代码块或用 Tab 聚焦时，同一位置显示复制按钮；触屏上直接显示按钮。长行在块内滚动，代码组只复制当前选项卡。
- 侧边栏：720px 起全部展开，不显示折叠按钮。手机抽屉中分组默认展开，`expanded: false` 让非当前组初始收起，`collapsible: false` 固定展开。打开侧栏、导航菜单或搜索时隐藏底部操作。
- 博客索引：用「文章」「分类」「标签」「时间轴」切换内容。文章栏优先展示星标文章，没有星标时列出最近 5 篇。底部链接打开对应的归档页。
- 上一页 / 下一页：改为等宽双列卡片，悬停轻浮并切换主题色描边、箭头随方向滑动，仅剩一项时占满整行
- 首页的 `highlights[].features` 按可用宽度排成一至四列；标题、描述与操作按钮重新收敛间距与字号，有图时桌面左文右图，无图居中。小屏按钮均分空间，放不下时换行
- 快捷操作：桌面右下角竖排。宽度不足 1280px 或高度不超过 520px 时横排，只有一个快捷入口时直接显示，多个时收进「展开快捷操作」。手机底栏为正文和系统安全区留出空间。
- 表面层与动效：正文和侧栏使用相同底色，浮层通过 `--vip-fab-bottom` 对齐并避让安全区，首页 Hero 标题改为实心文字；所有浮层、Dock、侧栏与卡片复用同一套 `--vip-panel-bg` / `--vip-motion-*` 变量，减弱动态偏好下自动降级

桌面和手机共用一份 `children` 配置。导航优先选中与当前页面一致的链接，其次是 `activeMatch`，最后才是路径最长的上级目录。目录链接设置 `exact: true` 后只匹配目录首页。子分组同时配置 `link` 和 `children` 时，点击标题进入分组首页，点击旁边的箭头展开子项。用键盘操作时，按 `↓` 进入第一项，用 `↑`、`↓` 选择条目。在展开按钮上按 `→` 进入子菜单，按 `←` 或 `Esc` 返回上一级。

```ts
theme: getVipHopeTheme({
  navbar: defineVipNavbarConfig([
    { text: '首页', link: '/' },
    {
      text: '了解更多',
      children: [
        { text: '更新日志', link: '/changelog' },
        {
          text: '开源博客',
          children: [
            { text: 'Core-X', link: 'https://github.com/142vip/core-x' },
          ],
        },
      ],
    },
  ]),
})
```

不需要包内增强样式时，可按项或整体关闭：

```ts
// 全部关闭，恢复上游主题原始样式与单层导航
getVipHopeTheme({}, { enhance: false })

// 只关闭某几项
getVipHopeTheme({}, { enhance: { search: false, scrollbar: false } })

// 仅关闭目录、尾部区块样式与悬浮提示
getVipHopeTheme({}, { enhance: { toc: false, content: false, tooltip: false } })
```

### 主题色与多主题色切换

在文档目录的 `.vuepress/styles/config.scss` 中设置 `$theme-color`。单个色值不显示调色盘，明暗模式仍可切换。JSC 使用琥珀色，408 使用学院蓝（`#455fca`）。

```scss
$theme-color: #b55b0a;
```

需要调色盘时，改用下面的列表。第一组为默认色，后续选项出现在外观菜单中。不要在 `palette.scss` 重复定义，也不要用固定值覆盖 `--vp-c-accent`。

```scss
// .vuepress/styles/config.scss
$theme-color:
  (light: #455fca, dark: #455fca),
  (light: #087969, dark: #087969),
  (light: #b55b0a, dark: #b55b0a);
```

### 闭源站点

仓库不公开时，可在生产构建中隐藏仓库和编辑入口。这不会限制页面访问，也不能代替发布前的敏感信息检查。

```ts
import { defineVipVuepressConfig, getVipHopeTheme } from '@142vip/vuepress'

export default defineVipVuepressConfig({
  theme: getVipHopeTheme({
    // 开发模式保留仓库信息以显示「编辑此页」；文档不在 docsDir 下时置空
    repo: '142vip/408CSFamily',
    docsDir: '',
  }, {
    closedSource: true,
  }),
})
```

- 仅在 `NODE_ENV=production` 生效：删除 `repo` / `docsRepo`、关闭 `editLink` / `repoDisplay` / `contributors` / `changelog`、从 `navbarLayout` 过滤 `Repo`、`author` 只保留姓名；同时注册 `createVipClosedSourcePlugin()` 剥离 Markdown 正文中的 GitHub 链接与裸 URL，保留 `https://github.com/142vip` 和 `https://github.com/mmdapl` 账号主页。独立的变更记录页需同时从 `pagePatterns` 排除并移除导航入口，构建前检查原始 HTML 和代码示例。
- 开发模式不受 `closedSource` 影响，是否显示「编辑此页」由 `editLink` 决定
- 站点自身内容（footer、首页 / README 的仓库卡片、贡献 / 趋势徽章、GitHub Pages 入口、clone 段落）需同步清理；Dock 联系作者中的平台主页属于联系信息，默认保留

闭源生产构建会覆盖单页的 `editLink`、`contributors` 和 `changelog` 设置，移除已生成的贡献者和提交记录。需要保留最近更新时间时，不要关闭整个 Git 插件。

### 外链、联系作者、广告与赞助商

外链确认、广告和赞助位默认关闭。把 `business` 放在 `getVipHopeTheme` 的第二个参数里，不要写进 `plugins`。

```ts
getVipHopeTheme({}, {
  business: {
    confirmExternal: true,
    ads: {
      reading: { name: '图解计算机网络', link: 'https://example.org/network', description: '从一次网页请求读懂分层与封装' },
    },
    sponsors: [
      { name: '示例书店', link: 'https://example.org/', logo: '/book.svg', description: '计算机读物' },
    ],
  },
})
```

- 外链确认：点击站外 HTTP(S) 链接时显示目标主机和地址。当前来源、`142vip.cn` 及其子域直达。下载、锚点、邮件和电话链接沿用浏览器行为。按 `Esc` 取消。此功能不接管脚本跳转或浏览器右键菜单。
- 联系作者：在 Markdown 中写 `<VipContact />`。使用与悬浮面板相同的本地二维码，品牌预设开启时，即使关掉 Dock 也能显示。`brand: false` 且未开启 `dock.contact` 时不渲染二维码，也不打包图片。
- 打印时隐藏悬浮按钮、图表操作栏和外链确认弹窗。正文中的配图和图表保留，纸张大小与分页由站点控制。
- 广告位：写 `<VipAd placement="reading" />`，按名称读取 `business.ads.reading`，带「广告」标识。删除该项即可撤下，不会显示占位框。
- 赞助位：在希望展示的位置写 `<VipSponsors />`，默认按可用宽度排成网格；`<VipSponsors compact />` 使用紧凑横排。没有数据时不渲染。名称和 HTTPS 地址必填，标志及说明可选。广告和赞助位共用字段，标志可用站点根路径（如 `/network.svg`）或 HTTPS 地址。只填写公开信息，不支持投放脚本。打印时隐藏，链接带 `rel="sponsored noopener noreferrer"`。

### Markdown 表格

在 `getVipHopeTheme` 的第二个参数里设置全站表格样式。默认只画横向分隔线，鼠标经过时高亮当前行。

```ts
import { getVipHopeTheme } from '@142vip/vuepress'

export const theme = getVipHopeTheme({}, {
  table: { border: true, stripe: true, header: true, size: 'default' },
})
```

`border` 显示外框和列线，`stripe` 隔行着色，`header` 给表头加底色，`compact` 缩小单元格内边距。这四项默认关闭。设 `hover: false` 可关闭行高亮。

- `size` 选 `small`、`default`（默认）或 `large`。原来的 `compact: true` 等同于 `size: 'small'`；同一处写了两项时以 `size` 为准。
- `align` 选 `left`、`center` 或 `right`，不覆盖 Markdown 用冒号指定的列对齐。
- `stickyHeader` 让长表在内部滚动，表头留在顶部。默认最大高度是 24rem 和视口高度的 60% 中较小的值，可用 `--vip-table-max-height` 调整。
- `fixedFirst` 在横向滚动时保留首列。`nowrap` 不让数据单元格换行；固定首列仍可换行，组件里的首列最小宽度会限制在表格可视宽度的 40% 以内。打印时取消固定和高度限制。

单表设置使用短横线，例如 `<!-- vip-table size=small align=center sticky-header fixed-first nowrap -->`。关闭某项用 `no-` 前缀，例如 `no-fixed-first`。单表设置优先于全站设置。

只改一张表时，在表格前单独写一行注释。下例关掉边框和斑马纹，保留全站表头设置，其他表格不受影响。

```md
<!-- vip-table no-border no-stripe compact -->
| 目录 | 篇数 |
| :--- | ---: |
| 指南 | 12 |
| 随笔 | 3 |
```

关闭 `enhance.content` 后不再处理 Markdown 表格。手写 HTML 和第三方组件不受这些选项影响。

### 交互表格

`getVipHopeTheme()` 默认注册 `VipTable`，关闭 `enhance.content` 后不再注册。 只有需要排序、列宽或自定义单元格时才需要这个组件。静态内容直接写 Markdown 即可。

```vue
<script setup lang="ts">
const columns = [
  { key: 'name', label: '栏目', minWidth: 100 },
  { key: 'count', label: '文章数', align: 'right', sortable: true },
] as const
const rows = [{ name: '指南', count: 12 }, { name: '示例', count: 3 }]
</script>

<template>
  <VipTable
    label="栏目统计" row-key="name"
    :columns="columns" :data="rows"
    header stripe size="small" sticky-header fixed-first
    empty-text="还没有文章"
  >
    <template #cell-count="{ value }">
      <strong>{{ value }}</strong>
    </template>
  </VipTable>
</template>
```

- 在列定义中加 `markdown: true`，即可在字符串单元格中使用行内代码、强调和链接。其他列默认显示原文。指定 `#cell-列名` 插槽时，以插槽内容为准。
- `label` 是无障碍名称；`rowKey` 指向行内唯一、稳定的字段。`columns` 和 `data` 的类型分别是 `VipTableColumn[]` 和 `VipTableRow[]`。
- `minWidth` 的单位是像素。点击可排序的列标题，依次升序、降序、还原。数值按大小比较，`null` 和 `undefined` 排在最后，原数组保持不变。
- `#cell-字段名` 插槽接收 `row` 和 `value`；空表可用 `#empty` 代替默认文案。
- 与 Markdown 共用上面的外观选项，但不会自动继承全站配置。可用 `v-bind` 传入同一个选项对象。参见 [vuepress-demo 的表格示例](https://github.com/142vip/core-x/blob/next/apps/vuepress-demo/docs/guide/markdown/tables.md)。

### 图表和标记

`mermaid`、`echarts`、`mark` 默认开启。用 `==关键条件==` 标记重点。ECharts 用 `echarts` 围栏写 JSON，图表库在需要时加载。表格与独立公式超宽时可在内容区内横向滚动。

默认的正文增强也识别 `mmd` 简写。流程图的分支从菱形顶点或矩形边中点出发，节点、连线和箭头随主题色变化。甘特图、时间线和 Git 分支图共用站点字体，提交文字不铺色块。时序图的长消息用 `<br/>` 换行。要关闭两种围栏的图表渲染，设置 `getVipHopeTheme({ markdown: { mermaid: false } })`。

````md
```mermaid
flowchart LR
  A[运行测试] --> B{通过吗}
  B -->|是| C[发布文档]
  B -->|否| D[修复问题]
```
````

图表默认按正文宽度等比缩放。普通 `mindmap` 从左向右排，根节点和连线跟随站点配色；`xychart-beta` 的柱子按刻度居中，不改变数值轴上的长度。

操作区在图表右上角。点加号放大后可以拖动，点百分比还原。全屏时支持滚轮或双指缩放，按 `Esc` 或点关闭按钮回到原图。正文尺寸未变时，保留之前的缩放比例和位置。键盘聚焦画布后，用 `+`、`-` 缩放，方向键平移，`0` 还原。下载 SVG 会保留完整图表。

[Mermaid 图表示例](https://github.com/142vip/core-x/blob/next/shared/docs-examples/mermaid.md)包含 17 个案例。画数据库表关系用 `erDiagram`，排工期用 `gantt`，把实际值和计划值放在同一张图中用 `xychart-beta`。要列出逐项数值，直接用 Markdown 表格。运行 `vuepress-demo`，从「交互示例 → Mermaid 图表示例」查看效果、复制源码或下载 SVG。

**让图表随数据变化**：使用 `getVipHopeTheme()` 的默认配置时，可以在 Vue 组件里把 Mermaid 源码传给 `VipMermaid`。不需要反引号、URL 编码或手动调用渲染器。预览和下载使用当前图表。关闭 `enhance.content` 或 `markdown.mermaid` 后，不要在页面中引用此组件。

```vue
<script setup>
import { computed, ref } from 'vue'

const status = ref('304')
const source = computed(() => `sequenceDiagram
  浏览器->>服务器: 校验缓存
  服务器-->>浏览器: ${status.value === '304' ? '304 Not Modified' : '200 OK，新正文'}`)
</script>

<template>
  <VipSelect v-model="status" label="文章状态" :options="{ 304: '未修改', 200: '已更新' }" />
  <VipMermaid :source="source" />
</template>
```

正文插图用 `![说明](./diagram.svg)`，点击放大，按 `Esc` 退出。预览时保留图片四角，不裁掉边缘的标注。链接里的图片默认用于跳转；图标、徽章等不需要放大的图片可以写成 `<img src="/logo.svg" alt="站点标志" no-view>`。

```ts
getVipHopeTheme({ markdown: { echarts: false, mark: false } })
```

### 右下角 Dock

JSC 和 408 只关闭专栏外链，保留联系作者、外观和回到顶部。恢复专栏把 `columns` 改为 `true` 或移除该项；`dock: false` 则会关闭整组工具。

```ts
getVipHopeTheme({}, { dock: { columns: false } })
```

`contact` 和 `columns` 默认开启。联系面板和正文使用同一组二维码。浅色模式显示深色码点，深色模式显示浅色码点，中心图标保留原色。下面的示例保留所有专栏，并添加两个快捷链接：

```ts
theme: getVipHopeTheme({}, {
  dock: {
    // 联系作者：公众号 / 微信好友二维码，GitHub、Gitee、掘金、哔哩哔哩、CSDN 平台图标
    contact: true,
    // 专栏外链：142vip 官网 / 408 / JSC，未指定项默认开启，显式 false 隐藏；也可整体传 true / false
    columns: {
      vip: true,
      exam408: true,
      code: true,
    },
    links: [
      { text: '工作机会', link: 'https://142vip.cn', icon: 'ri:briefcase-line' },
      { text: 'GitHub', link: 'https://github.com/142vip/core-x', icon: 'ri:github-line' },
    ],
    // 以下均为默认值，可按需覆盖
    appearance: true,
    backToTop: true,
    backToTopThreshold: 320,
  },
})
```

- `contact`：是否展示 VIP 联系作者入口（默认 `true`）
- `columns`：VIP 专栏外链开关，支持 `boolean | { vip?: boolean; exam408?: boolean; code?: boolean }`（默认全部开启）；站点标识枚举由 `VipVuepressDockColumn` 导出，内置图形枚举由 `VipVuepressDockGraphic` 导出
- `links`：快捷链接，`icon` 支持 Iconify 图标名（已自动合并进离线图标扫描）或图片 URL；不传图标时使用内置链接图标
- `appearance`：是否展示外观主题切换（切换时复用 View Transition 圆形扩散动效）
- `backToTop` / `backToTopThreshold`：是否展示回到顶部按钮（仅按钮，无进度环）及出现阈值（像素）
- `dock: false`：关闭 Dock，同时还原上游导航栏 / 导航屏中的外观入口与 `backToTop` 插件；`enhance: false` 且未显式传 `dock` 时 Dock 也默认关闭

上游升级时需核对的兼容点（导航栏组件覆盖、样式自包含、搜索类名与断点、滚动条优先级等）见 [FEATURES.md](./FEATURES.md) 的“上游升级适配”。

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
8. 上游主题升级若带来个别默认项变化，可通过 `clientFixes`、`enhance`、`mergeMode`、`check: false` 等参数临时规避，或直接使用透传的 `hopeTheme`；升级检查清单见 [FEATURES.md](./FEATURES.md)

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
