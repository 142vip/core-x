---
title: 隐藏贡献者
icon: ri:user-forbid-line
date: 2026-12-28
category:
  - 示例
  - 内容增强
tag:
  - 贡献者
contributors: false
---

# 隐藏贡献者

本页在 frontmatter 中设置 `contributors: false`，用于验证贡献者区块可以被隐藏。

## 预期表现

- 正文末尾不渲染贡献者标题与列表。
- 更新日志（如启用）与其他页面内容不受影响。

::: note 说明
`contributors: false` 同时兼容旧行为；`contributors: true` 会被包内归一化为正文末尾区块。
:::
