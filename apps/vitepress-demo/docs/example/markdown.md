<script setup>
import { VipSelect, VipTable } from '@142vip/vitepress/components'
import { reactive, ref } from 'vue'
import { columns, initialOptions, releases, switches } from '../../../../shared/docs-examples/table'

const empty = ref(false)
const options = reactive({ ...initialOptions })
</script>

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

<!-- vip-table border stripe compact header -->
| 请求路径 | 资源类型 | 返回状态 | 大小（KB） | 耗时（ms） |
| :--- | :--- | :---: | ---: | ---: |
| `/notes/index.html` | 页面 | 200 | 16.8 | 52 |
| `/notes/static/app.js` | 脚本 | 200 | 108.4 | 83 |
| `/notes/static/style.css` | 样式 | 200 | 32.1 | 35 |

::: details 查看表格源码
```md
<!-- vip-table border stripe compact header -->
| 请求路径 | 资源类型 | 返回状态 | 大小（KB） | 耗时（ms） |
| :--- | :--- | :---: | ---: | ---: |
| `/notes/index.html` | 页面 | 200 | 16.8 | 52 |
| `/notes/static/app.js` | 脚本 | 200 | 108.4 | 83 |
| `/notes/static/style.css` | 样式 | 200 | 32.1 | 35 |
```
:::

### 全站设置和单表覆盖

在 `defineVipVitepressConfig` 的第二个参数里设置全站表格样式。默认只画横向分隔线，鼠标经过时高亮当前行。

```ts
import { defineVipVitepressConfig } from '@142vip/vitepress'

export default defineVipVitepressConfig({}, {
  table: { border: true, stripe: true, header: true },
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
<!-- vip-table no-border no-stripe size=small -->
| 目录 | 篇数 |
| :--- | ---: |
| 指南 | 12 |
| 随笔 | 3 |
```

`defineVipVitepressConfig` 只给 Markdown 生成的表格加滚动区域。手写 HTML 表格和 Vue 组件不走这条规则。表头和悬停配色可以用[主题变量](../guide/theme.md#调整表格和动效)修改。

### 排序和固定列

在 Markdown 或 Vue 文件的 `<script setup>` 中写 `import { VipTable } from '@142vip/vitepress/components'`。

<!-- table-examples -->

## 代码高亮

`@142vip/vitepress` 默认显示行号，浅色模式使用 `one-light`，深色模式使用 `one-dark-pro`。普通代码块右上角默认显示语言名。鼠标移入代码块或用 Tab 聚焦时，同一位置显示复制按钮；触屏上直接显示按钮。点击后图标变为对勾，即可粘贴。复制结果不含行号和语言标签。

如果只想换掉浅色主题，并隐藏行号，可以这样写：

```ts [.vitepress/config.ts]
import { defineVipVitepressConfig } from '@142vip/vitepress'

export default defineVipVitepressConfig({
  markdown: {
    theme: {
      light: 'github-light',
      dark: 'one-dark-pro',
    },
    lineNumbers: false,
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

:::: details 查看代码组源码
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
::::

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
