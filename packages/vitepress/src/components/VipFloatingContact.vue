<script setup lang="ts">
import VipContactAuthor from './VipContactAuthor.vue'
</script>

<template>
  <button type="button" class="vip-contact-trigger" popovertarget="vip-contact" aria-label="联系作者" title="联系作者">
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092a10 10 0 1 0-4.777-4.719M8 12h.01M12 12h.01M16 12h.01" />
    </svg>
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
