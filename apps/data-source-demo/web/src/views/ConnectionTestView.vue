<script setup lang="ts">
import type { ClientDataSource, ConnectionTestResult } from 'data-source-demo'
import { onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { api } from '../api'
import PageHeader from '../components/PageHeader.vue'
import TestResultCard from '../components/TestResultCard.vue'
import { probeDescription } from '../utils'

const route = useRoute()
const sources = ref<ClientDataSource[]>([])
const selectedId = ref('')
const loading = ref(true)
const loadError = ref('')
const testing = ref(false)
const result = ref<ConnectionTestResult | null>(null)
const showParams = ref(false)

function currentSource(): ClientDataSource | undefined {
  return sources.value.find(source => source.id === selectedId.value)
}

async function runTest(): Promise<void> {
  const source = currentSource()
  if (source == null)
    return
  testing.value = true
  result.value = null
  try {
    result.value = await api.testSource(source.id)
  }
  catch (error) {
    result.value = {
      success: false,
      elapsedMs: 0,
      testedAt: '',
      message: error instanceof Error ? error.message : '连接测试失败',
    }
  }
  finally {
    testing.value = false
    showParams.value = true
  }
}

function handleSourceChange(): void {
  result.value = null
  showParams.value = false
}

watch(selectedId, handleSourceChange)

onMounted(async () => {
  try {
    sources.value = await api.listSources()
    const requestedId = route.query.sourceId
    selectedId.value = sources.value.some(source => source.id === requestedId)
      ? String(requestedId)
      : sources.value[0]?.id ?? ''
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
    <PageHeader
      title="连接测试"
      :subtitle="currentSource() != null ? `对「${currentSource()!.name}」执行 ${probeDescription(currentSource()!.type)}探测` : '暂无已接入的数据源'"
    />
    <div v-if="loading" class="page-loading">
      加载中...
    </div>
    <div v-else-if="loadError !== ''" class="error-state">
      {{ loadError }}
    </div>
    <div v-else-if="sources.length === 0" class="empty-state">
      请先新建数据源后再进行连接测试
    </div>
    <template v-else>
      <div class="toolbar">
        <el-select v-model="selectedId" class="toolbar-select" placeholder="请选择数据源">
          <el-option v-for="source in sources" :key="source.id" :label="source.name" :value="source.id" />
        </el-select>
        <el-button type="primary" :loading="testing" @click="runTest">
          测试连接
        </el-button>
      </div>

      <TestResultCard v-if="result != null" :result="result" />

      <section v-if="showParams && currentSource() != null" class="panel params-panel">
        <h3 class="section-title">
          连接参数
        </h3>
        <el-descriptions :column="1">
          <el-descriptions-item
            v-for="item in currentSource()!.displayParams"
            :key="item.label"
            :label="item.label"
          >
            {{ item.value }}
          </el-descriptions-item>
        </el-descriptions>
      </section>
    </template>
  </div>
</template>
