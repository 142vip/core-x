import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

/** SSR 只输出挂载点；这里检查每张图都附有可以直接粘贴的 Markdown，SVG 由浏览器验证。 */
export function verifyMermaidExamples(html, containerClass) {
  const markdown = readFileSync(new URL('./mermaid.md', import.meta.url), 'utf8')
  const fences = markdown.replaceAll('\r\n', '\n').match(/^```mermaid\n[\s\S]*?^```$/gm)
  assert.equal(fences?.length, 17)
  const dialogs = [...html.matchAll(/<dialog id="([^"]+)"[^>]*class="vip-diagram-dialog"/g)]
  assert.equal(new Set(dialogs.map(match => match[1])).size, fences.length)
  const examples = html.split(`class="${containerClass}"`).slice(1)
  assert.equal(examples.length, fences.length)

  for (const [index, example] of examples.entries()) {
    assert.match(example, /<dialog [^>]*class="vip-diagram-dialog"/)
    assert.match(example, /class="vip-diagram-tools"[^>]*aria-label="图表操作"[\s\S]*?class="vip-diagram-view"/)
    const code = example.match(/<summary>查看源码<\/summary>[\s\S]*?<code[^>]*>([\s\S]*?)<\/code>/)?.[1]
    const source = code?.replace(/<[^>]+>/g, '').trimEnd()
    const escaped = fences[index].replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    assert.equal(source?.replaceAll('&quot;', '"'), escaped)
  }
}
