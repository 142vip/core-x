import type { PluginObject } from '@vuepress/core'
import type { GitPluginPageData } from '@vuepress/plugin-git'
import type { MarkdownIt, Token } from 'markdown-it'

/**
 * 闭源站点内容脱敏插件：生产构建中移除正文中的 GitHub 仓库链接。
 *
 * 更新日志等页面会包含指向源码仓库的提交链接，闭源部署后这些链接不应暴露；
 * 这里在 Markdown 渲染后剥离 `<a>` 外壳，只保留可见文本，避免点击跳转与泄露仓库地址。
 */

/** 匹配 GitHub 链接前缀，用于判定链接 token 是否指向仓库 */
const GITHUB_URL_PREFIX_PATTERN = /^https?:\/\/(?:www\.)?github\.com\//i

/** 匹配行内文本中裸露的 GitHub 链接，用于统一脱敏替换 */
const GITHUB_URL_IN_TEXT_PATTERN = /https?:\/\/(?:www\.)?github\.com\/[^\s<>"'）)\]】]+/gi

/** 只放行账号根路径，不能把仓库、提交或带重定向参数的链接当作主页。 */
const PUBLIC_PROFILE = /^https:\/\/(?:www\.)?github\.com\/(?:142vip|mmdapl)\/?$/i

function isGithubLink(token: Token): boolean {
  if (token.type !== 'link_open') {
    return false
  }
  const href = token.attrGet('href')
  return typeof href === 'string' && GITHUB_URL_PREFIX_PATTERN.test(href) && !PUBLIC_PROFILE.test(href)
}

/** 剥离行内 token 中的 GitHub 链接外壳；纯 URL 文本直接丢弃，其余内容保留为普通文本 */
function stripGithubLinks(children: Token[]): Token[] {
  const next: Token[] = []
  let strippedDepth = 0

  for (const child of children) {
    if (child.type === 'link_open' && (strippedDepth > 0 || isGithubLink(child))) {
      strippedDepth += 1
      continue
    }
    if (child.type === 'link_close' && strippedDepth > 0) {
      strippedDepth -= 1
      continue
    }
    if (child.type === 'text' || child.type === 'code_inline') {
      // 只移除网址本身，保留行内代码的缩进和相邻强调、链接之间的空格。
      child.content = child.content.replace(GITHUB_URL_IN_TEXT_PATTERN, url => PUBLIC_PROFILE.test(url) ? url : '')
      if (child.content === '') {
        continue
      }
    }
    next.push(child)
  }

  return next
}

/** 在 Markdown 解析的 inline 阶段后处理所有段落与标题中的链接 */
function installGithubLinkStrip(md: MarkdownIt): void {
  md.core.ruler.after('inline', 'vip-closed-source-strip-github-links', (state) => {
    for (const token of state.tokens) {
      if (token.type !== 'inline' || token.children == null) {
        continue
      }
      token.children = stripGithubLinks(token.children)
    }
  })
}

/**
 * 创建闭源内容脱敏插件，仅在 `closedSource` 且生产构建时由主题注册。
 */
export function createVipClosedSourcePlugin(): PluginObject {
  return {
    name: '@142vip/vuepress/closed-source',
    extendsMarkdown: (md) => {
      installGithubLinkStrip(md)
    },
    extendsPage(page) {
      // Git 插件优先读取单页设置。清掉已经生成的记录，仍保留创建和更新时间。
      page.frontmatter.changelog = false
      page.frontmatter.contributors = false
      page.frontmatter.editLink = false
      const { git } = page.data as Partial<GitPluginPageData>
      if (git) {
        delete git.changelog
        delete git.contributors
      }
    },
  }
}
