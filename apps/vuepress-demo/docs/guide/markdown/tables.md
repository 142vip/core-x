---
title: 表格与对齐
icon: lucide:table-2
---

<script setup>
import { reactive, ref } from 'vue'
import { columns, initialOptions, releases, switches } from '../../../../../shared/docs-examples/table'

const empty = ref(false)
const options = reactive({ ...initialOptions })
</script>

# 表格与对齐

每列的对齐方式由表头下方的冒号决定。名称靠左，状态居中，数量靠右。下面两张表都是普通 Markdown，不需要注册表格组件。

## 数字对齐

| 文档目录 | 发布状态 | 文章数 |
| :--- | :---: | ---: |
| 使用指南 | 公开 | 12 |
| 站点笔记 | 公开 | 3 |
| 内部草稿 | 未发布 | 128 |

```md
| 文档目录 | 发布状态 | 文章数 |
| :--- | :---: | ---: |
| 使用指南 | 公开 | 12 |
| 站点笔记 | 公开 | 3 |
| 内部草稿 | 未发布 | 128 |
```

数字使用等宽数字字形。小数位数不同仍会影响小数点位置，需要时先统一精度。

## 窄屏查看参数

在手机上左右滑动下表。用键盘时，按 `Tab` 把焦点移到表格，再用左右方向键查看「作用」列。

<!-- vip-table border stripe compact header fixed-first align=center -->
| 配置项 | 默认值 | 位置 | 作用 |
| --- | :---: | --- | --- |
| `backToTopThreshold` | 320 | `dock` | 滚动多少像素后显示回到顶部按钮 |
| `colorModeTransition` | 开启 | `clientFixes` | 修正外观切换时的闪烁 |
| `confirmExternal` | 关闭 | `business` | 离开本站前让读者确认目标地址 |

上表在表头前写了 `<!-- vip-table border stripe compact header fixed-first align=center -->`。首列固定，列与列之间有分隔线，行距比第一张表小。

## 全站设置和单表覆盖

在 `getVipHopeTheme` 的第二个参数里设置全站表格样式。默认只画横向分隔线，鼠标经过时高亮当前行。

```ts
import { getVipHopeTheme } from '@142vip/vuepress'

export const theme = getVipHopeTheme({}, {
  table: { border: true, stripe: true, header: true },
})
```

`border` 显示外框和列线，`stripe` 隔行着色，`header` 给表头加底色，`compact` 缩小单元格内边距。这四项默认关闭。设 `hover: false` 可关闭行高亮。

- `size` 选 `small`、`default`（默认）或 `large`。原来的 `compact: true` 等同于 `size: 'small'`；同一处写了两项时以 `size` 为准。
- `align` 选 `left`、`center` 或 `right`，不覆盖 Markdown 用冒号指定的列对齐。
- `stickyHeader` 让长表在内部滚动，表头留在顶部。默认最大高度是 24rem 和视口高度的 60% 中较小的值，可用 `--vip-table-max-height` 调整。
- `fixedFirst` 在横向滚动时保留首列。`nowrap` 不让数据单元格换行；固定首列仍可换行，组件里的首列最小宽度会限制在表格可视宽度的 40% 以内。打印时取消固定和高度限制。

单表设置使用短横线，例如 `<!-- vip-table size=small align=center sticky-header fixed-first nowrap -->`。关闭某项用 `no-` 前缀，例如 `no-fixed-first`。单表设置优先于全站设置。

只改一张表时，在表格前单独写一行注释。下例关掉边框和斑马纹，保留全站表头设置，其他表格不受影响。

```md
<!-- vip-table no-border no-stripe size=small -->
| 目录 | 篇数 |
| :--- | ---: |
| 指南 | 12 |
| 随笔 | 3 |
```

## 排序和固定列

使用 `getVipHopeTheme()` 时，正文增强会注册 `VipTable`，不必手动导入。示例下方可以展开完整写法。

<!-- table-examples -->

## 调整配色

在 `docs/.vuepress/styles/index.scss` 中覆盖两个变量。`--vip-table-border`、`--vip-table-radius`、`--vip-table-stripe` 分别控制线条颜色、外框圆角和隔行底色。表头默认没有底色。下例给表头加一层浅底，悬停色从当前强调色派生，切换深色模式时不用再写一份。

```scss
:root {
  --vip-table-head: var(--vp-c-bg-alt);
  --vip-table-hover: color-mix(in srgb, var(--vp-c-accent) 7%, var(--vp-c-bg));
}
```

表格随 `enhance.content` 开启。关闭该项会同时恢复默认的正文、日期和翻页样式。只想改表格颜色时不必关闭整个内容增强。
