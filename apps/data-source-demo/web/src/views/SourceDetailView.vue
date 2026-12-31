<script setup lang="ts">
import type { ConnectionTestResult, DataSourceDetail } from 'data-source-demo'
import { Message } from '@142vip/vue/element-plus'
import { ArrowLeft } from '@element-plus/icons-vue'
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { api } from '../api'
import LogTable from '../components/LogTable.vue'
import PageHeader from '../components/PageHeader.vue'
import TestResultCard from '../components/TestResultCard.vue'
import { isPreview } from '../preview'
import { sourceStatusTone } from '../utils'

const route = useRoute()
const router = useRouter()
const detail = ref<DataSourceDetail | null>(null)
const loading = ref(true)
const error = ref('')
const testing = ref(false)
const lastTestResult = ref<ConnectionTestResult | null>(null)
const isNarrow = ref(false)

let mediaQuery: MediaQueryList | null = null

function syncNarrow(event: MediaQueryList | MediaQueryListEvent): void {
  isNarrow.value = event.matches
}

function sourceId(): string {
  return typeof route.params.id === 'string' ? route.params.id : ''
}

async function loadDetail(): Promise<void> {
  loading.value = true
  error.value = ''
  try {
    detail.value = await api.getSource(sourceId())
  }
  catch (err) {
    error.value = err instanceof Error ? err.message : '数据源详情加载失败'
  }
  finally {
    loading.value = false
  }
}

async function runTest(): Promise<void> {
  testing.value = true
  try {
    const result = await api.testSource(sourceId())
    lastTestResult.value = result
    detail.value = await api.getSource(sourceId())
    if (result.success)
      Message.success('连接测试成功')
    else
      Message.error('连接测试失败')
  }
  catch (err) {
    const message = err instanceof Error ? err.message : '连接测试失败'
    lastTestResult.value = {
      success: false,
      elapsedMs: 0,
      testedAt: '',
      message,
    }
    Message.error(message)
  }
  finally {
    testing.value = false
  }
}

function allParams(): { label: string, value: string }[] {
  if (detail.value == null)
    return []
  const params = detail.value.displayParams.map(item => ({ label: item.label, value: item.value }))
  if (detail.value.password)
    params.push({ label: '密码', value: '******' })
  return params
}

function openPage(path: string): void {
  if (detail.value == null)
    return
  void router.push({ path, query: { sourceId: detail.value.id } })
}

onMounted(() => {
  mediaQuery = window.matchMedia('(max-width: 640px)')
  syncNarrow(mediaQuery)
  mediaQuery.addEventListener('change', syncNarrow)
  void loadDetail()
})

onBeforeUnmount(() => {
  mediaQuery?.removeEventListener('change', syncNarrow)
})
</script>

<template>
  <div>
    <router-link class="detail-back" to="/list">
      <el-icon>
        <ArrowLeft />
      </el-icon>
      返回数据源列表
    </router-link>

    <div v-if="loading" class="page-loading">
      加载中...
    </div>
    <div v-else-if="error !== ''" class="error-state">
      {{ error }}
    </div>
    <template v-else-if="detail != null">
      <PageHeader :title="detail.name" :subtitle="`${detail.typeLabel} · ${detail.address}`">
        <template #extra>
          <el-tag class="status-tag" :type="sourceStatusTone(detail.status)" disable-transitions>
            {{ detail.statusLabel }}
          </el-tag>
        </template>
      </PageHeader>

      <section class="panel detail-panel">
        <el-descriptions :column="isNarrow ? 1 : 2">
          <el-descriptions-item label="数据源类型">
            {{ detail.typeLabel }}
          </el-descriptions-item>
          <el-descriptions-item label="连接地址">
            {{ detail.address }}
          </el-descriptions-item>
          <el-descriptions-item label="最近测试">
            {{ detail.lastTestedAt || '-' }}
          </el-descriptions-item>
          <el-descriptions-item label="创建时间">
            {{ detail.createdAt }}
          </el-descriptions-item>
          <el-descriptions-item label="更新时间">
            {{ detail.updatedAt }}
          </el-descriptions-item>
          <el-descriptions-item label="运行说明">
            {{ detail.statusMessage || '-' }}
          </el-descriptions-item>
        </el-descriptions>
        <div class="detail-actions">
          <el-button v-if="!isPreview" type="primary" :loading="testing" @click="runTest">
            测试连接
          </el-button>
          <el-button v-if="!isPreview" plain type="primary" @click="openPage('/query')">
            查询分析
          </el-button>
          <el-button plain type="primary" @click="openPage('/metadata')">
            元信息浏览
          </el-button>
        </div>
      </section>

      <TestResultCard v-if="lastTestResult != null" :result="lastTestResult" />

      <section class="panel params-panel">
        <h3 class="section-title">
          连接参数
        </h3>
        <el-descriptions :column="1">
          <el-descriptions-item
            v-for="item in allParams()"
            :key="item.label"
            :label="item.label"
          >
            {{ item.value }}
          </el-descriptions-item>
        </el-descriptions>
      </section>

      <section class="section-block">
        <h3 class="section-title">
          <span>连接历史</span>
          <router-link :to="{ path: '/logs', query: { sourceId: detail.id, type: 'connection-test' } }">
            查看全部
          </router-link>
        </h3>
        <div class="panel section-panel">
          <LogTable :logs="detail.connectionHistory" :show-source="false" empty-text="暂无连接记录" />
        </div>
      </section>

      <section class="section-block">
        <h3 class="section-title">
          <span>最近查询日志</span>
          <router-link :to="{ path: '/logs', query: { sourceId: detail.id, type: 'query' } }">
            查看全部
          </router-link>
        </h3>
        <div class="panel section-panel">
          <LogTable :logs="detail.queryLogs" :show-source="false" empty-text="暂无查询日志" />
        </div>
      </section>
    </template>
  </div>
</template>
