<script setup lang="ts">
import github from '@142vip/cdn/media/svg/github.svg'
import logo from '@142vip/cdn/media/svg/vip-logo.svg'
import { OPEN_SOURCE_ADDRESS } from '@142vip/open-source'
</script>

<template>
  <nav class="vip-footer-links" aria-label="相关链接">
    <a :href="OPEN_SOURCE_ADDRESS.HOME_PAGE_DOMAIN_VIP" target="_blank" rel="noopener noreferrer">
      <img :src="logo" alt="">142VIP
    </a>
    <a :href="OPEN_SOURCE_ADDRESS.HOME_PAGE_GITHUB_VIP" target="_blank" rel="noopener noreferrer">
      <img :src="github" alt="" class="github">GITHUB
    </a>
    <a :href="OPEN_SOURCE_ADDRESS.HOME_PAGE_NPM_MMDAPL" target="_blank" rel="noopener noreferrer">
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <rect width="16" height="16" rx="1" fill="#e23434" />
        <path fill="#fff" d="M3 3h10v10h-3V6H6v7H3z" />
      </svg>NPM
    </a>
  </nav>
</template>

<style scoped>
.vip-footer-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0 clamp(16px, 4vw, 24px);
  padding: 0 16px 32px;
}

a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 40px;
  color: var(--vip-muted);
  font-size: 12px;
  font-weight: 500;
  transition: color var(--vip-ease);
}

a:is(:hover, :focus-visible) {
  color: var(--vip-link);
}

img, svg {
  width: 16px;
  height: 16px;
}

.github {
  filter: brightness(0.24);
}

html.dark .github {
  filter: brightness(0) invert(1);
}

/* 窄屏下保留回顶按钮和安全区的位置。 */
@media (max-width: 768px) {
  .vip-footer-links {
    padding-bottom: calc(var(--footer-clearance) + env(safe-area-inset-bottom, 0px));
  }
}
</style>
