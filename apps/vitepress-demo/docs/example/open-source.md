<script setup>
import { VipGithubPins } from '@142vip/vitepress/components'
import { ref } from 'vue'

const layout = ref('auto')
const theme = ref('auto')
const items = [
  { username: 'vuejs', repo: 'core' },
  { username: 'vitejs', repo: 'vite' },
  { username: 'mermaid-js', repo: 'mermaid' },
]
</script>

# GitHub 仓库卡片

用 `VipGithubPins` 在文章中列出相关仓库。下面选了 Vue、Vite 和 Mermaid。切换布局和配色，可以看到同一组仓库在不同设置下的显示效果。

## 选择布局

<label>布局 <select v-model="layout"><option value="auto">自适应</option><option value="grid">网格</option><option value="scroll">横向滚动</option></select></label>
<label>配色 <select v-model="theme"><option value="auto">跟随站点</option><option value="light">浅色</option><option value="dark">深色</option></select></label>

<VipGithubPins :items="items" :layout="layout" :theme="theme" />

## 添加自己的仓库

将下例写成一个 Vue 组件，或把 `<script setup>` 和 `<VipGithubPins />` 直接放进 Markdown。换仓库时同时修改 `username` 和 `repo`。如果只传 `repo`，组件默认会查找 `142vip` 组织下的同名仓库。

```vue
<script setup>
import { VipGithubPins } from '@142vip/vitepress/components'

const items = [
  { username: 'vuejs', repo: 'core' },
  { username: 'vitejs', repo: 'vite' },
  { username: 'mermaid-js', repo: 'mermaid' },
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

## 只展示仓库链接

卡片图片由 GitHub Stats Extended 提供，加载失败时显示仓库名和链接。若站点不能向第三方发送仓库名，改用[项目目录](./projects.md)，不要把内部仓库填进 `items`。

<style scoped>
label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0 16px 8px 0;
  font-size: 14px;
}
select {
  appearance: auto;
  padding: 6px 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
}
</style>
