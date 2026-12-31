<script lang="ts" setup>
import ElImage from 'element-plus/es/components/image/index.mjs'
import ElLink from 'element-plus/es/components/link/index.mjs'
import ElSpace from 'element-plus/es/components/space/index.mjs'
import { computed, ref } from 'vue'
import { useVipDocTheme } from './composables/useVipDocTheme'
import { VIP_OPEN_SOURCE_SPONSORS } from './constants/open-source.constant'
import { getStarHistorySvgUrl } from './utils/star-history'
import VipGithubPins from './VipGithubPins.vue'
import 'element-plus/theme-chalk/base.css'
import 'element-plus/theme-chalk/el-image.css'
import 'element-plus/theme-chalk/el-link.css'
import 'element-plus/theme-chalk/el-space.css'

const props = withDefaults(defineProps<{
  repoNames?: string[]
  showPins?: boolean
}>(), { showPins: true })

const failedHistory = ref('')

const { isDarkMode } = useVipDocTheme()

/** Star History SVG 随 VitePress 亮/暗主题切换 URL 参数 */
const starHistorySrc = computed(() =>
  getStarHistorySvgUrl(props.repoNames, isDarkMode.value),
)
</script>

<template>
  <section
    id="sponsors"
    class="vip-open-source vip-doc-section vip-element-plus-vp-theme"
  >
    <h2>赞赏列表</h2>
    <p class="vip-doc-section__desc">
      感谢以下读者对项目的支持，排名不分先后。
    </p>
    <ElSpace
      wrap
      :size="12"
      alignment="center"
      class="vip-open-source__sponsor-row"
    >
      <ElLink
        v-for="item in VIP_OPEN_SOURCE_SPONSORS"
        :key="item.href"
        :href="item.href"
        :title="item.title"
        underline="never"
        class="vip-open-source__sponsor-link"
        rel="noopener noreferrer"
        target="_blank"
      >
        <ElImage
          :alt="item.alt"
          :src="item.src"
          :preview="false"
          fit="cover"
          class="vip-open-source__avatar"
          loading="lazy"
        >
          <template #error>
            <span class="vip-open-source__initial" :aria-label="item.alt">{{ item.title[0] }}</span>
          </template>
        </ElImage>
      </ElLink>
    </ElSpace>
  </section>

  <section
    id="contributions"
    class="vip-open-source vip-doc-section vip-element-plus-vp-theme"
  >
    <h2>贡献</h2>
    <p class="vip-doc-section__desc">
      感谢所有参与仓库建设的开发者
    </p>
    <ElLink
      class="vip-open-source__contrib-link"
      href="https://github.com/142vip/core-x/graphs/contributors"
      underline="never"
      rel="noopener noreferrer"
      target="_blank"
    >
      <ElImage
        src="https://contrib.rocks/image?repo=142vip/core-x"
        alt="感谢向仓库提交 PR 的所有开发者"
        title="@142vip/core-x"
        :preview="false"
        class="vip-open-source__contrib-img"
        fit="contain"
        loading="lazy"
      >
        <template #error>
          <span class="vip-open-source__contrib-text">查看 GitHub 贡献者</span>
        </template>
      </ElImage>
    </ElLink>
  </section>

  <section
    id="trending"
    class="vip-open-source vip-doc-section vip-element-plus-vp-theme"
  >
    <h2>开源趋势</h2>
    <a v-if="failedHistory === starHistorySrc" :href="starHistorySrc" target="_blank" rel="noopener noreferrer">
      在 Star History 查看趋势图
    </a>
    <img
      v-else
      :key="starHistorySrc"
      :src="starHistorySrc"
      alt="GitHub 仓库星标数随时间的变化"
      class="vip-open-source__star-img"
      loading="lazy"
      @error="failedHistory = starHistorySrc"
    >
    <VipGithubPins v-if="showPins" class="vip-open-source__pins" />
  </section>
</template>

<style lang="scss" scoped>
.vip-open-source__pins {
  margin-top: 24px;
}

.vip-open-source__sponsor-row {
  justify-content: flex-start;
  margin-bottom: 8px;
}

.vip-open-source__sponsor-link {
  display: inline-flex;
  line-height: 0;
  border-radius: 8px;
  overflow: hidden;
  transition: box-shadow var(--vip-ease);

  &:hover {
    box-shadow: 0 0 0 2px var(--vp-c-brand-1);
  }
}

.vip-open-source__avatar {
  width: 50px;
  height: 50px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
}

.vip-open-source__contrib-link {
  display: inline-block;
  max-width: 100%;
  line-height: 1.6;
}

.vip-open-source__contrib-img {
  width: 100%;
  max-width: 100%;
  border-radius: 8px;
}

.vip-open-source__initial {
  display: grid;
  place-items: center;
  height: 100%;
  background: var(--vp-c-brand-soft);
  font-weight: 600;
}

.vip-open-source__contrib-text {
  display: block;
  line-height: 1.6;
}

/* 按 SVG 原始比例展示，避免 ElImage / width:100% 放大 */
.vip-open-source__star-img {
  display: block;
  width: auto;
  max-width: min(100%, 680px);
  height: auto;
  margin: 0 auto;
  border-radius: 8px;
}

@media (max-width: 640px) {
  .vip-open-source__sponsor-row {
    justify-content: center;
  }

  .vip-open-source__avatar {
    width: 44px;
    height: 44px;
  }
}
</style>
