<script setup lang="ts">
import type { DataSourceLog } from 'data-source-demo'
import { logTagLabel, logTagTone, logTypeLabel } from '../utils'

withDefaults(defineProps<{
  logs: DataSourceLog[]
  showSource?: boolean
  emptyText?: string
}>(), {
  showSource: true,
  emptyText: '暂无记录',
})
</script>

<template>
  <div v-if="logs.length > 0" class="table-wrap">
    <el-table :data="logs" class="console-table" size="small" style="width: 100%">
      <el-table-column label="时间" width="172">
        <template #default="{ row }">
          <span class="time-text">{{ row.createdAt }}</span>
        </template>
      </el-table-column>
      <el-table-column v-if="showSource" label="数据源" min-width="150">
        <template #default="{ row }">
          <span class="log-source">{{ row.sourceName }}</span>
        </template>
      </el-table-column>
      <el-table-column label="类型" width="92">
        <template #default="{ row }">
          <span class="log-type">{{ logTypeLabel(row.type) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="结果" width="86">
        <template #default="{ row }">
          <el-tag class="status-tag" :type="logTagTone(row)" disable-transitions>
            {{ logTagLabel(row) }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="耗时" width="78">
        <template #default="{ row }">
          <span class="time-text">{{ row.elapsedMs }}ms</span>
        </template>
      </el-table-column>
      <el-table-column label="详情" min-width="260">
        <template #default="{ row }">
          <div class="log-message">
            {{ row.message }}
            <div v-if="row.sql" class="log-sql">
              {{ row.sql }}
            </div>
          </div>
        </template>
      </el-table-column>
    </el-table>
  </div>
  <div v-else class="empty-state">
    {{ emptyText }}
  </div>
</template>
