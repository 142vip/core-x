# 主题与插槽

`defineVipExtendsTheme` 接收两个参数。第一个参数放 Vue 组件注册等应用逻辑，第二个参数放布局插槽和首页内容。只改配色时，这两个参数都可以省略。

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

正文表格和项目表共用以下变量。只改表头背景或悬停色，不必分别给两个组件写样式。

```css
:root {
  --vip-table-head: var(--vp-c-bg-soft);
  --vip-table-hover: var(--vp-c-brand-soft);
  --vip-radius: 8px;
}
```

`--vip-radius` 也会影响代码块和提示框。表格、导航和首页按钮共用 `--vip-ease`。系统启用减少动态效果时，主题会关闭入场动画和悬停位移。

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

单页 `backTop` 优先于站点设置，`outline` 只决定右侧目录收录哪些标题。两者互不影响。
