<script setup lang="ts">
import { ref, useId } from 'vue'

defineProps<{ title?: string }>()
const open = ref(false)
// 标题可能包含 SVG，同名分组也要有独立的控制目标。
const id = useId()
</script>

<template>
  <div v-if="title" class="vip-nav-screen-menu-group">
    <button class="vp-nav-screen-menu-title" type="button" :aria-expanded="open" :aria-controls="id" @click="open = !open">
      <span class="text" v-html="title" />
      <span class="arrow" aria-hidden="true" />
    </button>
    <div :id="id" class="vip-nav-screen-menu-collapse" :inert="!open">
      <div class="vp-nav-screen-menu">
        <slot />
      </div>
    </div>
  </div>
  <slot v-else />
</template>
