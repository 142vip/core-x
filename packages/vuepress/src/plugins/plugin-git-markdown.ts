import type { PluginObject } from '@vuepress/core'
import type { GitPluginPageData } from '@vuepress/plugin-git'
import { VIP_CHANGELOG_LIMIT } from '../constants'

/**
 * 在 Git 插件按文件筛选、清洗行内 Markdown 后截断，避免向浏览器发送更早的提交。
 * 不再读取整个仓库的历史，也不覆盖站点自定义的提交摘要。
 */
export function createVipGitMarkdownPlugin(): PluginObject {
  return {
    name: '@142vip/vuepress/git-markdown',
    extendsPage(page) {
      const { git } = page.data as Partial<GitPluginPageData>
      if (git?.changelog && git.changelog.length > VIP_CHANGELOG_LIMIT) {
        page.data.git = { ...git, changelog: git.changelog.slice(0, VIP_CHANGELOG_LIMIT) }
      }
    },
  }
}
