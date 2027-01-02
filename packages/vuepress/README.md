# @142vip/vuepress

[![npm version](https://img.shields.io/npm/v/@142vip/vuepress?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/vuepress)

用 Markdown 搭建 VuePress 文档站或博客，内置中文搜索、文章目录、代码高亮和图表。

## 安装

```shell
# npm
npm install -D @142vip/vuepress

# pnpm
pnpm add -D @142vip/vuepress
```

## 快速开始

在项目根目录新建 `vuepress.config.ts`。下面的配置使用自己的站点名称和作者。

```ts
import { defineVipVuepressConfig, getVipHopeTheme } from '@142vip/vuepress'

export default defineVipVuepressConfig({
  title: '我的笔记',
  description: '记录开发中的常见问题。',
  theme: getVipHopeTheme({
    navbar: [{ text: '首页', icon: 'lucide:house', link: '/' }],
    author: '编辑部',
  }, { brand: false }),
})
```

在 `docs/README.md` 写入首页内容。运行 `pnpm exec vuepress dev docs` 预览，运行 `pnpm exec vuepress build docs` 生成 `docs/.vuepress/dist/`。使用 npm 时，将 `pnpm exec` 换成 `npx`。

## 常用配置

### 导航与侧栏

`brand: false` 关闭预设的品牌信息，保留自己配置的作者和导航。新增 `docs/guide/README.md` 与 `docs/guide/start.md` 后，可以这样配置导航和侧栏。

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
      { text: '首页', icon: 'lucide:house', link: '/' },
      { text: '指南', icon: 'lucide:book-open', link: '/guide/' },
    ]),
    sidebar: defineVipSidebarConfig({
      '/guide/': ['README.md', 'start.md'],
    }),
  }, { brand: false }),
})
```

导航文字写在 `text`，图标名写在 `icon`。主题离线打包用到的 Lucide 图标。自定义卡片需要 SVG 或图片地址时，可在站点配置中从 `@142vip/vuepress` 导入 `iconSvg` 或 `iconDataUrl`。

### 开发时热更新

运行 `pnpm exec vuepress dev docs` 后保持终端开启。日常启动复用缓存，不需要 `--debug` 或 `--clean-cache`。

- 保存 Markdown 正文、页面引用的 Vue 组件或 `docs/.vuepress/styles/index.scss` 后，当前页面会局部更新。
- 新增、删除文章或修改标题时，按文件结构生成的侧栏、已启用的博客列表和本地搜索索引会重新计算。结构变化可能触发整页刷新。手写的导航和侧栏仍以配置为准。
- 修改 `vuepress.config.ts` 或它静态导入的本地配置文件时，开发服务自动重启。若改了端口，请打开终端打印的新地址。

### 大型文档站

只预览正文时，可在 `getVipHopeTheme` 的第一个参数里设置 `hotReload: false`，减少搜索索引和博客列表的重建。Markdown 正文和样式仍会热更新。

### 表格和联系入口

给 `VipTable` 添加 `searchable` 即可按已配置的列筛选，按 `Esc` 清空关键词。普通 Markdown 表格不会添加搜索框。

在 142VIP 站点中，正文已写入 `<VipContact />` 时，右下角不再重复显示「联系作者」。要在全站关闭悬浮入口，把 `getVipHopeTheme` 的第二个参数设为 `{ dock: { contact: false } }`。

### 从旧版升级

主题配置默认递归合并。要关闭默认搜索，请显式设置 `plugins: { slimsearch: false }`，不要依赖空对象覆盖默认值。

## 参考

- [使用手册](https://142vip.github.io/core-x/vuepress-demo/)
- [导航与侧栏](https://142vip.github.io/core-x/vuepress-demo/guide/configuration.html)
- [搭建博客](https://142vip.github.io/core-x/vuepress-demo/guide/blog.html)
- [Markdown 表格](https://142vip.github.io/core-x/vuepress-demo/guide/markdown/tables.html)
- [Mermaid 图表](https://142vip.github.io/core-x/vuepress-demo/example/mermaid-examples.html)
- [142VIP 站点配置](https://142vip.github.io/core-x/vuepress-demo/vip/)

## 许可证

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
