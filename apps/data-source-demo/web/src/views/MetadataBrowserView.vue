<script setup lang="ts">
import type { ClientDataSource, MetadataColumn, MetadataDatabase, MetadataResponse } from 'data-source-demo'
import type { MetadataTreeNodeData } from '../types'
import { Refresh } from '@element-plus/icons-vue'
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { api } from '../api'
import MetadataTreeNode from '../components/MetadataTreeNode.vue'
import PageHeader from '../components/PageHeader.vue'

const route = useRoute()
const sources = ref<ClientDataSource[]>([])
const selectedId = ref('')
const loading = ref(true)
const loadError = ref('')
const dbNodes = ref<MetadataTreeNodeData[]>([])
const token = ref(0)
const cacheHint = ref('')
const selectedTableKey = ref('')
const selectedTableNode = ref<MetadataTreeNodeData | null>(null)
const columns = ref<MetadataColumn[] | null>(null)
const columnsLoading = ref(false)
const columnsError = ref('')

const currentSource = computed(() => sources.value.find(source => source.id === selectedId.value))
const subtitle = computed(() => {
  const source = currentSource.value
  return source == null ? '暂无已接入的数据源' : `查看${source.name}的库表结构`
})

function databaseNode(name: string): MetadataTreeNodeData {
  return {
    key: `db:${name}`,
    type: 'database',
    name,
    database: name,
    schema: '',
    expanded: false,
    loaded: false,
    loading: false,
    error: '',
    children: [],
  }
}

function schemaNode(database: string, name: string): MetadataTreeNodeData {
  return {
    key: `schema:${database}:${name}`,
    type: 'schema',
    name,
    database,
    schema: name,
    expanded: false,
    loaded: false,
    loading: false,
    error: '',
    children: [],
  }
}

function tableNode(parent: MetadataTreeNodeData, table: { name: string, type: 'table' | 'view', comment?: string }): MetadataTreeNodeData {
  return {
    key: `table:${parent.database}:${parent.schema}:${table.name}`,
    type: 'table',
    name: table.name,
    database: parent.database,
    schema: parent.schema,
    objectType: table.type,
    comment: table.comment,
    expanded: false,
    loaded: true,
    loading: false,
    error: '',
    children: [],
  }
}

function updateCacheHint(response: MetadataResponse<unknown>): void {
  if (response.cachedAt == null) {
    cacheHint.value = '已加载'
    return
  }
  cacheHint.value = response.cached
    ? `本地缓存 · ${response.cachedAt}`
    : `已加载 · ${response.cachedAt}`
}

async function loadNode(node: MetadataTreeNodeData, currentToken: number, refresh = false): Promise<void> {
  if (currentToken !== token.value || node.loading || node.type === 'table')
    return
  node.loading = true
  node.expanded = true
  node.error = ''
  try {
    const response = node.type === 'database'
      ? await api.metadataSchemas(selectedId.value, node.name, refresh)
      : await api.metadataTables(selectedId.value, node.database, node.name, refresh)
    if (currentToken !== token.value)
      return
    if (!response.success) {
      node.error = response.message || '加载失败'
      node.children = []
      return
    }
    updateCacheHint(response)
    const items = response.data ?? []
    node.children = node.type === 'database'
      ? items.map(item => schemaNode(node.name, (item as { name: string }).name))
      : items.map(item => tableNode(node, item as { name: string, type: 'table' | 'view', comment?: string }))
    node.loaded = true
  }
  catch (error) {
    if (currentToken !== token.value)
      return
    node.error = error instanceof Error ? error.message : '加载失败'
    node.children = []
  }
  finally {
    if (currentToken === token.value)
      node.loading = false
  }
}

async function loadColumns(node: MetadataTreeNodeData, refresh = false): Promise<void> {
  const currentToken = token.value
  selectedTableKey.value = node.key
  selectedTableNode.value = node
  columns.value = null
  columnsError.value = ''
  columnsLoading.value = true
  try {
    const response = await api.metadataColumns(selectedId.value, node.database, node.schema, node.name, refresh)
    if (currentToken !== token.value || selectedTableKey.value !== node.key)
      return
    if (!response.success) {
      columnsError.value = response.message || '加载字段失败'
      return
    }
    updateCacheHint(response)
    columns.value = response.data ?? []
  }
  catch (error) {
    if (currentToken !== token.value || selectedTableKey.value !== node.key)
      return
    columnsError.value = error instanceof Error ? error.message : '加载字段失败'
  }
  finally {
    if (currentToken === token.value && selectedTableKey.value === node.key)
      columnsLoading.value = false
  }
}

function handleToggle(node: MetadataTreeNodeData): void {
  if (node.type === 'table') {
    void loadColumns(node)
    return
  }
  if (node.expanded) {
    node.expanded = false
    return
  }
  if (!node.loaded)
    void loadNode(node, token.value)
  else
    node.expanded = true
}

async function loadTree(refresh: boolean): Promise<void> {
  const currentToken = ++token.value
  dbNodes.value = []
  selectedTableKey.value = ''
  selectedTableNode.value = null
  columns.value = null
  columnsLoading.value = false
  columnsError.value = ''
  cacheHint.value = refresh ? '正在刷新...' : '正在加载...'
  try {
    const response = await api.metadataDatabases(selectedId.value, refresh)
    if (currentToken !== token.value)
      return
    if (!response.success) {
      cacheHint.value = response.message || '加载失败'
      return
    }
    updateCacheHint(response)
    dbNodes.value = (response.data ?? []).map((item: MetadataDatabase) => databaseNode(item.name))
    const source = currentSource.value
    const target = dbNodes.value.find(node => node.name === source?.database) ?? dbNodes.value[0]
    if (target == null)
      return
    await loadNode(target, currentToken, refresh)
    if (currentToken !== token.value)
      return
    for (const schema of target.children.slice(0, 6)) {
      await loadNode(schema, currentToken, refresh)
      if (currentToken !== token.value)
        return
    }
  }
  catch (error) {
    if (currentToken !== token.value)
      return
    cacheHint.value = error instanceof Error ? error.message : String(error)
  }
}

function handleSourceChange(): void {
  void loadTree(false)
}

onMounted(async () => {
  try {
    sources.value = await api.listSources()
    const requestedId = route.query.sourceId
    selectedId.value = sources.value.some(source => source.id === requestedId)
      ? String(requestedId)
      : sources.value[0]?.id ?? ''
    if (sources.value.length > 0)
      await loadTree(false)
  }
  catch (error) {
    loadError.value = error instanceof Error ? error.message : '数据源加载失败'
  }
  finally {
    loading.value = false
  }
})
</script>

<template>
  <div>
    <PageHeader title="元信息浏览" :subtitle="subtitle" />
    <div v-if="loading" class="page-loading">
      加载中...
    </div>
    <div v-else-if="loadError !== ''" class="error-state">
      {{ loadError }}
    </div>
    <div v-else-if="sources.length === 0" class="empty-state">
      请先新建数据源后再查看元信息
    </div>
    <template v-else>
      <div class="toolbar">
        <el-select v-model="selectedId" class="toolbar-select" placeholder="请选择数据源" @change="handleSourceChange">
          <el-option v-for="source in sources" :key="source.id" :label="source.name" :value="source.id" />
        </el-select>
        <span class="toolbar-spacer" />
        <span class="cache-hint">{{ cacheHint }}</span>
        <el-button plain type="primary" size="small" :icon="Refresh" @click="loadTree(true)">
          刷新
        </el-button>
      </div>

      <div class="metadata-layout">
        <section class="panel tree-panel">
          <div v-if="dbNodes.length === 0" class="empty-state">
            暂无数据库信息
          </div>
          <div v-else class="tree-panel-body">
            <MetadataTreeNode
              v-for="node in dbNodes"
              :key="node.key"
              :node="node"
              :depth="0"
              :selected-key="selectedTableKey"
              @toggle="handleToggle"
            />
          </div>
        </section>

        <section class="panel columns-panel">
          <div v-if="selectedTableNode == null" class="empty-state">
            选择左侧数据表查看字段信息
          </div>
          <template v-else>
            <h3 class="columns-panel-title">
              表：{{ selectedTableNode.name }}
            </h3>
            <div v-if="columnsLoading" class="empty-state">
              字段加载中...
            </div>
            <div v-else-if="columnsError !== ''" class="empty-state">
              {{ columnsError }}
            </div>
            <div v-else-if="(columns ?? []).length === 0" class="empty-state">
              该表暂无字段信息
            </div>
            <el-table v-else :data="columns ?? []" class="console-table" size="small" style="width: 100%">
              <el-table-column prop="name" label="字段名" min-width="120" />
              <el-table-column prop="type" label="类型" min-width="140" />
              <el-table-column prop="comment" label="注释" min-width="160">
                <template #default="{ row }">
                  {{ row.comment || '' }}
                </template>
              </el-table-column>
            </el-table>
          </template>
        </section>
      </div>
    </template>
  </div>
</template>
