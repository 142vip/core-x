# 导航与搜索

文章标题改了，顶部菜单和侧栏往往要改两次。用一份 `posts` 数组就可以同时生成这两处链接。`defineVipNavbarConfig` 和 `defineVipSidebarConfig` 负责 TypeScript 类型提示，不会扫描目录。

## 共用文章列表

在 `docs/posts/` 下新建 `release.md` 和 `rollback.md`，分别写上一级标题「发布文档」和「回滚版本」。站点配置如下：

```ts [.vitepress/config.ts]
import {
  defineVipNavbarConfig,
  defineVipSidebarConfig,
  defineVipVitepressConfig,
  zhLocalSearch,
} from '@142vip/vitepress'

const posts = [
  { text: '发布文档', link: '/posts/release' },
  { text: '回滚版本', link: '/posts/rollback' },
]

export default defineVipVitepressConfig({
  title: '开发笔记',
  srcDir: 'docs',
  themeConfig: {
    nav: defineVipNavbarConfig([
      { text: '发布手册', items: posts, activeMatch: '^/posts/' },
    ]),
    sidebar: {
      '/posts/': defineVipSidebarConfig([
        { text: '发布手册', items: posts },
      ]),
    },
    search: zhLocalSearch,
    backTop: true,
  },
}, { brand: false, mermaid: true })
```

打开「发布文档」，侧栏会列出两篇文章。返回首页时看不到这组侧栏，因为它只匹配 `/posts/`。如果所有页面都需要相同的侧栏，把 `defineVipSidebarConfig(...)` 返回的数组直接赋给 `sidebar`。

分组默认展开且没有折叠按钮。需要折叠按钮时，加上 `collapsed: false` 表示默认展开，`collapsed: true` 表示默认收起。

## 下拉菜单分组

本站的「通用功能」按用途分组。桌面端点「通用功能 → 正文排版」，再点「Mermaid 图表示例」。同一级只展开一组，短屏和触屏设备在列表内展开。手机上点右上角菜单，依次展开「通用功能 → 正文排版」，选择页面后菜单自动关闭。收起分类时，键盘会跳过其中的链接。把上例的 `nav` 换成下面的配置，就可以把两篇文章分开放：

```ts
const nav = defineVipNavbarConfig([
  {
    text: '发布手册',
    items: [
      { text: '上线', items: [posts[0]] },
      { text: '故障处理', items: [posts[1]] },
    ],
  },
])
```

桌面端按 `Tab` 聚焦栏目，按向下键进入第一项。用上下键选择条目，向右键进入子菜单，向左键或 `Esc` 返回上一级。再次点击栏目或点击面板外部会关闭整个菜单。

已经列出所有子页时，不必再给父级写 `activeMatch`。如果目录里另有不在菜单中的文章，可以给对应栏目设 `activeMatch: '^/posts/'`。不要把同一路径分给两个栏目。

## 中文本地搜索

`zhLocalSearch` 已包含 `provider: 'local'` 和搜索框、结果页的中文文案。打开本站搜索框，输入 `VipProjectTable`，用方向键选中「项目目录」，按回车即可进入示例。

点输入框右侧的列表图标，切换标题和摘要视图。标题左侧是所属文章或上级小节，命中词用主题色标出。

需要默认显示搜索摘要时，保留 `options` 里的中文翻译，只改 `detailedView`：

```ts
import { zhLocalSearch } from '@142vip/vitepress'

const search = {
  ...zhLocalSearch,
  options: {
    ...zhLocalSearch.options,
    detailedView: true,
  },
}
```

将上面的 `search` 放到 `themeConfig.search`。单篇文章可在文件开头写 `search: false` 排除索引，但知道网址的读者仍能访问文章。

## 已有 Algolia 索引

`zhSearch` 只提供 Algolia 的中文文案，不包含索引和密钥。下面的配置替换本地搜索，不需要同时引入 `zhLocalSearch`。

```ts [.vitepress/config.ts]
import { defineVipVitepressConfig, zhSearch } from '@142vip/vitepress'

export default defineVipVitepressConfig({
  srcDir: 'docs',
  themeConfig: {
    search: {
      provider: 'algolia',
      options: {
        appId: process.env.ALGOLIA_APP_ID ?? '',
        indexName: process.env.ALGOLIA_INDEX_NAME ?? '',
        apiKey: process.env.ALGOLIA_SEARCH_KEY ?? '',
        locales: zhSearch,
      },
    },
  },
}, { brand: false })
```

在启动或构建前设置这三个环境变量。搜索配置会发给浏览器，`ALGOLIA_SEARCH_KEY` 只能使用允许公开、仅有搜索权限的密钥。不要填写管理密钥。
