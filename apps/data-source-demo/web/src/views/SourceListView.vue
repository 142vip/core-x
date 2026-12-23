<script setup lang="ts">
import type { ClientDataSource } from 'data-source-demo'
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { api } from '../api'
import PageHeader from '../components/PageHeader.vue'
import { sourceStatusTone } from '../utils'

const router = useRouter()
const sources = ref<ClientDataSource[]>([])
const loading = ref(true)
const error = ref('')

async function loadSources(): Promise<void> {
  loading.value = true
  error.value = ''
  try {
    sources.value = await api.listSources()
  }
  catch (err) {
    error.value = err instanceof Error ? err.message : '数据源加载失败'
  }
  finally {
    loading.value = false
  }
}

function openSource(source: ClientDataSource): void {
  void router.push(`/detail/${encodeURIComponent(source.id)}`)
}

onMounted(() => {
  void loadSources()
})
</script>

<template>
  <div>
    <PageHeader
      title="数据源列表"
      :subtitle="`已接入 ${sources.length} 个数据源，运行状态总览`"
    />
    <div v-if="loading" class="page-loading">
      加载中...
    </div>
    <div v-else-if="error !== ''" class="error-state">
      {{ error }}
    </div>
    <div v-else-if="sources.length === 0" class="empty-state">
      暂无数据源，请先新建数据源
    </div>
    <div v-else class="source-grid">
      <el-card
        v-for="source in sources"
        :key="source.id"
        class="source-card"
        shadow="never"
        @click="openSource(source)"
      >
        <div class="source-card-inner">
          <div class="source-card-main">
            <div class="source-card-name">
              {{ source.name }}
            </div>
            <div class="source-card-meta">
              <span>{{ source.description || source.typeLabel }}</span>
              <span>{{ source.address }}</span>
            </div>
          </div>
          <el-tag class="status-tag" :type="sourceStatusTone(source.status)" disable-transitions>
            {{ source.statusLabel }}
          </el-tag>
        </div>
      </el-card>
    </div>
  </div>
</template>
