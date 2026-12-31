<script setup lang="ts">
import { useRoute } from 'vitepress'
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { themeColors as colors, themeColorKey } from '../core/theme-color'

const route = useRoute()
const root = ref<HTMLElement>()
const trigger = ref<HTMLButtonElement>()
const open = ref(false)
const current = ref(colors[0].id)

function close() {
  open.value = false
  trigger.value?.focus({ preventScroll: true })
}

function select(id: string) {
  current.value = id
  document.documentElement.dataset.vipColor = id
  try {
    localStorage.setItem(themeColorKey, id)
  }
  catch {
    // 禁用本地存储时仍允许在当前页面切换。
  }
  close()
}

function dismiss(event: Event) {
  if (open.value && event.target instanceof Node && !root.value?.contains(event.target))
    open.value = false
}

watch(() => route.path, () => {
  open.value = false
})

onMounted(() => {
  // 首屏脚本已经还原配色，挂载后只同步选中标记，避免 SSR 状态不一致。
  const active = document.documentElement.dataset.vipColor
  current.value = colors.find(color => color.id === active)?.id ?? colors[0].id
  document.addEventListener('pointerdown', dismiss)
  document.addEventListener('focusin', dismiss)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', dismiss)
  document.removeEventListener('focusin', dismiss)
})
</script>

<template>
  <div ref="root" class="vip-palette" @keydown.esc.stop="close">
    <button
      ref="trigger"
      type="button"
      class="vip-palette-trigger"
      aria-label="选择主题色"
      :aria-expanded="open"
      aria-controls="vip-colors"
      @click="open = !open"
    />
    <Transition name="vip-palette">
      <div v-show="open" id="vip-colors" role="group" aria-label="主题色">
        <button
          v-for="color in colors"
          :key="color.id"
          type="button"
          :data-vip-color="color.id"
          :aria-label="color.label"
          :title="color.label"
          :aria-pressed="current === color.id"
          @click="select(color.id)"
        >
          <svg v-if="current === color.id" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="m3 8 3 3 7-7" />
          </svg>
        </button>
      </div>
    </Transition>
  </div>
</template>
