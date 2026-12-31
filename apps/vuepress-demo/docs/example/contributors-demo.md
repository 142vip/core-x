---
title: 贡献者折叠（7 位）
icon: ri:group-line
date: 2026-12-28
category:
  - 示例
  - 内容增强
tag:
  - 贡献者
  - 折叠
contributors:
  - name: 储凡
    avatar: https://fastly.jsdelivr.net/gh/142vip/cdn_service@main/apps/media/svg/vip-logo.svg
  - name: 142vip
    avatar: https://fastly.jsdelivr.net/gh/142vip/cdn_service@main/apps/media/icons/vip-favicon.ico
  - name: 贡献者三号
  - name: 贡献者四号
  - name: 贡献者五号
  - name: 贡献者六号
  - name: 贡献者七号
---

# 贡献者折叠（7 位）

本页在 `contributors` 中列出 7 位贡献者。滚动到文末，点击「展开全部（7 位）」查看最后两位。

## 预期表现

- 正文末尾展示「贡献者」二级标题区块。
- 无序列表默认只展示前 5 位，上下排列、不带链接。
- 列表下方出现「展开全部（7 位）」胶囊按钮，点击后展示全部 7 位并切换为「收起」。
- 点击「收起」恢复为前 5 位；路由切换后折叠状态重置。

## 其他验证点

1. 头像条目与纯文字条目的对齐。
2. 亮色 / 暗色模式下 `::marker` 与列表文字的颜色。
3. 按钮的悬停、按下与键盘 `focus-visible` 状态。

::: tip 提示
若不指定 `contributors` 数组，则使用页面 Git 提交历史生成的贡献者列表；`contributors: false` 可隐藏整个区块。
:::
