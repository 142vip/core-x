<script setup lang="ts">
import { VIP_CONTACT_QR_ITEMS } from '@142vip/vue/constants'

defineProps<{
  src: string
  alt: string
  title?: string
}>()
</script>

<template>
  <span class="vip-contact-qr">
    <img
      :src="src"
      :alt="alt"
      :title="title || alt"
      class="vip-contact-qr__image"
      width="450"
      height="450"
      loading="lazy"
      no-view
      draggable="false"
    >
    <span
      v-if="VIP_CONTACT_QR_ITEMS.some(item => item.src === src)"
      class="vip-contact-qr__logo"
      :class="{ 'vip-contact-qr__logo--portrait': src === VIP_CONTACT_QR_ITEMS[0]?.src }"
      :style="{ backgroundImage: `url('${src}')` }"
      aria-hidden="true"
    />
  </span>
</template>

<style scoped>
.vip-contact-qr {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 1;
}

.vip-contact-qr .vip-contact-qr__image {
  display: block;
  width: 100%;
  height: 100%;
  padding: 0;
  margin: 0;
  object-fit: contain;
  border: 0;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
  mix-blend-mode: var(--vip-qr-blend, multiply);
  filter: var(--vip-qr-filter, none);
}

html.dark .vip-contact-qr,
html[data-theme="dark"] .vip-contact-qr {
  --vip-qr-blend: screen;
  --vip-qr-filter: invert(1);
}

.vip-contact-qr__logo {
  position: absolute;
  inset: 39%;
  border-radius: 14%;
  background: center / 550% no-repeat;
  pointer-events: none;
}

/* 公众号原图为 448px，头像白边的中心在 (225, 223)。沿白边外缘覆盖，保留周围码点。 */
.vip-contact-qr__logo--portrait {
  inset: 37.8% 37.8% 38.2% 38.2%;
  border-radius: 16%;
}
</style>
