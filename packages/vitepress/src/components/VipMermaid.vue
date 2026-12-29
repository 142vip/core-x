<script lang="ts" setup>
/**
 * VipMermaid：渲染 Mermaid 架构图，并按内容尺寸自动切换展示模式。
 *
 * - 静态模式：内容可完整展示时居中显示，高度随内容自适应
 * - 交互模式：内容超出区域时提供缩放、平移、还原与全屏；悬停显示「启用交互」按钮，点击后挂载滚轮/拖拽
 */
import copy from 'copy-to-clipboard'
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import {
  renderVipMermaidSvg,
  resolveVipMermaidTheme,
} from '../core/mermaid-theme'
import { useVipDocTheme } from './composables/useVipDocTheme'
import { getVipMermaidInteractiveViewportHeight, measureVipMermaidFit, useVipMermaidViewport } from './utils/vip-mermaid-viewport'

type VipMermaidCopyState = 'idle' | 'copied' | 'failed'

const props = defineProps<{
  /** encodeURIComponent 后的 mermaid 源码 */
  code: string
  /** 官方主题：default / forest / neutral / base / dark */
  theme?: string
}>()

const { isDark } = useVipDocTheme()
const panelRef = ref<HTMLElement | null>(null)
const inlineViewportRef = ref<HTMLElement | null>(null)
const inlineContentRef = ref<HTMLElement | null>(null)
const fullscreenViewportRef = ref<HTMLElement | null>(null)
const fullscreenContentRef = ref<HTMLElement | null>(null)
const errorMessage = ref('')
const fullscreenOpen = ref(false)
const fullscreenContent = ref('')
/** 内容超出展示区域时为 true，此时启用缩放、平移与全屏 */
const needsInteraction = ref(false)
const panelHeight = ref(0)
const fullscreenTrigger = ref<HTMLButtonElement | null>(null)
const closeButton = ref<HTMLButtonElement | null>(null)
/** 用户点击图表后为 true，才挂载滚轮/拖拽，避免与页面滚动冲突 */
const panZoomArmed = ref(false)
/** 已成功渲染 SVG 时为 true，用于显示复制等通用操作 */
const hasContent = ref(false)
const copyState = ref<VipMermaidCopyState>('idle')

const inlineViewport = useVipMermaidViewport(inlineViewportRef, inlineContentRef)
const fullscreenViewport = useVipMermaidViewport(fullscreenViewportRef, fullscreenContentRef)
const inlineStageStyle = inlineViewport.stageStyle
const fullscreenStageStyle = fullscreenViewport.stageStyle

/** 渲染代际计数，切换主题时丢弃过期结果，避免空白闪烁 */
let generation = 0
/** 复制状态提示定时器 */
let copyResetTimer: ReturnType<typeof setTimeout> | null = null

/** 将 fence 传入的 URI 编码源码解码为 Mermaid 文本 */
function decodeSource(): string {
  try {
    return decodeURIComponent(props.code).trim()
  }
  catch {
    return props.code.trim()
  }
}

/**
 * 修正 Mermaid 注入的 SVG 样式。
 * 移除 `max-width: 100%`，避免在绝对定位容器内宽度塌缩为 0。
 */
function normalizeMermaidSvg(container: HTMLElement): void {
  const svg = container.querySelector('svg')
  if (svg == null) {
    return
  }

  svg.style.maxWidth = 'none'
  svg.style.width = 'auto'
  svg.style.height = 'auto'

  const box = svg.viewBox.baseVal
  if (box.width && box.height) {
    svg.style.width = `${box.width}px`
    svg.style.height = `${box.height}px`
  }
}

/** 渲染或窗口尺寸变化后，同步静态 / 交互模式与视口布局 */
async function syncViewportLayout(): Promise<void> {
  await nextTick()
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      updateDisplayMode()
      if (needsInteraction.value && fullscreenOpen.value) {
        fullscreenViewport.fitToView()
      }
    })
  })
}

/**
 * 根据内容尺寸决定展示模式。
 * 能完整放下时使用静态居中；超出时切换为固定视口并挂载交互能力。
 */
function updateDisplayMode(): void {
  const panel = panelRef.value
  const content = inlineContentRef.value
  if (panel == null || content == null || content.innerHTML.length === 0) {
    needsInteraction.value = false
    panZoomArmed.value = false
    inlineViewport.unmountViewport()
    inlineViewport.resetTransform()
    return
  }

  const panelWidth = panel.clientWidth
  const interactiveHeight = getVipMermaidInteractiveViewportHeight()
  const measure = measureVipMermaidFit(panelWidth, interactiveHeight, content)

  if (measure == null) {
    needsInteraction.value = false
    panZoomArmed.value = false
    inlineViewport.unmountViewport()
    inlineViewport.resetTransform()
    return
  }

  needsInteraction.value = !measure.fitsNaturally

  if (needsInteraction.value) {
    // 长横图只保留必要的操作空间，避免手机上出现大段空白。
    panelHeight.value = Math.min(interactiveHeight, Math.max(186, Math.ceil(measure.metrics.height * measure.fitScale) + 80))
    if (panZoomArmed.value) {
      inlineViewport.mountViewport()
    }
    else {
      inlineViewport.unmountViewport()
    }
    void nextTick(() => inlineViewport.fitToView())
    return
  }

  panZoomArmed.value = false

  inlineViewport.unmountViewport()
  inlineViewport.resetTransform()
  if (fullscreenOpen.value) {
    closeFullscreen()
  }
}

/** 将内联 SVG 同步到全屏容器 */
function syncFullscreenContent(): void {
  if (inlineContentRef.value != null) {
    fullscreenContent.value = inlineContentRef.value.innerHTML
  }
}

/** 复制按钮提示文案 */
function getCopyLabel(state: VipMermaidCopyState): string {
  if (state === 'copied') {
    return '已复制'
  }
  if (state === 'failed') {
    return '复制失败'
  }
  return '复制 Markdown'
}

/**
 * 组装为官方兼容的 Markdown fence。
 * 仅包含 `mermaid` 语言标识，不附带插件主题（主题配置不一定适配官方 Mermaid）。
 */
function buildMermaidMarkdownFence(source: string): string {
  return `\`\`\`mermaid\n${source.trimEnd()}\n\`\`\``
}

/** 复制 Markdown 代码块到剪贴板 */
function copySource(): void {
  const source = decodeSource()
  if (source.length === 0) {
    return
  }

  const copied = copy(buildMermaidMarkdownFence(source))
  copyState.value = copied ? 'copied' : 'failed'

  if (copyResetTimer != null) {
    clearTimeout(copyResetTimer)
  }
  copyResetTimer = setTimeout(() => {
    copyState.value = 'idle'
    copyResetTimer = null
  }, 2000)
}

/** 打开全屏预览，仅交互模式下可用 */
async function openFullscreen(): Promise<void> {
  if (!needsInteraction.value || inlineContentRef.value == null || inlineContentRef.value.innerHTML.length === 0) {
    return
  }

  syncFullscreenContent()
  fullscreenOpen.value = true
  document.body.classList.add('vip-mermaid-fs-open')
  await nextTick()
  closeButton.value?.focus({ preventScroll: true })
  fullscreenViewport.mountViewport()
  await syncViewportLayout()
}

/** 关闭全屏预览并恢复页面滚动 */
function closeFullscreen(): void {
  if (!fullscreenOpen.value)
    return
  fullscreenOpen.value = false
  fullscreenTrigger.value?.focus({ preventScroll: true })
  document.body.classList.remove('vip-mermaid-fs-open')
  fullscreenViewport.unmountViewport()
}

/** 交互模式：挂载滚轮/拖拽（点击图表或操作栏提示钮后触发） */
function activatePanZoomArm(): void {
  if (!needsInteraction.value || panZoomArmed.value) {
    return
  }

  panZoomArmed.value = true
  inlineViewport.mountViewport()
  inlineViewport.fitToView()
}

/** 监听 Esc 键关闭全屏 */
function onDocumentKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape' && fullscreenOpen.value) {
    closeFullscreen()
  }
}

/** 渲染 Mermaid SVG，并在完成后更新展示模式 */
async function render(): Promise<void> {
  const el = inlineContentRef.value
  if (el == null || typeof window === 'undefined') {
    return
  }

  const source = decodeSource()
  if (source.length === 0) {
    el.innerHTML = ''
    errorMessage.value = ''
    needsInteraction.value = false
    hasContent.value = false
    inlineViewport.unmountViewport()
    inlineViewport.resetTransform()
    return
  }

  const current = ++generation
  const isStale = () => current !== generation
  const theme = resolveVipMermaidTheme(isDark.value, props.theme)

  try {
    const svg = await renderVipMermaidSvg(source, theme, isStale)
    if (isStale() || inlineContentRef.value == null) {
      return
    }

    if (svg.length > 0) {
      inlineContentRef.value.innerHTML = svg
      normalizeMermaidSvg(inlineContentRef.value)
      errorMessage.value = ''
      hasContent.value = true
      if (fullscreenOpen.value) {
        syncFullscreenContent()
      }
      await syncViewportLayout()
    }
  }
  catch (error) {
    if (isStale()) {
      return
    }
    errorMessage.value = error instanceof Error ? error.message : String(error)
    hasContent.value = false
    closeFullscreen()
  }
}

onMounted(() => {
  document.addEventListener('keydown', onDocumentKeydown)
  void render()

  void nextTick(() => {
    setupResizeObserver()
  })
})

let resizeObserver: ResizeObserver | null = null

/**
 * 监听面板尺寸变化。
 * 窗口缩放或侧边栏折叠时，重新判断静态 / 交互模式。
 */
function setupResizeObserver(): void {
  resizeObserver?.disconnect()
  const panel = panelRef.value
  if (panel == null || typeof ResizeObserver === 'undefined') {
    return
  }

  resizeObserver = new ResizeObserver(() => {
    updateDisplayMode()
  })
  resizeObserver.observe(panel)
}

onBeforeUnmount(() => {
  generation += 1
  document.removeEventListener('keydown', onDocumentKeydown)
  document.body.classList.remove('vip-mermaid-fs-open')
  if (copyResetTimer != null) {
    clearTimeout(copyResetTimer)
    copyResetTimer = null
  }
  resizeObserver?.disconnect()
  resizeObserver = null
  inlineViewport.unmountViewport()
  fullscreenViewport.unmountViewport()
})

watch(
  [isDark, () => props.code, () => props.theme],
  () => {
    void render()
  },
  { flush: 'post' },
)
</script>

<template>
  <div class="vip-mermaid">
    <div
      v-show="errorMessage.length === 0"
      ref="panelRef"
      :class="{ 'vip-mermaid__panel--interactive': needsInteraction }"
      class="vip-mermaid__panel"
    >
      <div
        v-if="hasContent"
        class="vip-mermaid__actions"
        @click.stop
      >
        <button
          v-if="needsInteraction && !panZoomArmed"
          aria-label="点击启用缩放与拖拽"
          class="vip-mermaid__btn"
          title="点击启用缩放与拖拽"
          type="button"
          @click="activatePanZoomArm"
        >
          <svg
            aria-hidden="true"
            class="vip-mermaid__icon"
            viewBox="0 0 24 24"
          >
            <path
              d="M9 11V6a2 2 0 1 1 4 0v5M9 11H7a2 2 0 0 0-2 2v1a5 5 0 0 0 5 5h4a5 5 0 0 0 5-5v-1a2 2 0 0 0-2-2h-2"
              fill="none"
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
            />
          </svg>
        </button>
        <button
          :aria-label="getCopyLabel(copyState)"
          :class="{
            'vip-mermaid__btn--success': copyState === 'copied',
            'vip-mermaid__btn--danger': copyState === 'failed',
          }"
          :title="getCopyLabel(copyState)"
          class="vip-mermaid__btn"
          type="button"
          @click="copySource"
        >
          <svg
            v-if="copyState === 'copied'"
            aria-hidden="true"
            class="vip-mermaid__icon"
            viewBox="0 0 24 24"
          >
            <path
              d="M20 6 9 17l-5-5"
              fill="none"
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
            />
          </svg>
          <svg
            v-else-if="copyState === 'failed'"
            aria-hidden="true"
            class="vip-mermaid__icon"
            viewBox="0 0 24 24"
          >
            <path
              d="M18 6 6 18M6 6l12 12"
              fill="none"
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
            />
          </svg>
          <svg
            v-else
            aria-hidden="true"
            class="vip-mermaid__icon"
            viewBox="0 0 24 24"
          >
            <rect
              fill="none"
              height="13"
              rx="2"
              ry="2"
              stroke="currentColor"
              stroke-width="2"
              width="13"
              x="9"
              y="9"
            />
            <path
              d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            />
          </svg>
        </button>
        <button
          v-if="needsInteraction"
          aria-label="还原视图"
          class="vip-mermaid__btn"
          title="还原视图"
          type="button"
          @click="inlineViewport.resetView()"
        >
          <svg
            aria-hidden="true"
            class="vip-mermaid__icon"
            viewBox="0 0 24 24"
          >
            <path
              d="M3 12a9 9 0 0 1 15-6.7L21 8"
              fill="none"
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
            />
            <path
              d="M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16"
              fill="none"
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
            />
          </svg>
        </button>
        <button
          v-if="needsInteraction"
          ref="fullscreenTrigger"
          aria-label="全屏查看 Mermaid 图"
          class="vip-mermaid__btn"
          title="全屏查看"
          type="button"
          @click="openFullscreen"
        >
          <svg
            aria-hidden="true"
            class="vip-mermaid__icon"
            viewBox="0 0 24 24"
          >
            <path
              d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"
              fill="none"
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
            />
          </svg>
        </button>
      </div>

      <div
        ref="inlineViewportRef"
        :style="needsInteraction ? { height: `${panelHeight}px` } : undefined"
        :class="{
          'vip-mermaid__viewport--interactive': needsInteraction,
          'vip-mermaid__viewport--armed': panZoomArmed,
        }"
        class="vip-mermaid__viewport"
        @click="activatePanZoomArm"
      >
        <div
          :class="{ 'vip-mermaid__stage--interactive': needsInteraction }"
          :style="needsInteraction ? inlineStageStyle : undefined"
          class="vip-mermaid__stage"
        >
          <div
            ref="inlineContentRef"
            class="vip-mermaid__content"
          />
        </div>
      </div>
    </div>

    <pre
      v-if="errorMessage.length > 0"
      class="vip-mermaid__error"
    >Mermaid 渲染失败：{{ errorMessage }}</pre>

    <Teleport to="body">
      <div
        v-if="fullscreenOpen"
        aria-label="Mermaid 全屏预览"
        aria-modal="true"
        class="vip-mermaid-fs"
        role="dialog"
      >
        <div class="vip-mermaid-fs__toolbar">
          <span class="vip-mermaid-fs__hint">拖拽移动 · 双指缩放 · ESC 关闭</span>
          <div class="vip-mermaid-fs__actions">
            <button type="button" class="vip-mermaid__btn" aria-label="缩小" @click="fullscreenViewport.zoomBy(0.8)">
              −
            </button>
            <button type="button" class="vip-mermaid__btn" aria-label="放大" @click="fullscreenViewport.zoomBy(1.25)">
              +
            </button>
            <button
              :aria-label="getCopyLabel(copyState)"
              :class="{
                'vip-mermaid__btn--success': copyState === 'copied',
                'vip-mermaid__btn--danger': copyState === 'failed',
              }"
              :title="getCopyLabel(copyState)"
              class="vip-mermaid__btn"
              type="button"
              @click="copySource"
            >
              <svg
                v-if="copyState === 'copied'"
                aria-hidden="true"
                class="vip-mermaid__icon"
                viewBox="0 0 24 24"
              >
                <path
                  d="M20 6 9 17l-5-5"
                  fill="none"
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                />
              </svg>
              <svg
                v-else-if="copyState === 'failed'"
                aria-hidden="true"
                class="vip-mermaid__icon"
                viewBox="0 0 24 24"
              >
                <path
                  d="M18 6 6 18M6 6l12 12"
                  fill="none"
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                />
              </svg>
              <svg
                v-else
                aria-hidden="true"
                class="vip-mermaid__icon"
                viewBox="0 0 24 24"
              >
                <rect
                  fill="none"
                  height="13"
                  rx="2"
                  ry="2"
                  stroke="currentColor"
                  stroke-width="2"
                  width="13"
                  x="9"
                  y="9"
                />
                <path
                  d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                />
              </svg>
            </button>
            <button
              aria-label="还原视图"
              class="vip-mermaid__btn"
              title="还原视图"
              type="button"
              @click="fullscreenViewport.resetView()"
            >
              <svg
                aria-hidden="true"
                class="vip-mermaid__icon"
                viewBox="0 0 24 24"
              >
                <path
                  d="M3 12a9 9 0 0 1 15-6.7L21 8"
                  fill="none"
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                />
                <path
                  d="M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16"
                  fill="none"
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                />
              </svg>
            </button>
            <button
              ref="closeButton"
              class="vip-mermaid__btn vip-mermaid__btn--text"
              type="button"
              @click="closeFullscreen"
            >
              关闭
            </button>
          </div>
        </div>

        <div
          ref="fullscreenViewportRef"
          class="vip-mermaid-fs__viewport"
        >
          <div
            :style="fullscreenStageStyle"
            class="vip-mermaid-fs__stage"
          >
            <div
              ref="fullscreenContentRef"
              class="vip-mermaid-fs__content"
              v-html="fullscreenContent"
            />
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.vip-mermaid {
  margin: 1rem 0;
}

.vip-mermaid__panel {
  position: relative;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
}

.vip-mermaid__panel--interactive {
  overflow: hidden;
  padding-top: 44px;
}

.vip-mermaid__viewport {
  position: relative;
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 16px; /* 与 VIP_MERMAID_FIT_PADDING 一致 */
}

/* 交互模式：固定高度视口；默认不抢滚轮，点击后进入 armed 状态 */
.vip-mermaid__viewport--interactive {
  padding: 0;
  overflow: hidden;
  touch-action: auto;
  cursor: pointer;
}

.vip-mermaid__viewport--interactive.vip-mermaid__viewport--armed {
  touch-action: none;
  cursor: grab;
}

.vip-mermaid__viewport--interactive.vip-mermaid__viewport--armed:active {
  cursor: grabbing;
}

.vip-mermaid__actions {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  opacity: 0; /* 聚焦时与悬停时同样显示 */
  pointer-events: none;
  transition: opacity 0.2s;
}

.vip-mermaid__panel--interactive .vip-mermaid__actions,
.vip-mermaid__panel:hover .vip-mermaid__actions,
.vip-mermaid__panel:focus-within .vip-mermaid__actions {
  opacity: 1;
  pointer-events: auto;
}

/* 操作按钮：沿用 VitePress CSS 变量，与文档站风格一致 */
.vip-mermaid__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 2rem;
  height: 2rem;
  padding: 0 0.5rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  color: var(--vp-c-text-2);
  background: var(--vp-c-bg);
  cursor: pointer;
  font-size: 0.8125rem;
  line-height: 1;
  transition: color 0.2s, border-color 0.2s, background-color 0.2s;
}

.vip-mermaid__btn:hover,
.vip-mermaid__btn:focus-visible {
  color: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
}

.vip-mermaid__btn--success {
  color: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
}

.vip-mermaid__btn--danger {
  color: var(--vp-c-danger-1);
  border-color: var(--vp-c-danger-1);
}

.vip-mermaid__btn--text {
  padding: 0 0.625rem;
}

.vip-mermaid__icon {
  width: 1rem;
  height: 1rem;
  flex-shrink: 0;
}

.vip-mermaid-fs__toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
  padding: 0.5rem 0.75rem;
  border-bottom: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
}

.vip-mermaid-fs__hint {
  color: var(--vp-c-text-2);
  font-size: 0.8125rem;
  line-height: 1.4;
}

.vip-mermaid-fs__actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
}

.vip-mermaid-fs__viewport {
  position: relative;
  flex: 1;
  min-height: 0;
  overflow: hidden;
  touch-action: none;
  cursor: grab;
  background: var(--vp-c-bg-soft);
}

.vip-mermaid-fs__viewport:active {
  cursor: grabbing;
}

.vip-mermaid__stage {
  width: max-content;
  height: max-content;
  line-height: 0;
}

.vip-mermaid__stage--interactive {
  position: absolute;
  top: 0;
  left: 0;
  transform-origin: 0 0;
}

.vip-mermaid-fs__stage {
  position: absolute;
  top: 0;
  left: 0;
  width: max-content;
  height: max-content;
  transform-origin: 0 0;
}

.vip-mermaid__content,
.vip-mermaid-fs__content {
  display: block;
  width: max-content;
  height: max-content;
  line-height: 0;
}

.vip-mermaid__content :deep(svg),
.vip-mermaid-fs__content :deep(svg) {
  display: block;
  max-width: none !important;
  overflow: visible;
}

.vip-mermaid__error {
  margin: 0;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  color: var(--vp-c-danger-1);
  background: var(--vp-c-danger-soft);
  white-space: pre-wrap;
  font-size: 0.875rem;
}

@media (max-width: 640px) {
  .vip-mermaid-fs__toolbar {
    justify-content: center;
  }

  .vip-mermaid-fs__hint {
    width: 100%;
    font-size: 0.75rem;
    text-align: center;
  }
}

@media (hover: none) {
  .vip-mermaid__panel {
    padding-top: 44px;
  }

  .vip-mermaid__actions {
    opacity: 0.88;
    pointer-events: auto;
  }
}
</style>

<style>
body.vip-mermaid-fs-open {
  overflow: hidden;
}

.vip-mermaid-fs {
  position: fixed;
  inset: 0;
  z-index: 10000;
  display: flex;
  flex-direction: column;
  background: color-mix(in srgb, var(--vp-c-bg) 94%, transparent);
  backdrop-filter: blur(6px);
  padding:
    env(safe-area-inset-top, 0)
    env(safe-area-inset-right, 0)
    env(safe-area-inset-bottom, 0)
    env(safe-area-inset-left, 0);
}

@media (max-width: 640px) {
  .vip-mermaid-fs__toolbar {
    padding:
      calc(0.5rem + env(safe-area-inset-top, 0))
      0.75rem
      0.5rem;
  }
}
</style>
