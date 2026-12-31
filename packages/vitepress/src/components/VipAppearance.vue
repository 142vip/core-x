<script setup lang="ts">
import { useData } from 'vitepress'
import { computed, inject } from 'vue'
import { switchAppearance } from './theme-transition'

const { isDark, theme } = useData()
const label = computed(() => isDark.value
  ? theme.value.lightModeSwitchTitle || '切换到浅色模式'
  : theme.value.darkModeSwitchTitle || '切换到深色模式')

// 使用者提供了自定义切换动画时，不再叠加默认过渡。
const toggle = inject('toggle-appearance', async (event: MouseEvent) => {
  const dark = !isDark.value
  await switchAppearance(event, dark, () => {
    isDark.value = dark
  })
})
</script>

<template>
  <button type="button" class="vip-appearance" :title="label" :aria-label="label" @click="toggle">
    <span class="vpi-moon" aria-hidden="true" />
    <span class="vpi-sun" aria-hidden="true" />
  </button>
</template>

<style scoped>
.vip-appearance {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  pointer-events: auto;
  border: 1px solid var(--vip-fab-border);
  border-radius: 50%;
  color: var(--vip-fab-fg);
  background: var(--vip-fab-bg);
  box-shadow: var(--vip-fab-shadow);
  backdrop-filter: blur(14px) saturate(120%);
  transition: color var(--vip-ease), border-color var(--vip-ease), background-color var(--vip-ease);
}

.vip-appearance:is(:hover, :focus-visible) {
  color: var(--vip-link);
  background: var(--vip-fab-bg-hover);
  border-color: var(--vip-fab-active-border);
}

span {
  grid-area: 1 / 1;
  font-size: 18px;
  transition: opacity var(--vip-ease), transform var(--vip-ease);
}

html:not(.dark) .vpi-sun, html.dark .vpi-moon {
  opacity: 0;
  transform: rotate(-90deg) scale(.6);
}

@media (max-width: 768px) {
  .vip-appearance {
    width: 40px;
    height: 40px;
  }
}
</style>
