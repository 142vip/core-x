<script setup lang="ts">
import type { VipMermaidTheme } from './mermaid-engine'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import { renderVipMermaidSvg } from './mermaid-engine'
import { layoutDiagram } from './mermaid-layout'
import { useDiagramViewport } from './mermaid-viewport'

const props = defineProps<{
  source: string
  theme: VipMermaidTheme
  title?: string
  copy?: (text: string) => boolean
}>()

const container = ref<HTMLElement | null>(null)
const fullButton = ref<HTMLButtonElement | null>(null)
const content = ref<HTMLElement | null>(null)
const viewport = ref<HTMLElement | null>(null)
const dialog = ref<HTMLDialogElement | null>(null)
const dialogId = `vip-diagram-${useId()}`
const full = ref(false)
const ready = ref(false)
const error = ref(false)
const copyLabel = ref('复制 Markdown')
const {
  active,
  scale,
  stageStyle,
  fit,
  measure,
  zoom,
  saveInlineView,
  restoreInlineView,
  fitIfResized,
  onPointerDown,
  onPointerMove,
  endPan,
  onWheel,
  onKeydown,
} = useDiagramViewport(viewport)
const interactive = computed(() => full.value || active.value)
let generation = 0
let sizeObserver: ResizeObserver
let resetTimer: ReturnType<typeof setTimeout>
let frame = 0

function reset(): void {
  fit(full.value)
}

function resize(): void {
  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(reset)
}

// 手机上地址栏的收放也会触发 resize。正文只跟随栏宽，全屏才跟随可视高度。
function resizeFullscreen(): void {
  if (full.value)
    resize()
}

// 替换前保留上一帧，切换配色时不闪空。只有内容变更才重置用户的阅读位置。
async function render(resetView: boolean): Promise<void> {
  const current = ++generation
  const stale = () => current !== generation
  const source = props.source.trim()
  const el = content.value
  if (!el || source.length === 0) {
    dialog.value?.close()
    error.value = !source
    ready.value = false
    el?.replaceChildren()
    return
  }
  try {
    const markup = await renderVipMermaidSvg(source, props.theme, stale)
    if (stale())
      return
    el.innerHTML = markup
    const svg = el.querySelector('svg')
    if (!svg)
      throw new Error('未生成图表')
    layoutDiagram(svg, source)
    measure(svg)
    if (resetView || !ready.value)
      reset()
    error.value = false
    ready.value = true
  }
  catch {
    if (stale())
      return
    ready.value = false
    error.value = true
    el.replaceChildren()
    dialog.value?.close()
  }
}

async function copySource(): Promise<void> {
  const text = `\`\`\`mermaid\n${props.source.trim()}\n\`\`\``
  try {
    if (!props.copy?.(text))
      await navigator.clipboard.writeText(text)
    copyLabel.value = '已复制'
  }
  catch {
    copyLabel.value = '复制失败'
  }
  clearTimeout(resetTimer)
  resetTimer = setTimeout(() => copyLabel.value = '复制 Markdown', 1800)
}

/** 导出时固定当前页面的配色，阅读时的缩放和平移不写入文件。 */
function download(): void {
  const svg = content.value?.querySelector('svg')
  if (!svg)
    return
  const clone = svg.cloneNode(true)
  if (!(clone instanceof SVGSVGElement))
    return
  const elements = svg.querySelectorAll('*')
  clone.querySelectorAll('*').forEach((node, i) => {
    if (!(node instanceof SVGElement || node instanceof HTMLElement))
      return
    const style = getComputedStyle(elements[i])
    for (const key of ['fill', 'stroke', 'stroke-width', 'stroke-linejoin', 'stroke-linecap', 'color', 'background-color', 'font-family', 'font-size', 'font-weight', 'line-height', 'text-align', 'text-anchor', 'text-wrap', 'paint-order']) {
      const value = style.getPropertyValue(key)
      if (value && !value.includes('url('))
        node.style.setProperty(key, value, 'important')
    }
  })
  clone.style.backgroundColor = getComputedStyle(document.body).backgroundColor
  const file = new Blob([new XMLSerializer().serializeToString(clone)], { type: 'image/svg+xml' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(file)
  link.download = `${props.title || svg.getAttribute('aria-roledescription') || 'mermaid'}.svg`
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}

async function toggleFull(): Promise<void> {
  if (full.value) {
    dialog.value?.close()
    return
  }
  if (!dialog.value?.isConnected || !ready.value)
    return
  saveInlineView()
  // 全屏时画布移入 dialog，保留正文占位，避免靠近页尾时滚动位置跳变。
  if (container.value)
    container.value.style.height = `${container.value.offsetHeight}px`
  cancelAnimationFrame(frame)
  full.value = true
  await nextTick()
  dialog.value?.showModal()
  reset()
  viewport.value?.focus({ preventScroll: true })
}

async function closeFull(): Promise<void> {
  full.value = false
  await nextTick()
  if (container.value)
    container.value.style.height = ''
  cancelAnimationFrame(frame)
  restoreInlineView()
  fullButton.value?.focus({ preventScroll: true })
}

function toggleDrag(): void {
  active.value = !active.value
  if (active.value)
    viewport.value?.focus({ preventScroll: true })
}

function handleKeys(event: KeyboardEvent): void {
  if (event.key === 'Escape' && !full.value)
    active.value = false
  else if (event.key === '0')
    reset()
  else
    onKeydown(event)
}

onMounted(() => {
  // 监听正文栏本身，展开侧栏、打开折叠面板时也会重新适配。
  sizeObserver = new ResizeObserver(() => fitIfResized(full.value))
  if (viewport.value)
    sizeObserver.observe(viewport.value)
  window.addEventListener('resize', resizeFullscreen)
  void render(true)
})
watch([() => props.source, () => props.theme], ([source], [previous]) => render(source !== previous))
onBeforeUnmount(() => {
  generation++
  cancelAnimationFrame(frame)
  clearTimeout(resetTimer)
  sizeObserver?.disconnect()
  window.removeEventListener('resize', resizeFullscreen)
})
</script>

<template>
  <div ref="container" class="vip-mermaid" :data-diagram-theme="theme">
    <dialog :id="dialogId" ref="dialog" class="vip-diagram-dialog" :aria-label="title || '图表预览'" @close="closeFull" />
    <!-- 站内跳转时父树仍在离屏挂载，等本轮 DOM 就绪后再解析同一组件里的 dialog。 -->
    <Teleport defer :to="`#${dialogId}`" :disabled="!full">
      <div class="vip-diagram-tools" role="group" aria-label="图表操作" @keydown="handleKeys">
        <template v-if="ready">
          <button v-if="!full" type="button" title="拖动图表" aria-label="拖动图表" :aria-pressed="active" @click="toggleDrag">
            <svg viewBox="0 0 24 24"><path d="M8 12V5a1.5 1.5 0 0 1 3 0v6-8a1.5 1.5 0 0 1 3 0v8-6a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v7a7 7 0 0 1-7 7h-1c-3 0-4-1-6-4l-3-5a1.6 1.6 0 0 1 2.5-2L8 14z" /></svg>
          </button>
          <button type="button" title="缩小" aria-label="缩小" @click="zoom(0.8)">
            <svg viewBox="0 0 24 24"><path d="M5 12h14" /></svg>
          </button>
          <button class="vip-diagram-ratio" type="button" title="还原比例并居中" aria-label="还原" @click="reset">
            {{ Math.round(scale * 100) }}%
          </button>
          <button type="button" title="放大" aria-label="放大" :disabled="scale >= 4" @click="zoom(1.25)">
            <svg viewBox="0 0 24 24"><path d="M5 12h14M12 5v14" /></svg>
          </button>
        </template>
        <button type="button" :aria-label="copyLabel" :title="copyLabel" @click="copySource">
          <svg viewBox="0 0 24 24">
            <path v-if="copyLabel === '已复制'" d="m5 12 4 4 10-10" />
            <path v-else d="M8 8h13v13H8zM16 5V3H3v13h2" />
          </svg>
        </button>
        <template v-if="ready">
          <button type="button" title="下载 SVG" aria-label="下载 SVG" @click="download">
            <svg viewBox="0 0 24 24"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" /></svg>
          </button>
          <button ref="fullButton" type="button" aria-haspopup="dialog" :aria-controls="dialogId" :title="full ? '退出全屏' : '全屏查看'" :aria-label="full ? '退出全屏' : '全屏查看'" @click="toggleFull">
            <svg viewBox="0 0 24 24">
              <path :d="full ? 'm6 6 12 12M6 18 18 6' : 'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5'" />
            </svg>
          </button>
        </template>
      </div>
      <div
        ref="viewport"
        class="vip-diagram-view"
        :class="{ interactive }"
        role="group"
        :tabindex="ready ? 0 : -1"
        :aria-label="title || '图表，按加减号缩放、方向键平移、0 还原'"
        @keydown="handleKeys"
        @wheel="onWheel"
        @pointerdown="onPointerDown"
        @pointermove="onPointerMove"
        @lostpointercapture="endPan"
      >
        <div ref="content" class="vip-mermaid__content mermaid-content" :style="stageStyle" />
        <span v-if="!ready" role="status">{{ error ? '图表未能显示，请检查源码' : '正在绘制图表' }}</span>
      </div>
    </Teleport>
  </div>
</template>
