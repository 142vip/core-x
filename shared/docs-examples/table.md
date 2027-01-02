点「文章数」查看哪一栏文章最少，再点一次看最多的栏目。第三次点击恢复原来的顺序。「归档」还没统计，升序和降序都放在最后。

<div class="vip-select-row">
  <VipSelect v-model="options.size" label="行距" :options="{ small: '紧凑', default: '标准', large: '宽松' }" />
  <VipSelect v-model="options.align" label="对齐" :options="{ left: '靠左', center: '居中', right: '靠右' }" />
</div>

<div class="table-toggles">
  <label v-for="(name, key) in switches" :key="key"><input v-model="options[key]" type="checkbox"> {{ name }}</label>
  <label><input v-model="empty" type="checkbox"> 空数据</label>
</div>

<VipTable v-bind="options" label="文档发布记录" :columns="columns" :data="empty ? [] : releases" row-key="section" empty-text="本期没有发布记录" style="--vip-table-max-height: 17rem">
  <template #cell-articles="{ value }">
    <strong v-if="value != null">{{ value }}</strong>
    <span v-else>待统计</span>
  </template>
</VipTable>

<style scoped>
.table-toggles {
  display: flex;
  flex-wrap: wrap;
  gap: 0 1rem;
  margin-top: 0.75rem;
  color: var(--vip-muted);
  font-size: 0.875rem;
}
.table-toggles label {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  min-height: 2.25rem;
  cursor: pointer;
}
.table-toggles input {
  margin: 0;
  accent-color: var(--vip-link);
}
</style>

勾选「表内搜索」，输入 `pnpm` 或小组名称筛选记录，按 `Esc` 清空。组件默认关闭搜索，数据较多时可给 `VipTable` 添加 `searchable` 属性。

「对齐」只改没有指定对齐方式的列。文章数始终靠右，发布状态始终居中。在窄屏上左右滑动表格，可以看到「栏目」留在原位。向下滚动时，表头留在表格上方。

「本次改动」列设置了 `markdown: true`。第一行的 `pnpm` 是行内代码，第二行的**深色模式**用了加粗。其他列默认显示原文。

::: details 查看组件写法
```vue
<script setup lang="ts">
const columns = [
  { key: 'section', label: '栏目', minWidth: 100 },
  { key: 'articles', label: '文章数', align: 'right', sortable: true },
  { key: 'update', label: '本次改动', markdown: true },
] as const

const rows = [
  { section: '指南', articles: 12, update: '更新 `pnpm` 安装命令' },
  { section: '示例', articles: 3, update: '补充**深色模式**截图' },
  { section: '手册', articles: 28, update: '校对配置项的默认值' },
]
</script>

<template>
  <VipTable
    label="文档发布记录" row-key="section"
    :columns="columns" :data="rows" size="small"
    header stripe sticky-header fixed-first
    empty-text="本期没有发布记录"
  >
    <template #cell-articles="{ value }">
      <strong>{{ value }}</strong>
    </template>
  </VipTable>
</template>
```
:::

- `label` 是供读屏软件使用的表格名称。`rowKey` 填每行中值唯一且不变的字段名，不要用排序后的下标。
- `columns` 按数组顺序显示。用 `key` 读取字段，`label` 设置列名，`minWidth` 指定最小宽度（像素）。需要排序时加 `sortable: true`，数字按数值比较，不会改动传入的 `data`。
- `#cell-字段名` 可以读取 `row` 和 `value`。空表默认显示「暂无数据」，可传 `emptyText` 或使用 `#empty` 插槽。
- 组件不读取站点的 Markdown 表格设置。需要共用配置时，将同一个选项对象传给 `table` 和组件的 `v-bind`。
