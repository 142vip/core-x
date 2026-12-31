import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

test('快速开始示例使用自有页脚、中文搜索和图表，不加载品牌内容', () => {
  const page = readFileSync(new URL('../.vitepress/examples/dist/index.html', import.meta.url), 'utf8')
  assert.match(page, /发版前检查/)
  assert.match(page, /搜索文档/)
  assert.match(page, /class="vip-mermaid"/)
  assert.match(page, /class="VPFooter[^"]*"[\s\S]*?开发笔记/)
  assert.doesNotMatch(page, /vip-palette-trigger|VITEPRESS_THEME_COLOR/)
  assert.doesNotMatch(page, /<footer class="global-footer"|vip-team__members|vip-open-source|vip-favicon|vip-logo/)
})
