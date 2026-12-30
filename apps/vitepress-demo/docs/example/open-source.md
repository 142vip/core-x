<script setup>
import { VipGithubPins, VipSelect } from '@142vip/vitepress/components'
import { ref } from 'vue'

const layout = ref('auto')
const theme = ref('auto')
const items = [
  { username: 'vuejs', repo: 'core' },
  { username: 'vitejs', repo: 'vite' },
  { username: 'mermaid-js', repo: 'mermaid' },
  { username: 'vuejs', repo: 'vitepress' },
]
</script>

# GitHub 仓库卡片

下面用 `VipGithubPins` 展示四个公开仓库。切到「横向滚动」后缩窄窗口，正文宽度不足 540px 时，卡片会自动排成一列。

## 选择布局

<div class="vip-select-row">
  <VipSelect v-model="layout" label="布局" :options="{ auto: '自适应', grid: '网格', scroll: '横向滚动' }" />
  <VipSelect v-model="theme" label="配色" :options="{ auto: '跟随站点', light: '浅色', dark: '深色' }" />
</div>

<VipGithubPins :items="items" :layout="layout" :theme="theme" />

这里的下拉框使用 `VipSelect`。用方向键移动，按回车确认；按 Esc 保留原来的选项。两个组件都从 `@142vip/vitepress/components` 导入。下面用同一个 `layout` 连接选择器和仓库卡片：

```vue
<script setup>
import { VipGithubPins, VipSelect } from '@142vip/vitepress/components'
import { ref } from 'vue'

const layout = ref('auto')
</script>

<template>
  <VipSelect v-model="layout" label="布局" :options="{ auto: '自适应', grid: '网格', scroll: '横向滚动' }" />
  <VipGithubPins :layout="layout" :items="[{ username: 'vuejs', repo: 'core' }]" />
</template>
```

## 添加自己的仓库

将下例写成一个 Vue 组件，或把 `<script setup>` 和 `<VipGithubPins />` 直接放进 Markdown。换仓库时同时修改 `username` 和 `repo`。如果只传 `repo`，组件默认会查找 `142vip` 组织下的同名仓库。

```vue
<script setup>
import { VipGithubPins } from '@142vip/vitepress/components'

const items = [
  { username: 'vuejs', repo: 'core' },
  { username: 'vitejs', repo: 'vite' },
  { username: 'mermaid-js', repo: 'mermaid' },
  { username: 'vuejs', repo: 'vitepress' },
]
</script>

<template>
  <VipGithubPins :items="items" layout="auto" theme="auto" />
</template>
```

| 属性 | 写法 |
| --- | --- |
| `items` | 每项至少填 `repo`；`username` 默认是 `142vip`，`href` 和 `alt` 可分别指定跳转地址与图片说明 |
| `title` | 留空时不额外显示标题 |
| `layout` | `auto` 按卡片宽度排列；`grid` 最多三列；`scroll` 在容器不足 540px 时改为单列 |
| `theme` | `auto` 随站点切换，也可以固定为 `light` 或 `dark` |

卡片按原图比例缩放，简介较长时会增高。想让读者在窄屏上也能读清简介，优先用 `auto`，不要给图片指定固定高度。

## 图片加载失败时

卡片图片由 GitHub Stats Extended 提供，加载失败时显示仓库名和链接。若站点不能向第三方发送仓库名，改用[项目目录](./projects.md)，不要把内部仓库填进 `items`。
