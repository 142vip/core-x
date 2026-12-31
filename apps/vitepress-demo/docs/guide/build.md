# 构建与部署

`@142vip/vitepress` 默认把站点写入项目根目录的 `dist/`，脚本和样式放在 `dist/static/`。托管平台的发布目录填 `dist`。如果改过 `outDir`，以实际配置为准。

## 部署到子路径

假设站点地址是 `https://example.org/notes/`，并且 `docs/public/mark.svg` 是站点图标。下面的配置同时启用中文搜索、图表和版本日志。

```ts [.vitepress/config.ts]
import { defineVipVitepressConfig, zhLocalSearch } from '@142vip/vitepress'
import { version } from '../package.json'

const base = '/notes/'

export default defineVipVitepressConfig({
  base,
  title: '开发笔记',
  srcDir: 'docs',
  head: [['link', { rel: 'icon', href: `${base}mark.svg` }]],
  themeConfig: {
    logo: '/mark.svg',
    search: zhLocalSearch,
    backTop: true,
  },
}, {
  brand: false,
  mermaid: true,
  appBuildLog: { version },
})
```

导航和侧栏仍然写 `/posts/release`。主题会给站内链接补上 `/notes/`，手写的 `head` 地址要自己加前缀。Vue 组件里可以用 `withBase('/mark.svg')`，见[首页插槽](./theme.md#在首页显示版本)。

## 构建和预览

::: code-group

```sh [pnpm]
pnpm exec vitepress build
pnpm exec vitepress preview
```

```sh [npm]
npx vitepress build
npx vitepress preview
```

:::

打开预览地址下的 `/notes/`，从搜索结果进入一篇文章，再刷新页面。如果只有刷新时报错，检查托管平台能否将无扩展名的请求映射到对应的 HTML 文件。

## 确认发布版本

`appBuildLog` 的 `version` 是想让读者看到的版本号。上例取站点自己的版本，本站取 `@142vip/vitepress` 的工作区版本。更新后可以在浏览器控制台核对版本和构建时间。

要确认当前 HTML 是哪一次构建的，在控制台执行：

```js
document.querySelector('meta[name="buildTime"]')?.content
```

没有开启 `appBuildLog` 时，包不会写入这个标签。已有同名 `meta` 时保留原值。

## 构建异常

| 现象 | 排查位置 |
| --- | --- |
| 搜索框能打开，查不到文章 | 检查 `srcDir`、文章标题、`search: false` 和发布目录里的搜索索引 |
| 能读正文，菜单却点不动 | 检查脚本地址是否重复拼了 `base`，再看控制台是否报告 Vue 分包错误 |
| 构建时 Node 无法读取 SVG | 检查是否覆盖了包合并的 `vite.ssr.noExternal` |
| 图表仍是代码块 | 核对第二个参数的 `mermaid` 和[主题入口](./start.md#配置站点) |
| 刷新时提示页面内容不一致 | 检查插槽是否在首次渲染时读取了窗口宽度或本地存储 |
