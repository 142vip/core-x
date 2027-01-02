import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { defineVipMarkdownConfig, defineVipVitepressConfig } from '@142vip/vitepress'
import { createMarkdownRenderer, disposeMdItInstance } from 'vitepress'
import { verifyMermaidExamples } from '../../../shared/docs-examples/verify-mermaid.mjs'

const read = file => readFileSync(new URL(`../dist/${file}`, import.meta.url), 'utf8')
const home = read('index.html')
const chunks = readdirSync(new URL('../dist/static/', import.meta.url), { recursive: true })

test('首页展示包名与工作区项目，品牌页脚只在专区预览', () => {
  const base = home.includes('href="/core-x/vitepress-demo/mark.svg"') ? '/core-x/vitepress-demo/' : '/'
  assert.ok(home.includes(`href="${base}guide/start`))
  assert.ok(home.includes(`src="${base}sheets.svg"`))
  assert.match(home, /class="demo-version"/)
  assert.match(home, /<meta name="buildTime" content="[^"]+">/)
  assert.match(home, /id="project-table"/)
  assert.ok(home.includes('@142vip/vitepress'))
  assert.ok(home.includes('通用功能') && home.includes('142VIP 专区'))
  assert.doesNotMatch(home, /<footer class="global-footer"/)
  const footer = read('vip/footer.html')
  assert.match(footer, /<footer class="global-footer"/)
  assert.match(footer, /global-footer__copyrightBreak[^>]*>[^<]*2015 - \d{4}\. 微信公众号：储凡</)
  assert.match(footer, /class="vip-footer-links"/)
  assert.doesNotMatch(footer, /src="https:\/\/img\.shields\.io\/badge\//)
  const article = read('guide/start.html')
  assert.doesNotMatch(article, /<footer class="global-footer"/)
  assert.match(article, /vip-footer-floating-dock/)
  // 首页关闭了页脚，预览页和社区页已有联系方式。
  for (const html of [home, article])
    assert.match(html, /popovertarget="vip-contact"/)
  for (const html of [footer, read('vip/community.html')])
    assert.doesNotMatch(html, /popovertarget="vip-contact"/)
  assert.ok(chunks.some(file => file.includes('@localSearchIndexroot')))
})

test('导航色盘和站点插槽共存，首次绘制前恢复主题色', () => {
  assert.match(home, /class="vip-palette-trigger"/)
  assert.match(home, /<head>[\s\S]*?VITEPRESS_THEME_COLOR[\s\S]*?<\/head>/)
  assert.equal(home.match(/<button[^>]*data-vip-color=/g)?.length, 4)
  assert.match(read('guide/start.html'), /aria-label="选择主题色"/)
})

test('多级导航只高亮当前页，品牌配置不重复归入通用功能', () => {
  for (const page of ['example/markdown.html', 'example/brand.html']) {
    const nav = read(page).match(/<nav [^>]*VPNavBarMenu[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? ''
    const triggers = [...nav.matchAll(/<button [^>]*aria-controls="(vip-nav-[^"]+)"[^>]*>/g)]
    assert.ok(triggers.length > 0)
    for (const [button, id] of triggers) {
      assert.match(button, /aria-expanded="false"/)
      assert.match(nav, new RegExp(`id="${id}"[^>]*vip-menu-panel[^>]*hidden`))
    }
    assert.equal(nav.match(/class="[^"]*VPMenuGroup"/g)?.length, 2)
    assert.equal(nav.match(/<a [^>]*class="[^"]*\bactive\b[^"]*"/g)?.length, 1, page)
  }
})

test('表格使用工作区的公开字段，私有应用不链接 npm', () => {
  assert.match(read('example/projects.html'), /class="vip-project-table" data-vip-table="border stripe header"/)
  assert.doesNotMatch(home, /type="search"/)
  assert.match(read('example/projects.html'), /type="search"/)
  for (const html of [home, read('example/projects.html')]) {
    assert.match(html, /class="vip-project-table"/)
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
  assert.equal(markdown.match(/data-vip-table="border stripe compact header"/g)?.length, 1)
  assert.match(markdown, /aria-label="按文章数排序"/)
  assert.ok(markdown.includes('更新 <code>pnpm</code> 安装命令'))
  assert.ok(markdown.includes('补充<strong>深色模式</strong>截图'))
  assert.ok(markdown.includes('class="vip-table-scroll" tabindex="0"'))
  assert.match(markdown, /vp-code-group/)
  assert.match(markdown, /class="custom-block-title"[^>]*>使用本地搜索/)
  assert.match(markdown, /class="custom-block-title"[^>]*>搜索不等于访问控制/)
  assert.match(markdown, /title="复制代码" class="copy"/)
  assert.match(markdown, /class="line-numbers-wrapper"/)
  assert.match(markdown, /id="保留自己的-markdown-规则"/)
  assert.equal(read('example/mermaid.html').match(/class="vip-mermaid"/g)?.length, 5)

  const brand = read('vip/community.html')
  assert.match(brand, /vip-team__members/)
  assert.match(brand, /class="title"[^>]*>贡献者</)
  assert.doesNotMatch(brand, />Creator<|class="at"/)
  assert.match(brand, /vip-contact-author__wechat/)
  const repos = read('example/open-source.html')
  assert.equal(repos.match(/role="combobox"/g)?.length, 2)
  assert.doesNotMatch(repos, /<select\b/)
  assert.equal(repos.match(/class="vip-github-pins__card"/g)?.length, 4)
  assert.doesNotMatch(repos, /class="vip-github-pins__img"[^>]*height="/)
  assert.doesNotMatch(repos, /vip-open-source__star-img|vip-team__members/)
  assert.match(brand, /vip-open-source__star-img/)
  assert.doesNotMatch(brand, /sealed_token=/)
})

test('Mermaid 图表示例逐图保留完整源码', () => {
  verifyMermaidExamples(read('example/mermaid-examples.html'), 'vip-mermaid')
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

test('单表选项覆盖站点默认值，不影响后续表格', async (t) => {
  t.after(disposeMdItInstance)
  const config = defineVipVitepressConfig({}, { table: { border: true, compact: true } })
  const md = await createMarkdownRenderer('docs', config.markdown)
  const table = '| 名称 | 数量 |\n| --- | ---: |\n| 指南 | 12 |'
  const html = md.render(`<!-- vip-table no-border stripe no-hover -->\n${table}\n\n${table}`)
  assert.deepEqual(html.match(/data-vip-table="[^"]+"/g), [
    'data-vip-table="stripe compact no-hover"',
    'data-vip-table="border compact"',
  ])
})

test('单表密度和固定区域覆盖全站配置，未知值不生成样式', async (t) => {
  t.after(disposeMdItInstance)
  const config = defineVipVitepressConfig({}, {
    table: { compact: true, size: 'large', stickyHeader: true, align: 'right' },
  })
  const md = await createMarkdownRenderer('docs', config.markdown)
  const table = '| 名称 | 数量 |\n| --- | ---: |\n| 指南 | 12 |'
  const html = md.render([
    `<!-- vip-table size=default align=center fixed-first no-sticky-header nowrap -->\n${table}`,
    `<!-- vip-table compact size=small align=left -->\n${table}`,
    `<!-- vip-table size=huge align=other invalid -->\n${table}`,
    table,
  ].join('\n\n'))
  assert.deepEqual(html.match(/data-vip-table="[^"]+"/g), [
    'data-vip-table="fixed-first nowrap align-center"',
    'data-vip-table="compact sticky-header align-left"',
    'data-vip-table="large sticky-header align-right"',
    'data-vip-table="large sticky-header align-right"',
  ])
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
