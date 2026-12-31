---
title: GitHub 仓库卡片
description: 在文章中展示公开仓库，设置卡片布局、明暗配色和跳转地址。
---

<script setup>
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

这里的下拉框使用 `VipSelect`。用方向键移动，按回车确认；按 Esc 保留原来的选项。使用默认主题时，两个组件都已注册。下面用同一个 `layout` 连接选择器和仓库卡片：

```vue
<script setup>
import { ref } from 'vue'

const layout = ref('auto')
</script>

<template>
  <VipSelect v-model="layout" label="布局" :options="{ auto: '自适应', grid: '网格', scroll: '横向滚动' }" />
  <VipGithubPins :layout="layout" :items="[{ username: 'vuejs', repo: 'core' }]" />
</template>
```

## 添加自己的仓库

使用 `getVipHopeTheme()` 后，直接在 Markdown 中写组件标签，不用再导入。仓库不属于 142vip 时，记得填写 `username`。

```md
<VipGithubPins
  title="文档工具"
  layout="auto"
  :items="[
    { username: 'vuejs', repo: 'vitepress' },
    { username: 'vuepress', repo: 'core', alt: 'VuePress 核心' },
  ]"
/>
```

| 属性 | 写法 |
| --- | --- |
| `items` | 每项至少填 `repo`；`username` 默认是 `142vip`，`href` 和 `alt` 可分别指定跳转地址与图片说明 |
| `title` | 留空时不额外显示标题 |
| `layout` | `auto` 按卡片宽度排列；`grid` 最多三列；`scroll` 在容器不足 540px 时改为单列 |
| `theme` | `auto` 随站点切换，也可以固定为 `light` 或 `dark` |

卡片按原图比例缩放，简介较长时会增高。想让读者在窄屏上也能读清简介，优先用 `auto`，不要给图片指定固定高度。

## 图片加载失败时

卡片图片由 GitHub Stats Extended 提供，加载失败时显示仓库名和链接。若站点不能向第三方发送仓库名，请改用普通 Markdown 链接，不要把内部仓库填进 `items`。
