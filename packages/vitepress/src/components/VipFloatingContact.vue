<script setup lang="ts">
import { ChatDotRound } from '@element-plus/icons-vue'
import VipContactAuthor from './VipContactAuthor.vue'
</script>

<template>
  <button type="button" class="vip-contact-trigger" popovertarget="vip-contact" aria-label="联系作者" title="联系作者">
    <ChatDotRound width="19" height="19" aria-hidden="true" />
  </button>
  <div id="vip-contact" popover="auto" role="group" aria-label="联系作者" class="vip-contact-panel">
    <VipContactAuthor compact />
  </div>
</template>

<style scoped>
.vip-contact-panel {
  position: fixed;
  inset: auto calc(max(24px, env(safe-area-inset-right)) + 56px) calc(48px + env(safe-area-inset-bottom)) auto;
  width: min(284px, 100vw - 32px);
  max-height: calc(100dvh - 112px - env(safe-area-inset-bottom));
  padding: 8px;
  margin: 0;
  overflow: auto;
  overscroll-behavior: contain;
  pointer-events: auto;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  background: var(--vp-c-bg-elv);
  color: var(--vp-c-text-1);
  box-shadow: 0 8px 28px color-mix(in srgb, var(--vp-c-text-1) 14%, transparent);
}

.vip-contact-panel :deep(.vip-contact-author) {
  margin: 0;
}

@media (prefers-reduced-motion: no-preference) {
  .vip-contact-panel:popover-open {
    transition: opacity var(--vip-ease), transform var(--vip-ease);

    @starting-style {
      opacity: 0;
      transform: translateY(4px);
    }
  }
}

@media (max-width: 959px) {
  .vip-contact-panel {
    right: max(16px, env(safe-area-inset-right));
    bottom: calc(var(--vip-toolbar-height) + 8px);
  }
}
</style>
