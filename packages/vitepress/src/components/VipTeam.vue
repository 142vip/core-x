<script lang="ts" setup>
import { VPTeamMembers } from 'vitepress/theme'
import { onMounted, useTemplateRef } from 'vue'
import { vipTeamMembers } from '../core/vip'

const team = useTemplateRef<HTMLElement>('team')

function hideBrokenAvatar(event: Event) {
  if (event.target instanceof HTMLImageElement)
    event.target.hidden = true
}

// SSR 的头像可能在 Vue 接管页面之前就已加载失败。
onMounted(() => {
  for (const image of team.value?.querySelectorAll('img') ?? []) {
    if (image.complete && !image.naturalWidth)
      image.hidden = true
  }
})
</script>

<template>
  <!-- VPTeamMembers 为 VitePress 默认主题组件，size 随 VP 主题样式 -->
  <section
    id="team"
    ref="team"
    class="vip-team vip-doc-section"
    @error.capture="hideBrokenAvatar"
  >
    <h2>团队介绍</h2>
    <VPTeamMembers
      :members="vipTeamMembers"
      size="small"
      class="vip-team__members"
    />
  </section>
</template>

<style lang="scss" scoped>
.vip-team__members {
  margin-top: 8px;
}

/* 姓名和主页链接由成员卡保留，图片不可用时不留空头像位。 */
.vip-team__members :deep(.avatar:has(img[hidden])) {
  display: none;
}

/* 窄屏：成员卡片换行间距与 VP 首页一致 */
@media (max-width: 640px) {
  .vip-team {
    margin-inline: 0;
  }

  .vip-team__members :deep(.VPTeamMembers) {
    gap: 12px;
  }
}
</style>
