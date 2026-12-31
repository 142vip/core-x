<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId } from 'vue'

/** 文档示例中的短选项列表。方向键只移动光标，确认后才修改示例。 */
const props = defineProps<{ label: string, options: Record<string, string> }>()
const value = defineModel<string>({ required: true })
const items = computed(() => Object.entries(props.options))
const id = useId()
const root = ref<HTMLElement>()
const trigger = ref<HTMLButtonElement>()
const open = ref(false)
const above = ref(false)
const cursor = ref(0)

function toggle() {
  if (!open.value && trigger.value) {
    const rect = trigger.value.getBoundingClientRect()
    const below = window.innerHeight - rect.bottom
    // 预留底栏高度，靠近窗口下边缘时改向上展开。
    above.value = below < 200 && rect.top > below
    cursor.value = Math.max(0, items.value.findIndex(([key]) => key === value.value))
  }
  open.value = !open.value
}

function choose(index: number) {
  const item = items.value[index]
  if (item) {
    value.value = item[0]
  }
  open.value = false
  trigger.value?.focus({ preventScroll: true })
}

async function move(step: number) {
  if (!open.value) {
    toggle()
  }
  cursor.value = Math.max(0, Math.min(items.value.length - 1, cursor.value + step))
  await nextTick()
  document.getElementById(`${id}-${cursor.value}`)?.scrollIntoView({ block: 'nearest' })
}

function dismiss(event: Event) {
  if (event.target instanceof Node && !root.value?.contains(event.target)) {
    open.value = false
  }
}

onMounted(() => document.addEventListener('pointerdown', dismiss))
onBeforeUnmount(() => document.removeEventListener('pointerdown', dismiss))
</script>

<template>
  <div ref="root" class="vip-select">
    <span :id="`${id}-label`">{{ label }}</span>
    <button
      ref="trigger"
      type="button"
      role="combobox"
      :aria-labelledby="`${id}-label`"
      :aria-expanded="open"
      :aria-controls="id"
      :aria-activedescendant="open ? `${id}-${cursor}` : undefined"
      :disabled="!items.length"
      @click="toggle"
      @keydown.down.prevent="move(1)"
      @keydown.up.prevent="move(-1)"
      @keydown.home.prevent="move(-items.length)"
      @keydown.end.prevent="move(items.length)"
      @keydown.enter.prevent="open ? choose(cursor) : toggle()"
      @keydown.space.prevent="open ? choose(cursor) : toggle()"
      @keydown.esc.stop="open = false"
      @blur="open = false"
    >
      {{ options[value] }}
      <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 8 5 5 5-5" /></svg>
    </button>
    <div v-show="open" :id="id" role="listbox" :aria-label="label" :class="{ above }">
      <div
        v-for="([key, text], index) in items"
        :id="`${id}-${index}`"
        :key="key"
        role="option"
        :aria-selected="key === value"
        :class="{ current: cursor === index }"
        @pointermove="cursor = index"
        @mousedown.prevent
        @click="choose(index)"
      >
        {{ text }}
        <svg v-if="key === value" viewBox="0 0 20 20" aria-hidden="true"><path d="m4 10 4 4 8-8" /></svg>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* 窄屏的两项筛选保留在同一行，避免展开后遮住另一项的标签。 */
:global(.vip-select-row) {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1rem;
}

.vip-select {
  display: inline-flex;
  position: relative;
  align-items: center;
  gap: 0.5rem;
  color: var(--vip-muted, currentColor);
  font-size: 0.875rem;
  line-height: 1.5;
}

button, [role="option"] {
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-sizing: border-box;
  gap: 0.625rem;
  padding: 0.4375rem 0.625rem;
  min-height: 2.25rem;
  border-radius: 6px;
  color: var(--vip-nav-text, currentColor);
  font: inherit;
  cursor: pointer;
  transition: background-color var(--vip-ease), color var(--vip-ease), border-color var(--vip-ease);
}

button {
  min-width: 7.75rem;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
}

button:is(:hover, :focus-visible, [aria-expanded="true"]) {
  border-color: var(--vip-link, var(--vp-c-accent));
}

button:is(:focus-visible, [aria-expanded="true"]) {
  outline: 3px solid var(--vip-menu-active);
  outline-offset: 0;
}

svg {
  width: 1rem;
  height: 1rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform var(--vip-ease);
}

button[aria-expanded="true"] svg {
  transform: rotate(180deg);
}

[role="listbox"] {
  box-sizing: border-box;
  position: absolute;
  inset-inline: auto 0;
  top: calc(100% + 0.375rem);
  z-index: 10;
  min-width: 7.75rem;
  width: max-content;
  max-height: min(13rem, 40dvh);
  padding: 0.25rem;
  overflow-y: auto;
  overscroll-behavior: contain;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: var(--vip-radius);
  box-shadow: 0 8px 28px rgb(12 28 54 / 14%);
  animation: vip-options-in var(--vip-ease);
}

[role="listbox"].above {
  top: auto;
  bottom: calc(100% + 0.375rem);
}

[role="option"].current {
  background: var(--vp-c-bg-soft);
}

[role="option"][aria-selected="true"] {
  color: var(--vip-link, var(--vp-c-accent));
  font-weight: 600;
}

@keyframes vip-options-in {
  from { opacity: 0; }
}

@media (max-width: 419px) {
  .vip-select-row .vip-select {
    flex: 1 1 7.5rem;
    flex-direction: column;
    align-items: stretch;
    gap: 0.25rem;
  }

  .vip-select-row button {
    min-width: 0;
  }

  .vip-select-row [role="listbox"] {
    width: 100%;
    min-width: 0;
  }
}

@media (pointer: coarse) {
  button, [role="option"] {
    min-height: 2.75rem;
  }
}
</style>
