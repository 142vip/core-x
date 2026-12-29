import type { Page, PluginObject } from '@vuepress/core'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import MarkdownIt from 'markdown-it'

/**
 * 更新日志 Markdown 渲染插件。
 *
 * `@vuepress/plugin-git` 默认把 commit subject 经行内 Markdown 渲染后写入
 * `page.data.git.changelog[].message`，但预设文案会保留完整的提交消息。
 * 这里在 plugin-git 之后执行 `extendsPage`，只取提交信息首行（subject）并用行内
 * Markdown 渲染，更新日志保持单行展示，不把正文中的列表、段落等块级结构带入页面。
 */

const execFileAsync = promisify(execFile)

/** 单次 git log 输出上限：大型仓库提交较多时避免默认 1MB 缓冲截断 */
const GIT_LOG_MAX_BUFFER = 64 * 1024 * 1024

/** git log 记录与字段分隔符（由 git 的 `%x1f` / `%x1e` 占位符输出，正常提交信息不会包含） */
const RECORD_SEPARATOR = '\x1E'
const FIELD_SEPARATOR = '\x1F'

/** 模块级缓存：同一仓库在多次构建 / 热更新时只读取一次提交主题 */
const commitSubjectsCache = new Map<string, Promise<Map<string, string>>>()

interface GitPageData {
  changelog: unknown[]
  [key: string]: unknown
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isGitPageData(value: unknown): value is GitPageData {
  return isRecord(value) && Array.isArray(value.changelog)
}

/** 与渲染同步的 Markdown 实例：禁用原始 HTML 避免提交信息注入，开启链接识别 */
const markdown = new MarkdownIt({
  html: false,
  linkify: true,
})

/** 解析 `git log --format=%H%x1f%s%x1e` 输出为 hash → 提交 subject */
function parseGitLog(output: string): Map<string, string> {
  const result = new Map<string, string>()
  for (const record of output.split(RECORD_SEPARATOR)) {
    const trimmed = record.trim()
    if (trimmed === '') {
      continue
    }
    const fieldIndex = trimmed.indexOf(FIELD_SEPARATOR)
    if (fieldIndex < 0) {
      continue
    }
    const hash = trimmed.slice(0, fieldIndex).trim()
    const subject = trimmed.slice(fieldIndex + 1).split(/\r?\n/, 1)[0]?.trim() ?? ''
    if (hash !== '' && subject !== '') {
      result.set(hash, subject)
    }
  }
  return result
}

/** 读取仓库提交主题；失败时降级为空表，保留 plugin-git 的默认渲染 */
async function collectCommitSubjects(sourceDir: string): Promise<Map<string, string>> {
  const cached = commitSubjectsCache.get(sourceDir)
  if (cached != null) {
    return cached
  }

  const task = (async () => {
    try {
      const { stdout } = await execFileAsync(
        'git',
        ['log', '--max-count=-1', '--format=%H%x1f%s%x1e'],
        { cwd: sourceDir, maxBuffer: GIT_LOG_MAX_BUFFER },
      )
      return parseGitLog(stdout)
    }
    catch {
      return new Map<string, string>()
    }
  })()
  commitSubjectsCache.set(sourceDir, task)
  return task
}

/** 用提交主题的行内 Markdown HTML 替换 message，未命中缓存的记录保持原样 */
function resolveChangelogEntries(
  entries: unknown[],
  messages: Map<string, string>,
): unknown[] | null {
  let changed = false
  const nextEntries = entries.map((entry) => {
    if (!isRecord(entry) || typeof entry.hash !== 'string') {
      return entry
    }
    const subject = messages.get(entry.hash)
    if (subject == null) {
      return entry
    }
    changed = true
    return {
      ...entry,
      message: markdown.renderInline(subject).trim(),
    }
  })
  return changed ? nextEntries : null
}

/** 用提交主题重写页面更新日志，构造新对象避免修改共享引用 */
async function rewritePageChangelog(page: Page, sourceDir: string): Promise<void> {
  const gitData = page.data.git
  if (!isGitPageData(gitData)) {
    return
  }
  const messages = await collectCommitSubjects(sourceDir)
  if (messages.size === 0) {
    return
  }
  const changelog = resolveChangelogEntries(gitData.changelog, messages)
  if (changelog == null) {
    return
  }
  page.data.git = { ...gitData, changelog }
}

/**
 * 创建更新日志 Markdown 渲染插件，注册在主题插件链中 `@vuepress/plugin-git` 之后。
 */
export function createVipGitMarkdownPlugin(): PluginObject {
  return {
    name: '@142vip/vuepress/git-markdown',
    extendsPage: async (page, app) => {
      await rewritePageChangelog(page, app.dir.source())
    },
  }
}
