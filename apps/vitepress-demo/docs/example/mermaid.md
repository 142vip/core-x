# Mermaid 图表

在 `defineVipVitepressConfig` 的第二个参数中开启 `mermaid`，主题就能把文章里的图表代码渲染为 `VipMermaid`。不必再安装 Markdown 图表插件。

## 开启图表

```ts [.vitepress/config.ts]
import { defineVipVitepressConfig } from '@142vip/vitepress'

export default defineVipVitepressConfig({
  srcDir: 'docs',
}, {
  brand: false,
  mermaid: { theme: 'neutral' },
})
```

`.vitepress/theme/index.ts` 使用[快速开始](../guide/start.md#配置站点)中的 `defineVipExtendsTheme()` 即可。写成 `mermaid: true` 时使用默认配色，省略或传 `false` 时不解析图表。

## 流程图

把下面的代码连同首尾三枚反引号一起放进文章：

````md
```mermaid
flowchart LR
  A[运行测试] --> B{通过吗}
  B -->|是| C[发布文档]
  B -->|否| D[修复问题]
```
````

```mermaid
flowchart LR
  A[运行测试] --> B{通过吗}
  B -->|是| C[发布文档]
  B -->|否| D[修复问题]
```

图能放进正文时直接显示。大图可以开启交互后拖动、缩放，或全屏查看。按 Esc 退出全屏。复制按钮保留 Markdown 代码围栏，不带主题参数。

## 单图配色

同一篇文章里，发布流程用站点的中性色，回滚流程改成 `forest`。在代码块首行的三个反引号后写 `mermaid theme=forest`。

```mermaid theme=forest
flowchart TB
  A[发现发布异常] --> B[切回上一版]
  B --> C[检查首页和文章链接]
```

浅色下优先使用单图指定的 `default`、`forest`、`neutral` 或 `base`。切换到深色后统一使用 `dark`。在浅色模式下写 `theme=dark` 会回退到站点主题。

## 时序图

`mmd` 是 `mermaid` 的简写。试着切换页面配色，再点图上的复制按钮查看源码。

```mmd theme=neutral
sequenceDiagram
  participant R as 读者
  participant S as 文档站
  participant I as 本地索引
  R->>S: 打开搜索框
  S->>I: 加载搜索数据
  I-->>S: 索引就绪
  R->>S: 输入关键词
  S-->>R: 显示匹配的文章
```

## 在 Vue 中使用

图表内容来自组件变量时，可以直接引入 `VipMermaid`。`code` 接收编码后的源码，不包含 Markdown 围栏。下面的示例与最后一张图使用同一段源码。

```vue
<script setup>
import { VipMermaid } from '@142vip/vitepress/components'

const source = 'flowchart LR; A[编写文章] --> B[生成静态页面] --> C[预览] --> D[发布]'
</script>

<template>
  <VipMermaid :code="encodeURIComponent(source)" theme="base" />
</template>
```

<VipMermaid :code="encodeURIComponent('flowchart LR; A[编写文章] --> B[生成静态页面] --> C[预览] --> D[发布]')" theme="base" />
