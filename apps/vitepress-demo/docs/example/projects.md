<script setup>
import { VipProjectTable } from '@142vip/vitepress/components'
import { ref } from 'vue'
import { data as projects } from '../../.vitepress/theme/data/projects.data'

const border = ref(true)
const stripe = ref(true)
const compact = ref(false)
const empty = ref(false)
</script>

# 项目目录

`VipProjectTable` 把项目名称、版本、说明和常用链接放在一张表里。试着搜索 `@142vip/vuepress`，再按 Esc 清空。也可以输入 `alpha` 或「主题」，看看哪些行会留下来。

<label><input v-model="border" type="checkbox"> 边框</label>
<label><input v-model="stripe" type="checkbox"> 斑马纹</label>
<label><input v-model="compact" type="checkbox"> 紧凑行距</label>　
<label><input v-model="empty" type="checkbox"> 模拟空目录</label>

<VipProjectTable title="文档工具" :data="empty ? [] : projects" :compact="compact" :border="border" :stripe="stripe" header empty-text="当前工作区还没有文档项目" searchable />

## 手写项目数据

只有一两个项目时，直接传数组即可。下面是一个完整的 `ProjectList.vue`，不需要工作区、数据加载器或额外的 UI 库。版本号是示例值，请换成自己项目的版本。

```vue [ProjectList.vue]
<script setup lang="ts">
import type { VipProject } from '@142vip/vitepress'
import { VipProjectTable } from '@142vip/vitepress/components'

const repo = 'https://github.com/142vip/core-x'
const dir = 'packages/vitepress'
const projects: VipProject[] = [{
  name: '@142vip/vitepress',
  version: '0.0.1-alpha.35',
  description: '为 `VitePress` 添加**项目目录**',
  sourceCode: `${repo}/tree/next/${dir}`,
  readme: `${repo}/blob/next/${dir}/README.md`,
  changelog: `${repo}/blob/next/${dir}/CHANGELOG.md`,
}]
</script>

<template>
  <VipProjectTable title="文档工具" :data="projects" border stripe header searchable />
</template>
```

在同目录的 Markdown 文件里引入组件：

```md
<script setup>
import ProjectList from './ProjectList.vue'
</script>

<ProjectList />
```

说明列 `description` 支持行内代码、强调、删除线和链接，不解析图片或原始 HTML。上例中，`VitePress` 显示为行内代码，**项目目录**显示为粗体。

## 表格选项

| 属性 | 默认值 | 用途 |
| --- | --- | --- |
| `data` | 必填 | 类型为 `VipProject[]`，按传入顺序展示 |
| `title` | 项目目录 | 已有 Markdown 标题时传空字符串 |
| `searchable` | `false` | 按名称、说明和版本筛选，忽略大小写 |
| `border` | `false` | 显示外框，四列布局下同时显示列线 |
| `stripe` | `false` | 给偶数行加底色 |
| `header` | `false` | 给表头加底色，不改变手机端的分行布局 |
| `hover` | `true` | 鼠标经过或键盘聚焦行内链接时高亮整行 |
| `size` | `default` | `small` 紧凑、`default` 标准、`large` 宽松 |
| `compact` | `false` | 等同于 `size="small"`，已指定 `size` 时忽略 |
| `emptyText` | 暂无项目 | 数据为空时显示的文案，不影响筛选无结果的提示 |

同一张表在[首页](../index.md#project-table)通常分四列，放进带侧栏的正文时，说明移到名称下方。手机上操作链接另起一行，无需横向拖动。

## 版本号跳到哪里

默认点击版本号会打开 `https://www.npmjs.com/package/包名`。也可以在单条记录上设置以下字段：

| 字段 | 示例 | 效果 |
| --- | --- | --- |
| `npm` | `'https://example.org/releases'` | 改用指定的版本地址 |
| `private` | `true` | 版本只显示文字，即使填写 `npm` 也不跳转 |
| `id` | `'工具'` | 在项目名前显示分组标记 |

本页最后一行的 `vitepress-demo` 不发布到 npm，因此版本号没有链接。`private` 不会隐藏源码、日志或文档，公开页面只应使用允许公开的项目。

## 从工作区读取版本

多个包一起发版时，手写版本号很容易漏改。本页的数据由 `.vitepress/theme/data/projects.data.ts` 在构建时生成，版本取自当前检出的清单，并非 npm 上的最新版本。

`resolveWorkspacePackageMaps` 接收两个“文件路径到清单”的映射，分别对应 `packages` 和 `apps`。它按**目录名**索引，不按包名索引：

```ts
import { resolveWorkspacePackageMaps } from '@142vip/vitepress/workspace'

const { packagesByDir } = resolveWorkspacePackageMaps({
  'packages/docs/package.json': {
    name: '@example/manual',
    description: '使用手册',
    version: '1.2.0',
  },
}, {})

console.log(packagesByDir.docs.name) // @example/manual
```

只有包、没有应用时，第二个参数传 `{}`。下面是本站实际使用的数据加载器。迁移到其他仓库时，调整清单的导入路径、仓库地址和分支名。只返回展示字段，不要把整份清单传给浏览器。

::: details 查看本站的数据加载器
<<< ../../.vitepress/theme/data/projects.data.ts
:::

## 传给首页

把下面的配置放在 `.vitepress/theme/index.ts`，并在 `docs/index.md` 的页首声明 `layout: home`。`tables` 接收多张表，每张表都可独立开启筛选和紧凑行距。

```ts
import defineVipExtendsTheme from '@142vip/vitepress/theme'
import { data as projects } from './data/projects.data'

export default defineVipExtendsTheme(undefined, {
  homePage: {
    tables: [
      { id: 'tools', title: '文档工具', data: projects, searchable: true },
    ],
    showTeam: false,
    showOpenSource: false,
  },
})
```

`#tools` 指向这张表，`#project-table` 指向整组表格。修改 `homePage.tableSectionId` 可以给整组表格换一个锚点。只需要项目表时，保留最后两个 `false`，避免附带团队和开源信息。
