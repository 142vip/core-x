<script setup lang="ts">
import type { ClientDataSource, QueryJobView } from 'data-source-demo'
import { QueryStatus } from 'data-source-demo/enums'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { api } from '../api'
import PageHeader from '../components/PageHeader.vue'
import { defaultSqlFor, formatCell, truncateText } from '../utils'

const route = useRoute()
const sources = ref<ClientDataSource[]>([])
const selectedId = ref('')
const sql = ref('')
const loading = ref(true)
const loadError = ref('')
const job = ref<QueryJobView | null>(null)
const runningQueryId = ref<string | null>(null)
const message = ref('')
const messageTone = ref<'success' | 'error' | 'warn' | ''>('')
let pollTimer: ReturnType<typeof setTimeout> | null = null
let disposed = false

const currentSource = computed(() => sources.value.find(source => source.id === selectedId.value))
const subtitle = computed(() => {
  const source = currentSource.value
  if (source == null)
    return '暂无已接入的数据源'
  const action = source.type === 'mongodb' ? '文档查询' : 'SQL 查询'
  return `在「${source.name}」上执行 ${action}`
})
const running = computed(() => runningQueryId.value != null)

function setMessage(text: string, tone: 'success' | 'error' | 'warn' | '' = ''): void {
  message.value = text
  messageTone.value = tone
}

function clearPollTimer(): void {
  if (pollTimer != null) {
    clearTimeout(pollTimer)
    pollTimer = null
  }
}

function showJob(current: QueryJobView): void {
  if (current.status === QueryStatus.Success) {
    setMessage(`查询成功 · 共 ${current.rows?.length ?? 0} 行 · 耗时 ${current.elapsedMs ?? 0}ms`, 'success')
    return
  }
  if (current.status === QueryStatus.Cancelled) {
    setMessage(current.message || '查询已取消，底层连接已关闭', 'warn')
    return
  }
  setMessage(`查询失败：${current.message || '未知错误'}`, 'error')
}

async function pollQuery(queryId: string): Promise<void> {
  if (disposed)
    return
  try {
    const current = await api.getQuery(queryId)
    if (disposed)
      return
    if (current.status === QueryStatus.Running) {
      pollTimer = setTimeout(() => {
        void pollQuery(queryId)
      }, 160)
      return
    }
    runningQueryId.value = null
    job.value = current
    showJob(current)
  }
  catch (error) {
    if (disposed)
      return
    runningQueryId.value = null
    setMessage(`查询失败：${error instanceof Error ? error.message : '未知错误'}`, 'error')
  }
}

async function runQuery(): Promise<void> {
  if (runningQueryId.value != null || currentSource.value == null)
    return
  setMessage('')
  job.value = null
  try {
    const started = await api.startQuery(currentSource.value.id, sql.value)
    runningQueryId.value = started.id
    job.value = started
    void pollQuery(started.id)
  }
  catch (error) {
    setMessage(error instanceof Error ? error.message : '查询提交失败', 'error')
  }
}

async function cancelQuery(): Promise<void> {
  if (runningQueryId.value == null)
    return
  const queryId = runningQueryId.value
  try {
    const current = await api.cancelQuery(queryId)
    if (current.status !== QueryStatus.Running) {
      clearPollTimer()
      runningQueryId.value = null
      job.value = current
      showJob(current)
    }
  }
  catch (error) {
    setMessage(error instanceof Error ? error.message : '取消失败', 'error')
  }
}

let lastAutoSql = ''

function handleSourceChange(): void {
  const source = currentSource.value
  if (source == null)
    return
  const defaultSql = defaultSqlFor(source.type)
  if (sql.value === '' || sql.value === lastAutoSql)
    sql.value = defaultSql
  lastAutoSql = defaultSql
}

onMounted(async () => {
  try {
    sources.value = await api.listSources()
    const requestedId = route.query.sourceId
    selectedId.value = sources.value.some(source => source.id === requestedId)
      ? String(requestedId)
      : sources.value[0]?.id ?? ''
    const source = currentSource.value
    if (source != null) {
      sql.value = defaultSqlFor(source.type)
      lastAutoSql = sql.value
    }
  }
  catch (error) {
    loadError.value = error instanceof Error ? error.message : '数据源加载失败'
  }
  finally {
    loading.value = false
  }
})

onBeforeUnmount(() => {
  disposed = true
  clearPollTimer()
})
</script>

<template>
  <div>
    <PageHeader title="查询分析" :subtitle="subtitle" />
    <div v-if="loading" class="page-loading">
      加载中...
    </div>
    <div v-else-if="loadError !== ''" class="error-state">
      {{ loadError }}
    </div>
    <div v-else-if="sources.length === 0" class="empty-state">
      请先新建数据源后再执行查询
    </div>
    <template v-else>
      <div class="toolbar">
        <el-select v-model="selectedId" class="toolbar-select" placeholder="请选择数据源" @change="handleSourceChange">
          <el-option v-for="source in sources" :key="source.id" :label="source.name" :value="source.id" />
        </el-select>
        <span class="toolbar-spacer" />
        <el-button type="primary" :loading="running" @click="runQuery">
          {{ running ? '执行中...' : '执行' }}
        </el-button>
        <el-button type="danger" plain :disabled="!running" @click="cancelQuery">
          取消
        </el-button>
      </div>

      <el-input
        v-model="sql"
        class="sql-editor"
        type="textarea"
        :rows="3"
        spellcheck="false"
        placeholder="请输入 SQL 语句"
      />
      <div class="query-message" :class="messageTone === '' ? '' : `is-${messageTone}`">
        {{ message }}
      </div>

      <div v-if="job != null && job.status === QueryStatus.Success" class="query-result">
        <div v-if="(job.columns ?? []).length === 0" class="empty-state">
          查询成功，无返回数据
        </div>
        <el-table v-else :data="job.rows ?? []" class="console-table" size="small" style="width: 100%">
          <el-table-column
            v-for="column in job.columns ?? []"
            :key="column.name"
            :prop="column.name"
            min-width="150"
          >
            <template #header>
              <span>{{ column.name }}</span>
              <span v-if="column.type !== 'varchar'" class="col-type">{{ column.type }}</span>
            </template>
            <template #default="{ row }">
              <span v-if="row[column.name] == null" class="cell-null">NULL</span>
              <el-tooltip
                v-else
                :content="formatCell(row[column.name])"
                :disabled="formatCell(row[column.name]).length <= 120"
                placement="top"
              >
                <span class="cell-text">{{ truncateText(formatCell(row[column.name]), 120) }}</span>
              </el-tooltip>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </template>
  </div>
</template>
