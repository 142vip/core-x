<script setup lang="ts">
import type { ConnectionTestResult } from 'data-source-demo'
import { CircleCheckFilled, CircleCloseFilled } from '@element-plus/icons-vue'

defineProps<{
  result: ConnectionTestResult
}>()
</script>

<template>
  <div v-if="result.success" class="result-card result-success">
    <span class="result-icon">
      <el-icon :size="18">
        <CircleCheckFilled />
      </el-icon>
    </span>
    <div>
      <div class="result-title">
        连接成功
      </div>
      <div class="result-meta">
        耗时 {{ result.elapsedMs }}ms · 服务端版本 {{ result.serverVersion || '-' }} · 编码 {{ result.charset || '-' }}
      </div>
    </div>
  </div>
  <div v-else class="result-card result-failure">
    <span class="result-icon">
      <el-icon :size="18">
        <CircleCloseFilled />
      </el-icon>
    </span>
    <div>
      <div class="result-title">
        连接失败
      </div>
      <div class="result-message">
        {{ result.message || '连接失败' }}
      </div>
      <div class="result-meta">
        耗时 {{ result.elapsedMs ?? 0 }}ms{{ result.testedAt ? ` · ${result.testedAt}` : '' }}
      </div>
    </div>
  </div>
</template>
