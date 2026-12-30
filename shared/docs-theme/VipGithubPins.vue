<script lang="ts" setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'

export interface VipGithubPinItem {
  /** 仓库名（用于 pin API） */
  repo: string
  /** 组织 / 用户名，默认 142vip */
  username?: string
  /** 点击跳转，默认 GitHub 仓库页 */
  href?: string
  /** 图片说明，加载失败时改用完整仓库名 */
  alt?: string
}

const props = withDefaults(
  defineProps<{
    /** GitHub 仓库 pin 列表；不传则使用 142vip 三仓默认 */
    items?: VipGithubPinItem[]
    /** 区块标题；空字符串不展示（嵌在「开源趋势」等标题下时常用） */
    title?: string
    /**
     * 布局模式
     * - `auto`：随容器宽度自适应网格，窄屏单列垂直堆叠（默认）
     * - `grid`：始终按断点多列网格
     * - `scroll`：宽屏横向滑动；窄屏回退为单列垂直
     */
    layout?: 'auto' | 'grid' | 'scroll'
    /**
     * pin 图主题
     * - `auto`：跟随站点亮 / 暗（默认）
     * - `light` / `dark`：固定浅色 / 深色 pin
     */
    theme?: 'auto' | 'light' | 'dark'
  }>(),
  {
    items: () => [
      { repo: 'core-x', alt: 'core-x' },
      { repo: '408CSFamily', alt: '408CSFamily' },
      { repo: 'JavaScriptCollection', alt: 'JavaScriptCollection' },
    ],
    title: '',
    layout: 'auto',
    theme: 'auto',
  },
)

// 两套主题分别更新 html.dark 和 data-theme，首屏水合后才读取浏览器状态。
const dark = ref(false)
let observer: MutationObserver | undefined
onMounted(() => {
  const root = document.documentElement
  function syncTheme() {
    dark.value = root.matches('.dark, [data-theme="dark"]')
  }
  syncTheme()
  observer = new MutationObserver(syncTheme)
  observer.observe(root, { attributes: true, attributeFilter: ['class', 'data-theme'] })
})
onBeforeUnmount(() => observer?.disconnect())

const pinTheme = computed(() => {
  const useDark = props.theme === 'auto' ? dark.value : props.theme === 'dark'
  return useDark ? 'dark' : 'default'
})

const layoutClass = computed(() => `vip-github-pins--layout-${props.layout}`)

// 浅色和深色的图片 URL 不同，某一张失败不应影响其余仓库或另一种主题。
const failed = reactive(new Set<string>())
const cards = computed(() => props.items.map(item => ({
  href: resolveHref(item),
  name: `${item.username ?? '142vip'}/${item.repo}`,
  alt: item.alt ?? item.repo,
  src: resolveSrc(item),
})))

function resolveHref(item: VipGithubPinItem): string {
  if (item.href != null && item.href.length > 0) {
    return item.href
  }
  const user = item.username ?? '142vip'
  return `https://github.com/${user}/${item.repo}`
}

function resolveSrc(item: VipGithubPinItem): string {
  const user = item.username ?? '142vip'
  const query = new URLSearchParams({
    username: user,
    repo: item.repo,
    theme: pinTheme.value,
    bg_color: '00000000',
    hide_border: 'true',
    show_owner: 'false',
  })
  return `https://github-stats-extended.vercel.app/api/pin/?${query.toString()}`
}
</script>

<template>
  <section
    :aria-label="title || '开源仓库'"
    class="vip-github-pins"
    :class="[layoutClass, { 'is-dark': pinTheme === 'dark' }]"
  >
    <h3 v-if="title" class="vip-github-pins__title">
      {{ title }}
    </h3>
    <div class="vip-github-pins__grid">
      <a
        v-for="card in cards"
        :key="card.name"
        class="vip-github-pins__card"
        :href="card.href"
        :title="card.alt"
        rel="noopener noreferrer"
        target="_blank"
      >
        <span v-if="failed.has(card.src)" class="vip-github-pins__fallback">
          {{ card.name }}
        </span>
        <img
          v-else
          :key="card.src"
          class="vip-github-pins__img"
          :src="card.src"
          :alt="card.alt"
          loading="lazy"
          decoding="async"
          no-view
          @error="failed.add(card.src)"
        >
      </a>
    </div>
  </section>
</template>

<style scoped>
.vip-github-pins {
  --vip-pin-bg: #fff;
  --vip-github-pins-col-min: 280px;
  --vip-github-pins-gap: clamp(12px, 2vw, 16px);
  --vip-github-pins-card-radius: 8px;
  --vip-github-pins-scroll-card-width: min(320px, 86vw);

  container-type: inline-size;
  container-name: vip-github-pins;
  width: 100%;
  max-width: 1152px;
  margin: 20px auto 0;
}

.vip-github-pins.is-dark {
  --vip-pin-bg: #151515;
}

.vip-github-pins__fallback {
  padding: 0.875rem 1rem;
  color: var(--vip-link, var(--vp-c-accent));
  line-height: 1.5;
  font-size: 14px;
  overflow-wrap: anywhere;
}

.vip-github-pins__title {
  margin: 0 0 16px;
  font-size: clamp(1rem, 0.95rem + 0.25vw, 1.1rem);
  font-weight: 600;
  line-height: 1.4;
  color: var(--vip-nav-text, inherit);
}

.vip-github-pins__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--vip-github-pins-col-min)), 1fr));
  gap: var(--vip-github-pins-gap);
  align-items: stretch;
}

.vip-github-pins__card {
  width: 100%;
  min-width: 0;
  display: grid;
  align-items: center;
  border-radius: var(--vip-github-pins-card-radius);
  overflow: hidden;
  /* 同一行简介长短不一时用底色补足高度，不裁切、不拉伸 SVG。 */
  background: var(--vip-pin-bg);
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--vp-c-divider) 70%, transparent);
  transition: box-shadow var(--vip-ease, 180ms ease);
}

/* 图片不可用时回到站点的文字和底色，不保留远端卡片的配色。 */
.vip-github-pins__card:has(.vip-github-pins__fallback) {
  background: var(--vp-c-bg);
}

.vip-github-pins__card:hover {
  box-shadow: 0 0 0 1px var(--vip-link, var(--vp-c-accent));
}

.vip-github-pins__card:focus-visible {
  outline: 2px solid var(--vip-link, var(--vp-c-accent));
  outline-offset: 2px;
}

.vip-github-pins__img {
  display: block;
  width: 100%;
  height: auto;
  /* 仅在加载前占位；浏览器取得 SVG 尺寸后按原始比例排版。 */
  aspect-ratio: auto 3 / 1;
  background: transparent;
}

/* 固定网格以正文宽度为准，不能用包含两侧导航的视口宽度。 */
@container vip-github-pins (min-width: 560px) {
  .vip-github-pins--layout-grid .vip-github-pins__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@container vip-github-pins (min-width: 900px) {
  .vip-github-pins--layout-grid .vip-github-pins__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

/* `layout: scroll` — 宽容器横向滑动；窄容器单列垂直 */
@container vip-github-pins (min-width: 540px) {
  .vip-github-pins--layout-scroll .vip-github-pins__grid {
    display: flex;
    gap: var(--vip-github-pins-gap);
    overflow-x: auto;
    padding: 4px 4px 8px;
    scroll-snap-type: x mandatory;
    scroll-padding-inline: 4px;
  }

  .vip-github-pins--layout-scroll .vip-github-pins__card {
    flex: 0 0 var(--vip-github-pins-scroll-card-width);
    scroll-snap-align: start;
  }
}
</style>
