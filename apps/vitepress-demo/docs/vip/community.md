---
floatingContact: false
---

<script setup>
import { VipContactAuthor, VipOpenSource, VipTeam } from '@142vip/vitepress/components'
import { ref } from 'vue'

const showMedia = ref(true)
const showPins = ref(false)
</script>

# 团队与开源项目

`VipTeam`、`VipContactAuthor` 和 `VipOpenSource` 使用 142VIP 的成员、联系方式和贡献者数据。只想展示自己的 GitHub 仓库时，使用[仓库卡片](../example/open-source.md#添加自己的仓库)。

## 放在首页

在 `.vitepress/theme/index.ts` 中传入 `homePage` 对象后，团队和开源信息默认都会展示。以下示例只展示团队：

```ts
import defineVipExtendsTheme from '@142vip/vitepress/theme'

export default defineVipExtendsTheme(undefined, {
  homePage: {
    showTeam: true,
    showOpenSource: false,
  },
})
```

不传 `homePage` 或传 `false` 时，不会添加这些内容。`VipContactAuthor` 需单独引入。

## 在文章中使用

```vue
<script setup>
import { VipContactAuthor, VipOpenSource, VipTeam } from '@142vip/vitepress/components'
</script>

<template>
  <VipTeam />
  <VipContactAuthor :show-media="true" />
  <VipOpenSource :repo-names="['142vip/core-x']" :show-pins="false" />
</template>
```

勾选下方的「显示二维码和平台链接」，再切换深浅色模式。二维码的码点随背景切换，中心图标保留原色。取消勾选后，`VipContactAuthor` 只显示联系说明。

`repoNames` 只更改趋势图中的仓库，不会替换赞赏列表和贡献者。文章里已经放了仓库卡片时，把 `showPins` 设为 `false` 就能避免重复。

## 组件预览

<label><input v-model="showMedia" type="checkbox"> 显示二维码和平台链接</label>　
<label><input v-model="showPins" type="checkbox"> 显示内置仓库卡片</label>

<VipTeam />
<VipContactAuthor :show-media="showMedia" />
<VipOpenSource :repo-names="['142vip/core-x']" :show-pins="showPins" />
