import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

interface DemoMarkdownState {
  src: string
  env: { filePath?: string | null, includes?: string[], includedFiles?: string[] }
}

/**
 * 两个示例站共用一份 Markdown。只替换案例页的标记，不改变普通文章的围栏规则。
 * 在分块之前补上源码，图表、折叠区和复制按钮仍由各自的主题处理。
 */
export function includeDocExamples(state: DemoMarkdownState): void {
  const marker = state.src.match(/^<!-- (mermaid|table)-examples -->$/m)
  if (!marker)
    return

  const path = fileURLToPath(new URL(`./${marker[1]}.md`, import.meta.url))
  // VitePress 和 VuePress 分别用 includes、includedFiles 追踪页面依赖。
  if (state.env.filePath) {
    state.env.includedFiles ??= []
    state.env.includedFiles.push(path)
  }
  else {
    state.env.includes?.push(path)
  }
  const examples = readFileSync(path, 'utf8')
  const content = examples.replace(/^```mermaid\r?\n[\s\S]*?^```$/gm, fence => [
    fence,
    '',
    '::: details 查看源码',
    '````md',
    fence,
    '````',
    ':::',
  ].join('\n'))
  // 让折叠区的组件用法可以直接复制。只有 VitePress 需要手动导入。
  const component = state.env.filePath
    ? content
    : content.replace('<script setup lang="ts">', '<script setup lang="ts">\nimport { VipTable } from \'@142vip/vitepress/components\'\n')
  state.src = state.src.replace(marker[0], () => component)
}
