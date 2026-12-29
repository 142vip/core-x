---
title: 任务列表、脚注与公式
icon: ri:checkbox-line
date: 2026-12-28
category:
  - 示例
  - Markdown 语法
tag:
  - 任务列表
  - 脚注
  - 数学公式
  - Mermaid
---

# 任务列表、脚注与公式

## 任务列表

- [x] 切换深浅模式
- [x] 右下角 Dock 紧凑面板
- [x] 贡献者折叠展开
- [ ] 检查长表格能否横向滚动

## 脚注

`@142vip/vuepress` 是 core-x 中的主题封装包[^1]，演示站位于 `apps/vuepress-demo`[^2]。

[^1]: 在 `vuepress.config.ts` 里用 `getVipHopeTheme` 配置主题。
[^2]: 在仓库根目录运行 `pnpm --dir apps/vuepress-demo dev` 可预览本页。

## 数学公式

行内公式：$a^2 + b^2 = c^2$

块级公式：

$$
\int_{0}^{\infty} e^{-x^2} \, dx = \frac{\sqrt{\pi}}{2}
$$

## Mermaid 图表

```mermaid
graph LR
  A[Markdown] --> B[VuePress]
  C["@142vip/vuepress"] --> B
  B --> D[静态页面]
```

## 上下标与对齐

- 上标：x^2^ + y^2^ = z^2^
- 下标：H~2~O 是水分子

::: center
居中对齐的文本块。
:::

## 表格与引用

| 语法 | 是否启用 |
| --- | --- |
| 任务列表 | 是 |
| 脚注 | 是 |
| 公式 | 是 |
| Mermaid | 是 |

> 脚注需要启用 `markdown.footnote`。本页的配置见[主题配置](../guide/configuration.md)。
