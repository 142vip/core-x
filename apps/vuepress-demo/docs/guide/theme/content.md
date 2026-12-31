---
title: 内容增强
icon: ri:article-line
date: 2026-12-28
category:
  - 指南
  - 主题功能
tag:
  - 贡献者
  - 更新日志
---

# 内容增强

`enhance.content` 控制表格和代码块样式、日期格式、更新日志、贡献者列表和翻页链接。要关闭单篇文章的日志，在 frontmatter 中写 `changelog: false`。

## 贡献者无序列表

- 默认按上下排列展示，不提供点击跳转。
- 最多直接展示 5 位贡献者。
- 超过 5 位时折叠，底部出现「展开全部（N 位）」胶囊按钮，用户主动展开查看全部。

## 自定义贡献者

没有 Git 历史的页面也能显示贡献者。在页面开头的 frontmatter 中指定名单：

```yaml
contributors:
  - name: 储凡
  - name: 142vip
    avatar: https://example.com/avatar.png
```

`contributors: false` 会隐藏当前页面的贡献者区块。

## 页脚时间

「最近更新」显示这篇文章最后一次提交的时间，例如 `最近更新: 2026/12/29 13:50`。它在翻页链接上方靠右显示，和「查看日志」是两个独立的开关。

```ts
getVipHopeTheme({
  lastUpdated: true,
  changelog: false,
  contributors: false,
})
```

只想隐藏某篇文章的时间，在这篇文章的 frontmatter 里写 `lastUpdated: false`。如果看不到时间，先确认文件已经提交，构建时也能读取 Git 历史。

## 验证页面

- [贡献者折叠（7 位）](../../example/contributors-demo.md)：默认展示 5 位，可展开 / 收起全部 7 位。
- [隐藏贡献者](../../example/contributors-hidden.md)：通过 `contributors: false` 隐藏。
- 已提交的普通页面：由 `@vuepress/plugin-git` 根据提交历史生成贡献者。

::: tip 更新日志
打开[排版与更新日志](../../example/test-1.md)，点击文末的「查看日志」，可展开或收起最近 10 条提交。日期按北京时间显示，例如 `2026-01-04`。摘要保留首行中的链接、强调和行内代码，空间不够时显示省略号。
:::

## 验证步骤

1. 打开贡献者折叠页面，确认列表上下排列、头像与名称对齐。
2. 点击「展开全部（7 位）」查看第 6、7 位，再点击「收起」恢复。
3. 切换路由后返回，确认折叠状态已重置。
4. 打开隐藏贡献者页面，确认正文末尾没有贡献者区块。
