<script setup lang="ts">
import type { VipTableColumn, VipTableOptions, VipTableRow } from './markdown-table'
import { computed, ref } from 'vue'
import { filterTableRows, renderVipInlineMarkdown, tableAttributes } from './markdown-table'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<Props>(), { hover: true, emptyText: '暂无数据' })

interface Props extends VipTableOptions {
  columns: readonly VipTableColumn[]
  data: readonly VipTableRow[]
  rowKey: string
  label: string
  /** 按可见列筛选，默认关闭。 */
  searchable?: boolean
  emptyText?: string
}

const query = ref('')
const keyword = computed(() => props.searchable ? query.value.trim() : '')
const sortKey = ref('')
const descending = ref(false)
const collator = new Intl.Collator('zh-CN', { numeric: true })

function columnStyle(column: VipTableColumn, index: number) {
  const width = column.minWidth ? `${column.minWidth}px` : undefined
  // 固定列在手机上最多占四成宽度，让读者还能看见右边的数据。
  const minWidth = width && props.fixedFirst && index === 0 ? `min(40cqw, ${width})` : width
  return { minWidth, textAlign: column.align }
}

// 点击三次依次升序、降序、还原。只排序副本，父页面和其他表格仍按原顺序读取数据。
function sortBy(key: string): void {
  if (sortKey.value !== key) {
    sortKey.value = key
    descending.value = false
  }
  else if (descending.value) {
    sortKey.value = ''
  }
  else {
    descending.value = true
  }
}

const rows = computed(() => {
  const data = keyword.value
    ? filterTableRows(props.data, props.columns.map(column => column.key), keyword.value)
    : props.data
  const key = sortKey.value
  if (!key || !props.columns.some(column => column.key === key && column.sortable))
    return data

  const direction = descending.value ? -1 : 1
  return [...data].sort((a, b) => {
    const left = a[key]
    const right = b[key]
    // 缺失值在两种排序方向下都排到末尾，0 和 false 仍是正常数据。
    if (left == null || right == null)
      return Number(left == null) - Number(right == null)
    const diff = typeof left === 'number' && typeof right === 'number'
      ? left - right
      : collator.compare(String(left), String(right))
    return diff * direction
  })
})
</script>

<template>
  <label v-if="searchable" class="vip-table-search">
    <input v-model="query" type="search" :aria-label="`筛选${label}`" placeholder="搜索表格" @keydown.esc="query = ''">
  </label>
  <div v-bind="$attrs" class="vip-table-scroll" tabindex="0" :data-vip-table="tableAttributes(props) || undefined">
    <table :aria-label="label">
      <thead>
        <tr>
          <th
            v-for="(column, index) in columns" :key="column.key"
            scope="col"
            :style="columnStyle(column, index)"
            :aria-sort="column.sortable && sortKey === column.key ? descending ? 'descending' : 'ascending' : undefined"
          >
            <button v-if="column.sortable" type="button" class="vip-table-sort" :aria-label="`按${column.label}排序`" @click="sortBy(column.key)">
              {{ column.label }}
              <svg viewBox="0 0 12 16" aria-hidden="true">
                <path d="M2 7 6 2l4 5Z" />
                <path d="m2 9 4 5 4-5Z" />
              </svg>
            </button>
            <template v-else>
              {{ column.label }}
            </template>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in rows" :key="String(row[rowKey])">
          <td v-for="column in columns" :key="column.key" :style="{ textAlign: column.align }">
            <slot :name="`cell-${column.key}`" :row="row" :value="row[column.key]">
              <span v-if="column.markdown && typeof row[column.key] === 'string'" v-html="renderVipInlineMarkdown(String(row[column.key]))" />
              <template v-else>
                {{ row[column.key] ?? '-' }}
              </template>
            </slot>
          </td>
        </tr>
        <tr v-if="!rows.length">
          <td :colspan="columns.length" class="vip-table-empty">
            <slot name="empty">
              {{ keyword ? '未找到匹配的数据' : emptyText }}
            </slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.vip-table-sort {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0;
  border: none;
  color: inherit;
  background: none;
  font: inherit;
  cursor: pointer;
  transition: color var(--vip-ease);
}

.vip-table-sort:is(:hover, :focus-visible),
[aria-sort] .vip-table-sort {
  color: var(--vip-link);
}

.vip-table-sort:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 3px;
}

.vip-table-sort svg {
  width: 0.75rem;
  height: 1rem;
  fill: currentColor;
}

.vip-table-sort path {
  opacity: 0.4;
}

[aria-sort="ascending"] path:first-child,
[aria-sort="descending"] path:last-child {
  opacity: 1;
}

@media print {
  .vip-table-sort svg {
    display: none;
  }
}
</style>
