import type { VNode } from 'vue'
import { computed, defineComponent, h, ref, watch } from 'vue'
import { useData } from 'vuepress/client'

/**
 * 贡献者列表组件，覆盖 `@vuepress/plugin-git` 注册的全局 `GitContributors`。
 *
 * 上游以带外链的胶囊展示贡献者；这里改为上下排列的无序列表，不提供点击跳转，
 * 头像与名称仅作视觉识别。超过 5 位时默认折叠，由用户主动向下展开查看全部。
 * 支持在页面 frontmatter 中以 `contributors: [{ name, email?, avatar? }]` 显式指定列表，
 * 便于没有提交历史的页面或演示页验证；`contributors: false` 仍保持隐藏。
 * 样式见 `src/styles/content.ts`。
 *
 * 升级 `@vuepress/plugin-git` 时需核对：全局组件名 `GitContributors` 与
 * `page.data.git.contributors` 数据结构（`name` / `email` / `avatar`）。
 */

interface GitContributor {
  name: string
  email?: string
  avatar?: string
}

/** 默认最多展示的贡献者数量，超出后折叠 */
const MAX_VISIBLE_CONTRIBUTORS = 5

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** 归一化单个贡献者条目，丢弃缺少名称的无效项 */
function normalizeContributor(value: unknown): GitContributor | null {
  if (!isRecord(value) || typeof value.name !== 'string') {
    return null
  }
  const name = value.name.trim()
  if (name === '') {
    return null
  }
  const contributor: GitContributor = { name }
  if (typeof value.email === 'string' && value.email !== '') {
    contributor.email = value.email
  }
  if (typeof value.avatar === 'string' && value.avatar !== '') {
    contributor.avatar = value.avatar
  }
  return contributor
}

/** 过滤并归一化贡献者数组 */
function normalizeContributors(value: unknown): GitContributor[] {
  if (!Array.isArray(value)) {
    return []
  }
  const result: GitContributor[] = []
  for (const item of value) {
    const contributor = normalizeContributor(item)
    if (contributor != null) {
      result.push(contributor)
    }
  }
  return result
}

export const GitContributors = defineComponent({
  name: 'VipGitContributors',
  props: {
    /** 区块标题，默认按页面语言取「贡献者」/「Contributors」 */
    title: {
      type: String,
      default: undefined,
    },
    /** 区块标题的标题级别，默认与页面尾部区块保持一致 */
    headerLevel: {
      type: Number,
      default: 2,
    },
  },
  setup(props) {
    const { frontmatter, lang, page } = useData()
    const expanded = ref(false)

    // 路由切换后重置折叠状态，避免新页面继承上一页的展开状态
    watch(() => page.value.path, () => {
      expanded.value = false
    })

    const isZh = computed(() => lang.value.startsWith('zh'))

    const contributors = computed<GitContributor[]>(() => {
      const raw: unknown = frontmatter.value.contributors
      if (raw === false) {
        return []
      }
      if (Array.isArray(raw)) {
        return normalizeContributors(raw)
      }
      const git: unknown = page.value.git
      if (!isRecord(git)) {
        return []
      }
      return normalizeContributors(git.contributors)
    })

    const titleText = computed(() => {
      if (props.title != null && props.title !== '') {
        return props.title
      }
      return isZh.value ? '贡献者' : 'Contributors'
    })

    return () => {
      const list = contributors.value
      if (list.length === 0) {
        return null
      }

      const anchor = 'doc-contributors'
      const listId = 'doc-contributors-list'
      const headingLevel = Math.min(Math.max(Math.trunc(props.headerLevel), 1), 6)
      const header: VNode = h(`h${headingLevel}`, {
        id: anchor,
        tabindex: '-1',
      }, [
        h('a', { href: `#${anchor}`, class: 'header-anchor' }, [
          h('span', titleText.value),
        ]),
      ])

      const hasMore = list.length > MAX_VISIBLE_CONTRIBUTORS
      const visibleList = expanded.value || !hasMore
        ? list
        : list.slice(0, MAX_VISIBLE_CONTRIBUTORS)

      const items = visibleList.map((contributor, index) => {
        const avatar = contributor.avatar
        return h('li', {
          key: `${contributor.email ?? contributor.name}-${index}`,
          class: 'vp-contributor',
        }, [
          avatar != null && avatar !== ''
            ? h('img', {
                class: 'vp-contributor-avatar',
                src: avatar,
                alt: '',
                loading: 'lazy',
                decoding: 'async',
              })
            : null,
          h('span', { class: 'vp-contributor-name' }, contributor.name),
        ])
      })

      const listNode: VNode = h('ul', {
        id: listId,
        class: ['vp-contributors', { 'is-expanded': expanded.value }],
      }, items)

      if (!hasMore) {
        return [header, listNode]
      }

      const toggle: VNode = h('button', {
        'type': 'button',
        'class': ['vp-contributors-toggle', { 'is-expanded': expanded.value }],
        'aria-expanded': expanded.value,
        'aria-controls': listId,
        'onClick': () => {
          expanded.value = !expanded.value
        },
      }, [
        h('span', { class: 'vp-contributors-toggle-text' }, expanded.value
          ? (isZh.value ? '收起' : 'Show less')
          : (isZh.value ? `展开全部（${list.length} 位）` : `Show all (${list.length})`)),
        h('span', { 'class': 'vp-contributors-toggle-icon', 'aria-hidden': 'true' }),
      ])

      return [header, listNode, toggle]
    }
  },
})
