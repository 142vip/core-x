<script setup lang="ts">
import type { DefaultTheme } from 'vitepress'
import { useData } from 'vitepress'
import { isActive } from 'vitepress/dist/client/shared.js'
import VPMenuLink from 'vitepress/dist/client/theme-default/components/VPMenuLink.vue'
import VPNavScreenMenuGroupLink from 'vitepress/dist/client/theme-default/components/VPNavScreenMenuGroupLink.vue'
import { computed, useTemplateRef, watch } from 'vue'
import { useNavMenu } from './nav-menu'
import VipMobileGroup from './VipMobileGroup.vue'

const props = defineProps<{ item: DefaultTheme.NavItemWithChildren, screenMenu?: boolean }>()
const { page } = useData()
const trigger = useTemplateRef<HTMLButtonElement>('trigger')
const panel = useTemplateRef<HTMLElement>('panel')
const { open, panelId, firstLink, select, isExpanded, toggleBranch } = useNavMenu(trigger, panel)

function matches(item: DefaultTheme.NavItem): boolean {
  if ('component' in item)
    return false
  if (item.activeMatch)
    return isActive(page.value.relativePath, item.activeMatch, true)
  return 'link' in item ? isActive(page.value.relativePath, item.link) : item.items.some(matches)
}
const active = computed(() => matches(props.item))
watch(page, () => {
  open.value = false
})
</script>

<template>
  <VipMobileGroup v-if="screenMenu" :title="item.text">
    <template v-for="(entry, index) in item.items" :key="index">
      <VPNavScreenMenuGroupLink v-if="'link' in entry" :item="entry" :aria-current="matches(entry) ? 'page' : undefined" />
      <component :is="entry.component" v-else-if="'component' in entry" v-bind="entry.props" screen-menu />
      <VipMobileGroup v-else :title="entry.text">
        <VPNavScreenMenuGroupLink
          v-for="link in entry.items"
          :key="link.link"
          :item="link"
          :aria-current="matches(link) ? 'page' : undefined"
        />
      </VipMobileGroup>
    </template>
  </VipMobileGroup>
  <div v-else class="VPNavBarMenuGroup vip-nav-dropdown" :class="{ active }">
    <button
      ref="trigger"
      type="button"
      class="button"
      :aria-controls="panelId"
      :aria-expanded="open"
      @click="open = !open"
      @keydown="firstLink"
    >
      <!-- 与移动菜单、普通导航链接一致，标题来自站点配置，可包含内联图标。 -->
      <span v-html="item.text" />
      <span class="vpi-chevron-right text-icon" />
    </button>
    <div :id="panelId" ref="panel" class="vip-menu-panel" :hidden="!open" @click="select">
      <template v-for="(entry, index) in item.items" :key="index">
        <VPMenuLink v-if="'link' in entry" :item="entry" />
        <component :is="entry.component" v-else-if="'component' in entry" v-bind="entry.props" />
        <div v-else-if="entry.text" class="vip-nav-branch VPMenuGroup">
          <button
            class="vip-branch-toggle"
            type="button"
            :aria-expanded="isExpanded(String(index))"
            :aria-controls="`sub-${panelId}-${index}`"
            @click="toggleBranch(String(index))"
          >
            {{ entry.text }}
          </button>
          <div :id="`sub-${panelId}-${index}`" class="vip-submenu" :hidden="!isExpanded(String(index))">
            <VPMenuLink v-for="link in entry.items" :key="link.link" :item="link" />
          </div>
        </div>
        <template v-else>
          <VPMenuLink v-for="link in entry.items" :key="link.link" :item="link" />
        </template>
      </template>
    </div>
  </div>
</template>
