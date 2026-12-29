---
title: 代码与选项卡（示例）
icon: ri:code-box-line
date: 2026-12-28
category:
  - 示例
  - Markdown 语法
tag:
  - 代码
  - 选项卡
---

# 代码与选项卡（示例）

## 多语言代码选项卡

::: code-tabs#lang

@tab TypeScript
```ts
export interface DockLink {
  text: string
  link: string
}
```

@tab JavaScript
```js
export const dockLinks = [
  { text: '主题源码', link: 'https://github.com/142vip/core-x/tree/next/packages/vuepress' },
]
```

@tab Vue
```vue
<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<template>
  <div class="card">
    {{ title }}
  </div>
</template>
```

:::

## 内容选项卡

::: tabs

@tab 功能
- 联系作者面板
- 专栏外链扇形
- 外观切换与回到顶部

@tab 配置
```ts
getVipHopeTheme({}, {
  dock: {
    contact: true,
    columns: true,
  },
})
```

@tab 说明
选项卡内容支持任意 Markdown 块级语法。

:::

## 行号控制

```ts:no-line-numbers
const noLineNumbers = true
```

```ts
const withLineNumbers: boolean = true
const anotherLine: boolean = true
```

## 代码块组合

```json
{
  "scripts": {
    "dev": "vuepress dev docs --clean-cache",
    "build": "vuepress build docs"
  }
}
```

```bash:no-line-numbers
pnpm dev
pnpm build
```
