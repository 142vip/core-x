<script setup>
import { VipMermaid, VipSelect } from '@142vip/vitepress/components'
import { computed, ref } from 'vue'

const mode = ref('flow')
const diagrams = {
  flow: 'flowchart LR; A[编辑] --> B[校对] --> C[发布]',
  vertical: 'flowchart TD; A[编辑] --> B[校对] --> C[发布]',
  broken: 'flowchart LR; A[未闭合',
}
const source = computed(() => diagrams[mode.value])
</script>

# Mermaid 图表

在 `defineVipVitepressConfig` 的第二个参数中开启 `mermaid`，主题就能把文章里的图表代码渲染为 `VipMermaid`。不必再安装 Markdown 图表插件。

已经开启图表？去 [Mermaid 图表示例](./mermaid-examples.md)查看思维导图、数据库表关系、甘特图和统计图等案例。

## 开启图表

```ts [.vitepress/config.ts]
import { defineVipVitepressConfig } from '@142vip/vitepress'

export default defineVipVitepressConfig({
  srcDir: 'docs',
}, {
  brand: false,
  mermaid: true,
})
```

主题入口负责注册 `VipMermaid`。已经使用下面的主题时，不要再手动注册一次。

```ts [.vitepress/theme/index.ts]
import defineVipExtendsTheme from '@142vip/vitepress/theme'

export default defineVipExtendsTheme()
```

`mermaid: true` 让流程图跟随站点配色。省略或传 `false` 时不解析图表。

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

方括号画出矩形步骤，花括号画出菱形判断。「是」和「否」从菱形的右顶点分出，箭头指向矩形的左边中点。切换导航栏的主题色，节点、连线和箭头一起换色。

图表会按正文宽度等比缩放。右上角的加号用于放大，拖动画布查看细节，点百分比还原。打开全屏后可以单独调整视野，按 `Esc` 或点右上角的关闭按钮返回正文。复制按钮保留 Markdown 代码围栏，不带主题参数。

## 单图配色

发布流程沿用站点主题色，回滚流程改用 `forest` 的绿色。在代码块首行的三个反引号后写 `mermaid theme=forest`。

```mermaid theme=forest
flowchart TB
  A[发现发布异常] --> B[切回上一版]
  B --> C[检查首页和文章链接]
```

要让整个站点使用中性色，把第二个参数改为 `{ brand: false, mermaid: { theme: 'neutral' } }`。浅色下优先使用单图指定的 `default`、`forest`、`neutral` 或 `base`。切换到深色后统一使用 `dark`。在浅色模式下写 `theme=dark` 会回退到站点主题。

## 时序图

`mmd` 是 `mermaid` 的简写。图里的虚线表示返回结果。手机上全屏后可用双指缩放，单指拖动到要查看的列。消息太长时，用 `<br/>` 在合适的位置换行。

```mmd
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

图表内容来自组件变量时，可以直接引入 `VipMermaid`。`code` 接收编码后的源码，不包含 Markdown 围栏。下面的示例与紧随其后的流程图使用同一段源码。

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

## 切换图源和排错

展开「试一下」，先从横向切到纵向，再选择「缺少右括号」。最后一个示例特意漏写了 `]`，只有这张图会提示解析失败。切回「横向」就能恢复，不用刷新页面。

::: details 试一下
<VipSelect v-model="mode" label="图表源码" :options="{ flow: '横向', vertical: '纵向', broken: '缺少右括号' }" />

<VipMermaid :code="encodeURIComponent(source)" />
:::

`code` 接收经过 `encodeURIComponent` 编码的文本。想换成自己的图，只需改 `diagrams` 里的字符串，不要加反引号围栏。

```vue
<script setup>
import { VipMermaid, VipSelect } from '@142vip/vitepress/components'
import { computed, ref } from 'vue'

const mode = ref('flow')
const diagrams = {
  flow: 'flowchart LR; A[编辑] --> B[校对] --> C[发布]',
  vertical: 'flowchart TD; A[编辑] --> B[校对] --> C[发布]',
  broken: 'flowchart LR; A[未闭合',
}
const source = computed(() => diagrams[mode.value])
</script>

<template>
  <VipSelect v-model="mode" label="图表源码" :options="{ flow: '横向', vertical: '纵向', broken: '缺少右括号' }" />
  <VipMermaid :code="encodeURIComponent(source)" />
</template>
```
