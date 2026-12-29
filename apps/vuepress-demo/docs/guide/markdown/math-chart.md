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

## 行内公式

质能方程 $E = mc^2$ 可以在行内渲染；阅读时间估算公式为 $t = \frac{n}{100}$。

## 块级公式

$$
\sum_{i=1}^{n} a_i = \frac{n(a_1 + a_n)}{2}
$$

$$
P(A \mid B) = \frac{P(B \mid A) \cdot P(A)}{P(B)}
$$

## Mermaid 流程图

```mermaid
flowchart TD
  A[defineVipVuepressConfig] --> B[getVipHopeTheme]
  B --> C[extends hopeTheme]
  C --> D[客户端修复与增强样式]
  D --> E[FloatingDock / MobileActions / GitContributors]
```

## Mermaid 时序图

```mermaid
sequenceDiagram
  participant U as 用户
  participant D as Dock
  participant P as 联系作者面板
  U->>D: 点击气泡按钮
  D->>P: 展开面板
  U->>D: 点击外部区域
  D->>P: 收起面板
```

## 上下标

- 上标：`@142vip/vuepress` 支持 H^2^O 写法的上标。
- 下标：`C~6~H~12~O~6~` 可以渲染下标。

::: tip 验证点
亮色 / 暗色模式下公式与图表底色、边框与文字对比度保持一致。
:::
