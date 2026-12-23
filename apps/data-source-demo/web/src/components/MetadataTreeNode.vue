<script setup lang="ts">
import type { MetadataTreeNodeData } from '../types'

defineProps<{
  node: MetadataTreeNodeData
  depth: number
  selectedKey: string
}>()

defineEmits<{
  toggle: [node: MetadataTreeNodeData]
}>()

const ICON_PATHS: Record<MetadataTreeNodeData['type'], string> = {
  database: 'M2.5 2.5h11v11h-11z M2.5 6h11',
  schema: 'M2.5 2.5h11v11h-11z M3 6h10 M3 10h10 M8 2.5v11',
  table: 'M3 2.5h10v11H3z M3 6h10 M3 9.5h10 M6.5 6v7.5',
}
</script>

<template>
  <div class="tree-node">
    <div
      class="tree-row"
      :class="{ selected: node.key === selectedKey }"
      :style="{ paddingLeft: `${10 + depth * 16}px` }"
      @click="$emit('toggle', node)"
    >
      <span v-if="node.type === 'table'" class="tree-arrow-leaf" />
      <span v-else class="tree-arrow" :class="{ expanded: node.expanded }">▸</span>
      <span class="tree-icon" :class="`icon-${node.type}`">
        <svg class="tree-svg" viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.2">
          <path :d="ICON_PATHS[node.type]" />
        </svg>
      </span>
      <span class="tree-label">{{ node.name }}</span>
    </div>
    <div v-if="node.expanded && node.loading" class="tree-loading" :style="{ paddingLeft: `${32 + depth * 16}px` }">
      加载中...
    </div>
    <div v-if="node.error !== ''" class="tree-hint" :style="{ paddingLeft: `${32 + depth * 16}px` }">
      {{ node.error }}
    </div>
    <template v-if="node.expanded">
      <MetadataTreeNode
        v-for="child in node.children"
        :key="child.key"
        :node="child"
        :depth="depth + 1"
        :selected-key="selectedKey"
        @toggle="$emit('toggle', $event)"
      />
    </template>
  </div>
</template>
