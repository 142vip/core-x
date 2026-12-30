---
title: 公式与图表
icon: ri:function-line
date: 2026-12-28
category:
  - 指南
  - Markdown 增强
tag:
  - 数学公式
  - Mermaid
---

<script setup>
import { computed, ref } from 'vue'
import CacheSequence from '../../.vuepress/components/CacheSequence.vue'

const mode = ref('flow')
const diagrams = {
  flow: 'flowchart LR; A[编辑] --> B[校对] --> C[发布]',
  vertical: 'flowchart TD; A[编辑] --> B[校对] --> C[发布]',
  broken: 'flowchart LR; A[未闭合',
}
const source = computed(() => diagrams[mode.value])
</script>

# 公式与图表

使用 `getVipHopeTheme()` 后，文章里可以直接写 KaTeX 公式和 Mermaid 图表，不需要另装 Markdown 插件。

想直接套用写法？[Mermaid 图表示例](../../example/mermaid-examples.md)里有审稿流程、数据库表关系、排期和每周发文量等案例。

## 开启图表

```ts [vuepress.config.ts]
import { defineVipVuepressConfig, getVipHopeTheme } from '@142vip/vuepress'

export default defineVipVuepressConfig({
  theme: getVipHopeTheme({
    markdown: { mermaid: true },
  }),
})
```

上例显式写出了默认值。已有站点如果关过 `enhance.content`，请在 `getVipHopeTheme` 的第二个参数里恢复 `{ enhance: { content: true } }`。否则图表会沿用原插件的预览方式。

## 用代码画图

下面是文档发布前的检查流程。第一行的 `LR` 表示从左往右，方括号表示步骤，花括号表示判断条件。修改文字后，连线会随节点重新排布。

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

看「通过吗」右侧的两条分支：它们从同一个顶点出发，指向两个矩形的左边中点。切换导航栏的主题色，看看连线、箭头和节点的颜色是否一起变化。点击图表右上角的加号放大，再拖动画布查看分支。

## 公式与上下标

行内公式用一对 `$` 包围，例如 `$E = mc^2$` 显示为 $E = mc^2$。单独成行的公式用两对 `$$` 包围。等差数列的前 $n$ 项和为：

$$
\sum_{i=1}^{n} a_i = \frac{n(a_1 + a_n)}{2}
$$

短文本也可以直接写上下标：`x^2^` 显示为 x^2^，`H~2~O` 显示为 H~2~O。

## 思维导图

图表使用 `mermaid` 代码块，第一行指定图表类型。例如，下面的导图用缩进表示层级：

````md
```mermaid
mindmap
  root(网络请求)
    发送前
      解析域名
      建立连接
    收到响应
      检查状态码
      读取响应体
```
````

```mermaid
mindmap
  root(网络请求)
    发送前
      解析域名
      建立连接
    收到响应
      检查状态码
      读取响应体
```

## 流程图

用 `flowchart TD` 从上往下画。以下流程适用于约定成功时返回 JSON 的接口。

```mermaid
flowchart TD
  A[发起请求] --> B{收到响应吗}
  B -->|否| C[处理网络错误]
  B -->|是| D{状态码为 2xx 吗}
  D -->|否| E[处理 HTTP 错误]
  D -->|是| F[解析 JSON]
```

## 时序图

浏览器再次请求文章时，把上次收到的 ETag 放在 `If-None-Match` 请求头里。切换下面的「文章状态」，看看服务器什么时候可以省去响应正文。

<CacheSequence />

第一次请求拿到 `ETag: "v1"`。再次请求时，如果文章没变，服务器返回 `304`，浏览器复用缓存的正文；如果文章已更新，服务器返回 `200` 和新的正文。

下面是组件源码。`VipMermaid` 的 `source` 不包含代码围栏。消息里用 `<br/>` 把请求头单独放一行，手机上更容易对照。参与者较多时，点「全屏查看」，放大后拖动到要对照的两列。

@[code vue](@demo/docs/.vuepress/components/CacheSequence.vue)

静态时序图用 `sequenceDiagram` 开头。下面用 `mmd` 简写画出首次请求。简写和 `VipMermaid` 都需要默认开启的 `enhance.content` 和 `markdown.mermaid`。

```mmd
sequenceDiagram
  participant B as 浏览器
  participant S as 服务器
  B->>S: GET /article
  S-->>B: 200 OK，正文和 ETag
```

## 切换图源和排错

展开「试一下」，先从横向切到纵向，再选择「缺少右括号」。最后一个示例特意漏写了 `]`，只有这张图会提示解析失败。切回「横向」就能恢复，不用刷新页面。

::: details 试一下
<VipSelect v-model="mode" label="图表源码" :options="{ flow: '横向', vertical: '纵向', broken: '缺少右括号' }" />

<VipMermaid :source="source" />
:::

`source` 直接接收 Mermaid 文本。想换成自己的图，只需改 `diagrams` 里的字符串，不要加反引号围栏。

```vue
<script setup>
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
  <VipMermaid :source="source" />
</template>
```

## ECharts

用 `echarts` 代码块写 JSON。下面是五轮查找的示例数据，横轴为轮次，纵轴为剩余候选数。每轮排除一半，==第 5 轮只剩 1 项==。

```echarts
{
  "grid": { "left": 36, "right": 16, "top": 24, "bottom": 36 },
  "tooltip": { "trigger": "axis" },
  "xAxis": { "type": "category", "data": ["1", "2", "3", "4", "5"] },
  "yAxis": { "type": "value", "minInterval": 1 },
  "series": [{ "type": "bar", "data": [16, 8, 4, 2, 1], "barMaxWidth": 44 }]
}
```

ECharts 支持触摸查看数据。需要关闭时设置 `markdown: { echarts: false }`。

## 预览与下载

图表右上角的百分比表示当前缩放比例，点击即可还原并居中。全屏时按 `Esc` 或点右上角的关闭按钮，返回打开前的阅读位置。若在全屏时旋转手机，退出后会按新的正文宽度重新居中。下载的 SVG 保留整张图，不受当前缩放比例影响。打印时不显示操作按钮。要关闭 Mermaid，在 `getVipHopeTheme` 的第一个参数中设置 `markdown: { mermaid: false }`。

### 哪些图片可以放大？

点击下方的网络图标查看原图，再点右上角的关闭按钮或按 `Esc` 返回。第二个图标加了 `no-view`，点击不会打开查看器。

<img src="/network.svg" width="80" height="80" alt="可预览的网络图标">

<img src="/network.svg" width="32" height="32" alt="不参与预览的网络图标" no-view>

```md
![网络图标](/network.svg)

<img src="/network.svg" width="32" height="32" alt="网络图标" no-view>
```
