<script setup lang="ts">
import { decodeData, useDarkMode } from '@vuepress/helper/client'
import { computed } from 'vue'
import VipDiagram from './VipDiagram.vue'

// 继续消费插件生成的压缩数据，包括带标题的围栏与容器语法。
const props = defineProps<{ code: string, title?: string }>()
const dark = useDarkMode()
const source = computed(() => decodeData(props.code))
</script>

<template>
  <div class="mermaid-wrapper">
    <VipDiagram :source="source" :theme="dark ? 'dark' : 'default'" :title="title && decodeData(title)" />
  </div>
</template>
