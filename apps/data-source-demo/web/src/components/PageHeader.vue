<script setup lang="ts">
defineProps<{
  title: string
  subtitle?: string
}>()
</script>

<template>
  <div class="page-head">
    <div>
      <h1>{{ title }}</h1>
      <p v-if="subtitle !== undefined && subtitle !== ''" class="page-subtitle">
        {{ subtitle }}
      </p>
    </div>
    <slot name="extra" />
  </div>
</template>
