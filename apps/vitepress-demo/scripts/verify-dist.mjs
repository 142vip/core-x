import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { defineVipMarkdownConfig, defineVipVitepressConfig } from '@142vip/vitepress'
import { createMarkdownRenderer, disposeMdItInstance } from 'vitepress'

const read = file => readFileSync(new URL(`../dist/${file}`, import.meta.url), 'utf8')
const home = read('index.html')
const chunks = readdirSync(new URL('../dist/static/', import.meta.url), { recursive: true })

test('首页展示包名与工作区项目，品牌页脚只在专区预览', () => {
  const base = home.includes('href="/core-x/mark.svg"') ? '/core-x/' : '/'
  assert.ok(home.includes(`href="${base}guide/start`))
  assert.ok(home.includes(`src="${base}sheets.svg"`))
  assert.match(home, /class="demo-version"/)
  assert.match(home, /<meta name="buildTime" content="[^"]+">/)
  assert.match(home, /id="project-table"/)
  assert.ok(home.includes('@142vip/vitepress'))
  assert.ok(home.includes('通用功能') && home.includes('142VIP 专区'))
  assert.doesNotMatch(home, /class="global-footer /)
  assert.match(read('vip/footer.html'), /class="global-footer /)
  const article = read('guide/start.html')
  assert.doesNotMatch(article, /class="global-footer /)
  assert.match(article, /vip-footer-floating-dock/)
  assert.ok(chunks.some(file => file.includes('@localSearchIndexroot')))
})

test('表格使用工作区的公开字段，私有应用不链接 npm', () => {
  for (const html of [home, read('example/projects.html')]) {
    assert.match(html, /class="vip-project-table"/)
    assert.match(html, /type="search"/)
    assert.match(html, /npmjs.com\/package\/@142vip\/vitepress"/)
    assert.match(html, /blob\/next\/apps\/vitepress-demo\/README.md/)
    assert.doesNotMatch(html, /npmjs.com\/package\/vitepress-demo"/)
  }

  // 只报告文件名，不把意外进入产物的清单内容打印到日志。
  for (const file of chunks.filter(name => name.endsWith('.js'))) {
    const script = read(`static/${file}`)
    assert.ok(!script.includes('authorInfo') && !script.includes('sealed_token='), file)
  }
})

test('排版、图表与品牌组件可静态渲染，不依赖外部图片服务', () => {
  const markdown = read('example/markdown.html')
  assert.ok(markdown.includes('class="vip-table-scroll" tabindex="0"'))
  assert.match(markdown, /vp-code-group/)
  assert.match(markdown, /custom-block/)
  assert.equal(read('example/mermaid.html').match(/class="vip-mermaid"/g)?.length, 4)

  const brand = read('vip/community.html')
  assert.match(brand, /vip-team__members/)
  assert.match(brand, /vip-contact-author__wechat/)
  const repos = read('example/open-source.html')
  assert.equal(repos.match(/class="vip-github-pins__card"/g)?.length, 3)
  assert.doesNotMatch(repos, /vip-open-source__star-img|vip-team__members/)
  assert.match(brand, /vip-open-source__star-img/)
  assert.doesNotMatch(brand, /sealed_token=/)
})

test('真实 Markdown 渲染器保留对齐、原生 HTML 和用户扩展', async (t) => {
  t.after(disposeMdItInstance)
  const config = defineVipVitepressConfig({
    markdown: {
      config(md) {
        md.renderer.rules.hr = () => '<hr class="custom">'
      },
    },
  }, { brand: false })
  const md = await createMarkdownRenderer('docs', config.markdown)
  const output = md.render('| 左 | 右 |\n| :--- | ---: |\n| A | 12 |')
  assert.match(output, /<div class="vip-table-scroll" tabindex="0"><table>/)
  assert.match(output, /text-align:right/)
  assert.match(output, /<\/table><\/div>/)
  assert.doesNotMatch(md.render('<table><tr><td>HTML</td></tr></table>'), /vip-table-scroll/)
  assert.match(md.render('正文\n\n---\n'), /class="custom"/)
})

test('独立 Markdown 配置支持 mmd 简写、站点主题和单图覆盖', async (t) => {
  t.after(disposeMdItInstance)
  const md = await createMarkdownRenderer('docs', defineVipMarkdownConfig({}, { theme: 'neutral' }))
  const render = info => md.render(`~~~${info}\nflowchart LR\nA-->B\n~~~`)
  assert.match(render('mmd'), /<VipMermaid [^>]+theme="neutral"/)
  assert.match(render('mermaid theme=forest'), /theme="forest"/)
  assert.match(render('mermaid theme=dark'), /theme="neutral"/)
  assert.doesNotMatch(render('ts'), /<VipMermaid/)
})
