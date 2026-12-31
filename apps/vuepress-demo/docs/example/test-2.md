---
title: 页面元信息
icon: ri:file-list-2-line
pageInfo: [Author, Original, Date, Category, Tag, ReadingTime]
isOriginal: true
author:
  - name: 储凡
    url: https://github.com/mmdapl
date: 2026-12-28
category:
  - 示例
  - 元信息
tag:
  - pageInfo
  - frontmatter
---

# 页面元信息

标题下方的信息来自页面的 frontmatter。修改下方字段后重新构建，对照作者链接、分类、标签与阅读时间。

## 元信息验证

页面上方的信息行应展示作者、原创标识、写作日期、分类、标签与阅读时间；移动端换行后间距保持一致。

## 内容区块

```yaml
pageInfo: [Author, Original, Date, Category, Tag, ReadingTime]
isOriginal: true
author:
  - name: 储凡
    url: https://github.com/mmdapl
category: [示例, 元信息]
tag: [pageInfo, frontmatter]
```

### 补充说明

本页标题数量较少，可用于检查短页面目录与右侧边栏的留白。
