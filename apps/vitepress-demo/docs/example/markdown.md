# 表格与代码块

接入 `@142vip/vitepress` 后，普通 Markdown 表格就能在窄屏内单独滚动，不需要手写容器。要给表格加搜索框或版本链接，请用[项目目录](./projects.md)。

## 表格

下面是本模块的几个目录默认值。行内代码保留完整的字段名，数值列可以右对齐。

| 配置项 | 默认值 | 用途 |
| :--- | :--- | :--- |
| `srcDir` | `./` | 查找 Markdown 文件 |
| `assetsDir` | `static` | 存放打包后的静态资源 |
| `outDir` | `./dist` | 发布目录 |

### 宽表与列对齐

`:---` 左对齐，`:---:` 居中，`---:` 右对齐。以下是一次发布检查的示例数据。窄屏下可以左右滑动表格，或按 Tab 聚焦后用方向键滚动。

| 请求路径 | 资源类型 | 返回状态 | 大小（KB） | 耗时（ms） |
| :--- | :--- | :---: | ---: | ---: |
| `/notes/index.html` | 页面 | 200 | 16.8 | 52 |
| `/notes/static/app.js` | 脚本 | 200 | 108.4 | 83 |
| `/notes/static/style.css` | 样式 | 200 | 32.1 | 35 |

::: details 查看表格源码
```md
| 请求路径 | 资源类型 | 返回状态 | 大小（KB） | 耗时（ms） |
| :--- | :--- | :---: | ---: | ---: |
| `/notes/index.html` | 页面 | 200 | 16.8 | 52 |
| `/notes/static/app.js` | 脚本 | 200 | 108.4 | 83 |
| `/notes/static/style.css` | 样式 | 200 | 32.1 | 35 |
```
:::

`defineVipVitepressConfig` 只给 Markdown 生成的表格加滚动区域。手写 HTML 表格和 Vue 组件不走这条规则。表头和悬停配色可以用[主题变量](../guide/theme.md#调整表格和动效)修改。

## 代码高亮

`defaultVipMarkdown` 默认使用浅色 `vitesse-light` 和深色 `dracula-soft`。例如，保留深色主题，把浅色改成 `github-light`，并显示代码行号：

```ts [.vitepress/config.ts]
import { defineVipVitepressConfig } from '@142vip/vitepress'

export default defineVipVitepressConfig({
  markdown: {
    theme: {
      light: 'github-light',
      dark: 'dracula-soft',
    },
    lineNumbers: true,
  },
}, { brand: false })
```

## 代码组

同一个操作有两种安装方式时，读者可以在标签之间切换。本站的代码组沿用普通 Markdown 写法：

::: code-group

```sh [pnpm]
pnpm add -D @142vip/vitepress
```

```sh [npm]
npm install -D @142vip/vitepress
```

:::

::: details 查看代码组源码
````md
::: code-group

```sh [pnpm]
pnpm add -D @142vip/vitepress
```

```sh [npm]
npm install -D @142vip/vitepress
```

:::
````
:::

## 提示容器

::: tip 使用本地搜索
在 `themeConfig` 里设置 `search: zhLocalSearch`，不需要申请搜索服务账号。
:::

::: warning 搜索不等于访问控制
即使设置 `search: false`，知道地址的人仍然可以打开文章。
:::

```md
::: tip 使用本地搜索
在 `themeConfig` 里设置 `search: zhLocalSearch`，不需要申请搜索服务账号。
:::
```

## 保留自己的 Markdown 规则

模块先安装表格规则和已开启的图表规则，再调用 `markdown.config`。例如，给正文分隔线加一个类名：

```ts [.vitepress/config.ts]
import { defineVipVitepressConfig } from '@142vip/vitepress'

export default defineVipVitepressConfig({
  markdown: {
    config(md) {
      md.renderer.rules.hr = () => '<hr class="article-break">'
    },
  },
}, { brand: false, mermaid: true })
```

如果插件改写了 `table_open`，也要检查 `table_close`，确保生成的标签成对。图表规则的写法见 [Mermaid 图表](./mermaid.md)。
