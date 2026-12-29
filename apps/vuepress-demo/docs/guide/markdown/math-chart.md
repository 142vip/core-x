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

# 公式与图表

包内默认开启 KaTeX 数学公式与 Mermaid 图表。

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

用 `sequenceDiagram` 表示先后顺序。下面是浏览器使用缓存副本的一次条件请求。

```mermaid
sequenceDiagram
  participant B as 浏览器
  participant S as 服务器
  B->>S: GET /article
  S-->>B: 200 OK，正文和 ETag
  B->>S: GET /article，携带 If-None-Match
  S-->>B: 304 Not Modified
  B->>B: 使用缓存的正文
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

Mermaid 图表上方有预览和下载按钮。打开预览后，点击画面或按 `Esc` 返回正文。打印时不显示操作按钮。要关闭 Mermaid，在 `getVipHopeTheme` 的第一个参数中设置 `markdown: { mermaid: false }`。

### 哪些图片可以放大？

点击下方的网络图标查看原图，再点右上角的关闭按钮或按 `Esc` 返回。第二个图标加了 `no-view`，点击不会打开查看器。

<img src="/network.svg" width="80" height="80" alt="可预览的网络图标">

<img src="/network.svg" width="32" height="32" alt="不参与预览的网络图标" no-view>

```md
![网络图标](/network.svg)

<img src="/network.svg" width="32" height="32" alt="网络图标" no-view>
```
