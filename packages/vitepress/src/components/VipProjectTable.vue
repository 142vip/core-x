<script lang="ts" setup>
import type { VipProjectTableProps } from '../core/vip'
import { computed, ref } from 'vue'
import { renderVipInlineMarkdown, tableAttributes } from '#markdown-table'

const props = withDefaults(defineProps<VipProjectTableProps>(), {
  title: '项目目录',
  hover: true,
  emptyText: '暂无项目',
})

const query = ref('')
const search = ref<HTMLInputElement>()
const keyword = computed(() => props.searchable ? query.value.trim().toLowerCase() : '')
const rows = computed(() => {
  if (!keyword.value)
    return props.data
  return props.data.filter(({ name, description, version }) =>
    [name, description, version].some(value => value?.toLowerCase().includes(keyword.value)),
  )
})

function resetSearch() {
  query.value = ''
  search.value?.focus()
}

const links = [
  { field: 'sourceCode', label: '源码' },
  { field: 'changelog', label: '日志' },
  { field: 'readme', label: '文档' },
] as const
</script>

<template>
  <section class="vip-project-table-block vip-doc-section vp-raw">
    <header v-if="title || searchable">
      <h2 v-if="title">
        {{ title }}
      </h2>
      <template v-if="searchable">
        <span class="visually-hidden" role="status">{{ rows.length }} 个项目</span>
        <label>
          <span class="vpi-search" aria-hidden="true" />
          <input
            ref="search"
            v-model="query"
            type="search"
            :aria-label="`筛选${title || '项目'}`"
            placeholder="搜索项目"
            title="搜索名称、说明或版本"
            @keydown.esc="resetSearch"
          >
        </label>
      </template>
    </header>
    <table class="vip-project-table" :data-vip-table="tableAttributes(props) || undefined" :aria-label="title || '项目目录'">
      <thead>
        <tr>
          <th scope="col">
            项目
          </th>
          <th scope="col" class="description">
            说明
          </th>
          <th scope="col" class="version">
            版本
          </th>
          <th scope="col" class="links">
            相关链接
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in rows" :key="row.name">
          <th scope="row">
            <span class="project-name">
              <span v-if="row.icon" class="project-icon" aria-hidden="true" :style="{ maskImage: `url('${row.icon}')` }" />
              <span v-else-if="row.id">{{ row.id }}</span>
              {{ row.name }}
            </span>
          </th>
          <td class="description" v-html="renderVipInlineMarkdown(row.description ?? '')" />
          <td class="version">
            <span v-if="row.private" title="私有包，不发布到 npm">{{ row.version }}</span>
            <a v-else :href="row.npm || `https://www.npmjs.com/package/${row.name}`" :aria-label="`${row.name} ${row.version} npm`">{{ row.version }}</a>
          </td>
          <td class="links">
            <a
              v-for="{ field, label } in links"
              :key="field"
              :href="row[field]"
              :aria-label="`${row.name} ${label}`"
              rel="noopener noreferrer"
              target="_blank"
            >{{ label }}</a>
          </td>
        </tr>
        <tr v-if="!rows.length">
          <td class="empty" colspan="4">
            <template v-if="keyword">
              未找到匹配的项目。<button type="button" @click="resetSearch">
                清空筛选
              </button>
            </template>
            <template v-else>
              {{ emptyText }}
            </template>
          </td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<style scoped>
.vip-project-table-block {
  --row-pad: 14px;
  container-type: inline-size;
  scroll-margin-top: calc(var(--vp-nav-height) + 24px);
}

.vip-project-table[data-vip-table~="compact"] {
  --row-pad: 8px;
}

.vip-project-table[data-vip-table~="large"] {
  --row-pad: 18px;
}

header {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 16px;
}

.vip-project-table-block header h2 {
  margin: 0;
  padding: 0;
  border: 0;
  font-size: 21px;
  line-height: 32px;
  letter-spacing: -.02em;
}

label, td.description, td.version {
  color: var(--vp-c-text-2);
}

td.description :deep(a) {
  color: var(--vp-c-brand-1);
}

.project-name {
  display: flex;
  align-items: center;
  gap: 10px;
}

.project-icon {
  flex: none;
  width: 18px;
  height: 18px;
  background: var(--vp-c-brand-1);
  mask: center / contain no-repeat;
}

label {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: auto;
  min-width: 0;
  width: min(230px, 55%);
  padding-inline: 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  transition: border-color var(--vip-ease), box-shadow var(--vip-ease);
}

input {
  width: 100%;
  min-width: 0;
  height: 36px;
  color: var(--vp-c-text-1);
  font-size: 14px;
  outline: none;
}

label:focus-within {
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 0 0 3px var(--vp-c-brand-soft);
}

.vip-project-table {
  display: table;
  margin: 0;
  width: 100%;
  border: 0;
  --table-rule: 1px solid var(--vip-table-border, var(--vp-c-divider));
  border-bottom: var(--table-rule);
  border-collapse: separate;
  border-spacing: 0;
  overflow: hidden;
  font-size: 14px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}

.vip-project-table[data-vip-table~="border"] {
  border: var(--table-rule);
  border-radius: var(--vip-table-radius, 8px);
}

/* 窄屏会把说明合并到项目名下，只有四列布局才绘制竖线。 */
@container (min-width: 880px) {
  .vip-project-table[data-vip-table~="border"] :is(th, td) + :is(th, td) {
    border-inline-start: var(--table-rule);
  }
}

.vip-project-table[data-vip-table~="header"] {
  --table-header-bg: var(--vp-c-bg-soft);
}

.vip-project-table thead tr {
  background: var(--vip-table-head, var(--table-header-bg, transparent));
  color: var(--vip-nav-text, var(--vp-c-text-1));
}

.vip-project-table tr {
  border: 0;
}

.vip-project-table :is(th, td) {
  background: transparent;
  border: 0;
  color: inherit;
  font-size: inherit;
  padding: var(--row-pad) 16px;
  text-align: left;
  vertical-align: middle;
}

th {
  font-weight: 600;
}

.vip-project-table thead th {
  padding-block: 10px;
}

.vip-project-table tbody tr {
  background: transparent;
  transition: background-color var(--vip-ease);
}

.vip-project-table[data-vip-table~="stripe"] tbody tr:where(:nth-child(even)) {
  background: var(--vip-table-stripe, color-mix(in srgb, var(--vp-c-bg-soft) 75%, var(--vp-c-bg)));
}

@media (prefers-reduced-motion: reduce) {
  .vip-project-table tbody tr {
    transition: none;
  }
}

.vip-project-table:not([data-vip-table~="no-hover"]) tbody tr:focus-within {
  background: var(--vip-table-hover);
}

.vip-project-table tbody :is(td, th) {
  border-top: var(--table-rule);
}

.vip-project-table tbody td:not(.links) {
  color: var(--vp-c-text-2);
}

tbody th {
  width: 27%;
}

.links {
  white-space: nowrap;
  width: 144px;
}

.links a + a {
  margin-left: 14px;
}

.version {
  width: 162px;
}

td.version > * {
  display: inline-block;
  padding: 3px 7px;
  border-radius: 5px;
  background: var(--vp-c-bg-soft);
  font: 12px/1.5 var(--vp-font-family-mono);
}

td.version a {
  background: var(--vp-c-brand-soft);
}

a, button {
  color: var(--vp-c-brand-1);
  font-weight: 500;
  text-decoration: none;
  transition: color var(--vip-ease), background-color var(--vip-ease);
}

:is(a, button):focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
}

.vip-project-table td.empty {
  grid-column: 1 / -1;
  padding: 32px 12px;
  color: var(--vp-c-text-2);
  text-align: center;
}

@media (hover: hover) {
  .vip-project-table:not([data-vip-table~="no-hover"]) tbody tr:hover {
    background: var(--vip-table-hover);
  }

  a:hover, button:hover {
    color: var(--vp-c-brand-2);
  }
}

/* 文档双侧栏下的正文通常只有 600px。合并项目与说明，保留版本和操作列对齐。 */
@container (max-width: 879px) {
  .vip-project-table, tbody, thead {
    display: block;
  }

  tr {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 124px 116px;
    align-items: center;
    gap: 2px 14px;
    padding: var(--row-pad) 14px;
  }

  thead tr {
    padding-block: 10px;
  }

  thead .description {
    display: none;
  }

  .vip-project-table tbody tr {
    border-top: var(--table-rule);
  }

  .vip-project-table :is(th, td):not(.empty) {
    width: auto;
    padding: 0;
    border: 0;
  }

  .vip-project-table td.description {
    grid-area: 2 / 1;
    font-size: 13px;
  }

  td.version {
    grid-area: 1 / 2 / 3;
  }

  td.links {
    grid-area: 1 / 3 / 3;
  }
}

@container (max-width: 539px) {
  .vip-project-table-block header h2 {
    font-size: 18px;
  }

  input {
    flex: 1;
    height: 40px;
    font-size: 16px;
  }

  thead {
    position: absolute;
    clip-path: inset(50%);
    width: 1px;
    overflow: hidden;
  }

  tbody tr {
    grid-template-columns: minmax(0, 1fr) fit-content(45%);
    padding: var(--row-pad) 12px 2px;
    row-gap: 6px;
  }

  .vip-project-table tbody tr:first-child {
    border: 0;
  }

  td.version {
    grid-area: 1 / 2;
  }

  .vip-project-table td.description, td.links {
    grid-area: auto / 1 / auto / -1;
  }

  .links a {
    display: inline-block;
    padding-block: 10px;
    min-width: 42px;
  }
}
/* 避免很窄的正文把包名和预发布版本各拆成两行。 */
@container (max-width: 390px) {
  tbody tr {
    grid-template-columns: minmax(0, 1fr);
  }

  td.version {
    grid-area: 2 / 1;
  }
}
</style>
