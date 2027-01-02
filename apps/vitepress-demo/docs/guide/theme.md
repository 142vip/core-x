# 主题与插槽

`defineVipExtendsTheme` 接收两个参数。第一个参数放 Vue 组件注册等应用逻辑，第二个参数放布局插槽和首页内容。只改配色时，这两个参数都可以省略。

## 导航栏色盘

点击本站导航栏的色盘，选一种颜色，再切到深色模式。链接、选中菜单和表格悬停色会一起变化，代码高亮保留原来的语义色。按 Esc 可以收起色盘。

在 `.vitepress/config.ts` 开启 `themeConfig.themeColor`。以下示例不启用 142VIP 品牌配置：

```ts
import { defineVipVitepressConfig } from '@142vip/vitepress'

export default defineVipVitepressConfig({
  themeConfig: { themeColor: true, floatingAppearance: true, backTop: true },
}, { brand: false })
```

主题入口仍需调用 `defineVipExtendsTheme()`。默认选中蓝色，也可以选择青绿、琥珀或玫红。浏览器允许本地存储时会记住选择。要固定站点配色，删去 `themeColor` 或设为 `false`，再按下一节修改变量。

## 手机菜单和目录

把窗口缩到 960px 以下，向下滚动本页。底栏左侧第一个图标打开站点侧栏，顶部导航仍可用。点击遮罩或按 `Esc` 关闭侧栏。点旁边的列表图标展开目录后，选择「修改主题色」，页面会跳到对应标题。

站点已使用 `defineVipExtendsTheme()` 时，不需要再注册组件。下面的配置只影响当前文章：

```yaml
---
sidebar: false
outline: [2, 3]
prev: false
---
```

这篇文章不显示「菜单」，「目录」收录二、三级标题。默认情况下，「上一篇」与「下一篇」并排显示；关闭上一篇后，下一篇独占一行。

## 右下角切换明暗

`floatingAppearance: true` 把明暗按钮从导航栏移到右下角。向下滚动，桌面端的回顶按钮出现在它下方，手机端则在它右侧。只想保留明暗切换时，关闭 `backTop` 即可。

不设置 `floatingAppearance` 时，入口留在导航栏。站点的 `appearance` 设为 `false`、`'force-dark'` 或 `'force-auto'` 时，不显示切换按钮。系统开启「减少动态效果」后，切换时不播放扩散动画。

## 修改主题色

先加载主题，再在 `.vitepress/theme/index.ts` 里导入自己的样式。下面两份文件放在同一个目录。

::: code-group

```ts [index.ts]
import defineVipExtendsTheme from '@142vip/vitepress/theme'
import './style.css'

export default defineVipExtendsTheme()
```

```css [style.css]
:root {
  --vp-c-brand-1: #087461;
  --vp-c-brand-2: #086958;
  --vp-c-brand-3: #087461;
  --vp-c-brand-soft: rgb(8 116 97 / 10%);
}

html.dark {
  --vp-c-brand-1: #64dbc0;
  --vp-c-brand-2: #44bfa6;
  --vp-c-brand-3: #087461;
  --vp-c-brand-soft: rgb(100 219 192 / 14%);
}
```

:::

`--vp-c-brand-1` 用于链接，`--vp-c-brand-3` 用于实心按钮。深色模式下，链接可以调亮，按钮底色仍要能衬出白字。

## 调整表格和动效

给正文表格加外框、列线或斑马纹，用 [`table` 选项](../example/markdown.md#全站设置和单表覆盖)。`--vip-table-border`、`--vip-table-radius`、`--vip-table-stripe` 分别控制线条颜色、外框圆角和隔行底色。

正文表格和项目表共用以下变量。默认只用横线分隔各行。想给表头加底色，或调整鼠标悬停时的行背景，可以这样写：

```css
:root {
  --vip-table-head: var(--vp-c-bg-soft);
  --vip-table-hover: var(--vp-c-brand-soft);
  --vip-radius: 8px;
}
```

`--vip-radius` 也会影响代码块和提示框。表格、导航和首页按钮共用 `--vip-ease`。系统启用减少动态效果时，主题会关闭入场动画和悬停位移。

## 首页按钮

在首页的 `hero.actions` 中按显示顺序填写链接。只配一个主按钮时，它会保持内容宽度。多个按钮放不下时，后面的按钮会移到下一行。可以缩窄[首页](../index.md)查看效果。

```yaml
layout: home
hero:
  name: 开发笔记
  actions:
    - theme: brand
      text: 快速开始
      link: /guide/start
    - theme: alt
      text: 配置参考
      link: /reference
    - theme: alt
      text: 图表与思维导图
      link: /example/mermaid-examples
```

## 在首页显示版本

[首页](../index.md)标题上方的版本号来自 `home-hero-info-before`。下面把版本写在首页标题前，在文章末尾加一行说明。

```ts [.vitepress/theme/index.ts]
import defineVipExtendsTheme from '@142vip/vitepress/theme'
import { h } from 'vue'

export default defineVipExtendsTheme(undefined, {
  layoutSlots: {
    'home-hero-info-before': () => h('small', '开发笔记 · 第 2 版'),
    'doc-after': () => h('p', '文中的示例使用 Vue 3。'),
  },
})
```

首页要有 `layout: home`，并配置 `hero`，标题插槽才有显示位置。如果想在首页正文后加一组链接，可以把 `homePage` 写成函数：

```ts
import defineVipExtendsTheme from '@142vip/vitepress/theme'
import { withBase } from 'vitepress'
import { h } from 'vue'

export default defineVipExtendsTheme(undefined, {
  homePage: () => h('a', { href: withBase('/posts/release') }, '查看发布手册'),
})
```

用现成的[项目目录](../example/projects.md#传给首页)时，改传 `homePage` 对象。对象里的 `defaultSlot` 会接在表格等内置内容之后。全站的 `layout-bottom` 插槽排在首页扩展之后、页脚之前。

## 注册已有组件

假设项目里已有 `.vitepress/theme/ReleaseNote.vue`。在 `enhanceApp` 中注册一次，文章里就可以直接写 `<ReleaseNote />`。

```ts [.vitepress/theme/index.ts]
import defineVipExtendsTheme from '@142vip/vitepress/theme'
import ReleaseNote from './ReleaseNote.vue'

export default defineVipExtendsTheme({
  enhanceApp({ app }) {
    app.component('ReleaseNote', ReleaseNote)
  },
})
```

主题会先注册 `VipMermaid`、`ElLink`、`ElImage` 和 `ElIcon`，再运行你的 `enhanceApp`。构建静态页面时也会执行这个函数，访问 `window` 的代码放在组件的 `onMounted` 中。传入自定义 `Layout` 会接管整个布局，包括首页扩展、回顶和页脚。

## 单页关闭回顶

站点配置中设置 `themeConfig.backTop: true` 后，短文章可以单独关闭按钮。把下面的内容放在文章第一行：

```yaml
---
backTop: false
outline: [2, 3]
---
```

单页 `backTop` 优先于站点设置，`outline` 决定桌面和手机目录收录哪些标题。两者互不影响。
