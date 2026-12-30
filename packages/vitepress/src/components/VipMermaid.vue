<script setup lang="ts">
import copy from 'copy-to-clipboard'
import { computed } from 'vue'
import { resolveVipMermaidTheme } from '../core/mermaid-theme'
import { useVipDocTheme } from './composables/useVipDocTheme'
import VipDiagram from './VipDiagram.vue'

const props = defineProps<{ code: string, theme?: string }>()
const { isDark } = useVipDocTheme()
const source = computed(() => {
  try {
    return decodeURIComponent(props.code).trim()
  }
  catch {
    return props.code.trim()
  }
})
</script>

<template>
  <VipDiagram :source="source" :theme="resolveVipMermaidTheme(isDark, theme)" :copy="copy" />
</template>
