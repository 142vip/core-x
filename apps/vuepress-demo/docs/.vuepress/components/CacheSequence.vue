<script setup>
import { computed, ref } from 'vue'

const response = ref('unchanged')
const sequence = computed(() => {
  const unchanged = response.value === 'unchanged'
  return `sequenceDiagram
  participant B as 浏览器
  participant S as 服务器
  B->>S: GET /article
  S-->>B: 200 OK，正文<br/>ETag: "v1"
  B->>S: GET /article<br/>If-None-Match: "v1"
  S-->>B: ${unchanged ? '304 Not Modified' : '200 OK，新正文<br/>ETag: "v2"'}
  B->>B: ${unchanged ? '使用缓存的正文' : '更新缓存'}`
})
</script>

<template>
  <VipSelect v-model="response" label="文章状态" :options="{ unchanged: '未修改', changed: '已更新' }" />
  <VipMermaid :source="sequence" />
</template>
