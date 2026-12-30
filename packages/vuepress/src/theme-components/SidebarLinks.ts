import type { Component, InjectionKey, PropType, Ref } from 'vue'
import type { VipSidebarGroupItem, VipSidebarItem } from './sidebar-utils'
import { computed, defineComponent, h, inject, onBeforeUnmount, onMounted, provide, ref, useId, watch } from 'vue'
import { AutoLink, useRoute } from 'vuepress/client'
import {
  getSidebarChildren,
  isActiveSidebarItem,
  isSidebarGroupItem,
  isSidebarLinkActive,
  renderSidebarIcon,
  renderSidebarLeaf,
} from './sidebar-utils'

/**
 * 侧边栏链接列表与分组组件，覆盖 theme-hope 的
 * `@theme-hope/components/sidebar/SidebarLinks` 与 `SidebarGroup`。
 *
 * 与上游的差异：
 * - 手机抽屉中的分组内容始终挂载，通过 `grid-template-rows: 0fr ↔ 1fr` 平滑展开 / 收起
 * - 桌面直接显示所有子项；手机支持独立开合，当前页分组自动展开
 * - 叶子链接由包内实现统一渲染，图标与激活态判定与上游保持一致
 * - 样式见 `src/styles/sidebar.ts`（覆盖组件后上游 scss 不再加载，样式必须自包含）
 *
 * 升级 theme-hope 时需核对：`SidebarItemOptions` 字段（`children` / `prefix` /
 * `collapsible` / `expanded`）、侧栏激活态判定规则（`isActiveSidebarItem`）与全局 `VPIcon`。
 */

// 整棵侧栏只监听一次断点。预渲染与首次挂载都使用展开的桌面布局。
const mobileKey: InjectionKey<Ref<boolean>> = Symbol('sidebar-mobile')

// 两个组件相互递归引用，显式标注为 `Component` 断开类型推断循环
const SidebarLinks: Component = defineComponent({
  name: 'VipSidebarLinks',
  props: {
    /** 侧边栏链接配置 */
    config: {
      type: Array as PropType<VipSidebarItem[]>,
      required: true,
    },
  },
  setup(props) {
    const route = useRoute()
    if (!inject(mobileKey, null)) {
      const mobile = ref(false)
      provide(mobileKey, mobile)
      let query: MediaQueryList
      const sync = (): void => {
        mobile.value = query.matches
      }
      onMounted(() => {
        query = window.matchMedia('(max-width: 719px)')
        sync()
        query.addEventListener('change', sync)
      })
      onBeforeUnmount(() => query.removeEventListener('change', sync))
    }

    return () => h('ul', { class: 'vp-sidebar-links' }, props.config.map((item, index) => {
      const key = `${index}-${item.prefix ?? item.link ?? ''}-${item.text ?? ''}`
      if (isSidebarGroupItem(item)) {
        return h('li', { key }, [
          // eslint-disable-next-line ts/no-use-before-define -- 与 SidebarGroup 相互递归引用，渲染时已完成初始化
          h(SidebarGroup, {
            config: item,
          }),
        ])
      }
      return h('li', { key }, [
        renderSidebarLeaf(item, route.path, route.hash),
      ])
    }))
  },
})

export const SidebarGroup: Component = defineComponent({
  name: 'VipSidebarGroup',
  props: {
    /** 侧边栏分组配置 */
    config: {
      type: Object as PropType<VipSidebarGroupItem>,
      required: true,
    },
  },
  setup(props) {
    const route = useRoute()
    const mobile = inject(mobileKey, null)
    const contentId = `vp-sidebar-group-${useId()}`

    const active = computed(() => isActiveSidebarItem(route.path, route.hash, props.config))
    const exact = computed(() => props.config.link != null && props.config.link !== ''
      ? isSidebarLinkActive(route.path, route.hash, props.config.link, { exact: true })
      : false)

    // 路由切换时会重新生成配置对象，状态跟随分组而非对象引用。
    const open = ref(props.config.expanded !== false || active.value)
    watch(() => [route.path, route.hash, active.value], () => {
      if (active.value) {
        open.value = true
      }
    })

    const toggle = (): void => {
      open.value = !open.value
    }

    return () => {
      const { link, text } = props.config
      const collapsible = mobile?.value && props.config.collapsible !== false
      const hasLink = link != null && link !== ''
      const children = getSidebarChildren(props.config)

      const title = hasLink
        ? h(AutoLink, {
            class: 'vp-sidebar-title no-external-link-icon',
            config: { text: text ?? '', link, exact: true },
          })
        : h('span', { class: 'vp-sidebar-title' }, text)

      const iconNode = renderSidebarIcon(props.config.icon)
      const arrowNode = h('span', { class: ['vp-arrow', open.value ? 'down' : 'end'] })
      const headerClass = [
        'vp-sidebar-header',
        {
          clickable: Boolean(collapsible) && !hasLink,
          exact: exact.value,
          active: active.value,
        },
      ]

      const header = collapsible && hasLink
        ? h('div', { class: headerClass }, [
            iconNode,
            title,
            h('button', {
              'type': 'button',
              'class': 'vp-sidebar-toggle',
              'aria-label': text,
              'aria-expanded': open.value,
              'aria-controls': contentId,
              'onClick': toggle,
            }, [arrowNode]),
          ])
        : collapsible
          ? h('button', {
              'type': 'button',
              'class': headerClass,
              'aria-expanded': open.value,
              'aria-controls': contentId,
              'onClick': toggle,
            }, [iconNode, title, arrowNode])
          : h('p', { class: headerClass }, [iconNode, title])

      const content = collapsible
        ? h('div', {
            'id': contentId,
            'class': ['vp-sidebar-group-content', { open: open.value }],
            'aria-hidden': open.value ? undefined : 'true',
            'inert': !open.value,
          }, [
            h('div', { class: 'vp-sidebar-group-content-inner' }, [
              h(SidebarLinks, { key: props.config.prefix ?? text, config: children }),
            ]),
          ])
        : h(SidebarLinks, { key: props.config.prefix ?? text, config: children })

      return h('section', { class: 'vp-sidebar-group' }, [header, content])
    }
  },
})

export default SidebarLinks
