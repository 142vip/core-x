<script setup lang="ts">
import type { ClientDataSource, DataSourceLog } from 'data-source-demo'
import { LogType } from 'data-source-demo/enums'
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { api } from '../api'
import LogTable from '../components/LogTable.vue'
import PageHeader from '../components/PageHeader.vue'

const route = useRoute()
const sources = ref<ClientDataSource[]>([])
const logs = ref<DataSourceLog[]>([])
const sourceId = ref('')
const type = ref<LogType | ''>('')
const loading = ref(true)
const error = ref('')
const loadingLogs = ref(false)

async function loadLogs(): Promise<void> {
  loadingLogs.value = true
  error.value = ''
  try {
    logs.value = await api.listLogs({
      sourceId: sourceId.value,
      type: type.value,
      limit: 200,
    })
  }
  catch (err) {
    error.value = err instanceof Error ? err.message : '日志加载失败'
  }
  finally {
    loadingLogs.value = false
    loading.value = false
  }
}

onMounted(async () => {
  try {
    sources.value = await api.listSources()
  }
  catch (err) {
    error.value = err instanceof Error ? err.message : '数据源加载失败'
    loading.value = false
    return
  }
  const requestedSourceId = typeof route.query.sourceId === 'string' ? route.query.sourceId : ''
  sourceId.value = sources.value.some(source => source.id === requestedSourceId) ? requestedSourceId : ''
  const requestedType = typeof route.query.type === 'string' ? route.query.type : ''
  type.value = requestedType === LogType.ConnectionTest || requestedType === LogType.Query
    ? requestedType as LogType
    : ''
  await loadLogs()
})
</script>

<template>
  <div>
    <PageHeader title="日志中心" subtitle="连接测试与查询执行记录，密码字段已脱敏处理" />
    <div class="toolbar">
      <el-select v-model="sourceId" class="toolbar-select" placeholder="全部数据源" @change="loadLogs">
        <el-option label="全部数据源" value="" />
        <el-option v-for="source in sources" :key="source.id" :label="source.name" :value="source.id" />
      </el-select>
      <el-select v-model="type" class="toolbar-select" style="width: 180px" placeholder="全部类型" @change="loadLogs">
        <el-option label="全部类型" value="" />
        <el-option label="连接测试" :value="LogType.ConnectionTest" />
        <el-option label="查询" :value="LogType.Query" />
      </el-select>
      <span class="toolbar-spacer" />
      <el-button plain type="primary" :loading="loadingLogs" @click="loadLogs">
        刷新
      </el-button>
    </div>
    <section class="panel section-panel">
      <div v-if="loading" class="empty-state">
        加载中...
      </div>
      <div v-else-if="error !== ''" class="empty-state">
        {{ error }}
      </div>
      <LogTable v-else :logs="logs" show-source empty-text="暂无日志记录" />
    </section>
  </div>
</template>
