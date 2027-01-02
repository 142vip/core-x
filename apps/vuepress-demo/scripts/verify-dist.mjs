import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { getVipHopeTheme } from '@142vip/vuepress'
import { verifyMermaidExamples } from '../../../shared/docs-examples/verify-mermaid.mjs'

const root = new URL('../docs/.vuepress/dist/', import.meta.url)
const starter = new URL('../docs/.vuepress/.temp/starter-dist/', import.meta.url)
const read = (file, dir = root) => readFileSync(new URL(file, dir), 'utf8')
const home = read('index.html')
const base = home.match(/<img class="vp-nav-logo" src="([^"]*)mark.svg"/)?.[1]

test('普通站点保留自己的作者、表格、搜索和明暗切换，不带品牌资源', () => {
  const page = read('index.html', starter)
  assert.match(page, /编辑部/)
  assert.match(page, /vip-floating-dock-theme/)
  assert.match(page, /vp-search-button/)
  assert.match(page, /vip-table-wrapper/)
  assert.doesNotMatch(page, /142vip\.cn|vip-floating-dock-cluster|vip-contact|favicon\.ico/)
  const files = readdirSync(new URL('assets/', starter))
  assert.ok(!files.some(file => file.includes('450x450')))
})

test('开发预构建只在启用 Mermaid 时解析本包的依赖，不覆盖站点配置', () => {
  for (const [isDev, mermaid] of [[true, true], [true, false], [false, true]]) {
    const theme = getVipHopeTheme({ markdown: { mermaid } })
    const config = { viteOptions: { optimizeDeps: { include: ['vue'] } } }
    const app = { env: { isDev }, options: { bundler: { name: '@vuepress/bundler-vite' } } }
    theme.extendsBundlerOptions(config, app)
    const expected = isDev && mermaid ? ['vue', '@142vip/vuepress > mermaid'] : ['vue']
    assert.deepEqual(config.viteOptions.optimizeDeps.include, expected)
  }
})

test('首页首屏加载主题 CSS，插图、快捷入口和搜索索引齐全', () => {
  assert.ok(base)
  assert.ok(home.includes(`src="${base}handbook.svg"`))
  assert.equal(home.match(/class="[^"]*vp-feature-item link/g)?.length, 4)
  assert.match(home, /142VIP 专区/)
  assert.match(home, /vip-floating-dock-cluster-columns/)
  assert.ok(read('slimsearch.worker.js').length > 0)
  const style = home.match(/<link rel="stylesheet" href="([^"]+\.css)"/)?.[1]
  assert.ok(style?.startsWith(base))
  const css = read(style.slice(base.length))
  for (const name of ['.vp-project-home', '.vip-table-wrapper', '.vip-floating-dock', '--vip-motion-normal', '.vp-blog-main', '--diagram-accent']) {
    assert.ok(css.includes(name), name)
  }
})

test('配置示例从源文件导入，博客只收录文章，保留分页和分类', () => {
  assert.match(read('guide/getting-started.html'), /编辑部/)
  assert.match(read('guide/blog.html'), /articlePerPage/)
  const articles = read('article/index.html')
  assert.equal(articles.match(/class="vp-article-item"/g)?.length, 2)
  assert.match(articles, /下一页/)
  assert.match(articles, /posts\/assets.html/)
  assert.match(read('category/写作/index.html'), /posts\/width.html/)
  assert.match(read('tag/图片/index.html'), /posts\/assets.html/)
  assert.match(articles, /class="vip-blog-switch"/)
  assert.doesNotMatch(articles, /vp-blog-type-switcher|vp-star-article-wrapper/)
  assert.match(articles, /class="[^"]*vip-blog-archive"[^>]*>文章列表<span aria-hidden="true">→<\/span><\/a>/)
  const timeline = read('timeline/index.html')
  assert.match(timeline, /文章归档/)
  assert.match(timeline, /posts\/anchors.html/)
  assert.match(timeline, /<time datetime="2026-04-08">04-08<\/time>/)
  assert.match(timeline, /<h3 id="2026">2026<\/h3>/)
})

test('仓库卡片按原始比例渲染，保留四个公开仓库链接', () => {
  const repos = read('example/open-source.html')
  assert.equal(repos.match(/role="combobox"/g)?.length, 2)
  assert.doesNotMatch(repos, /<select\b/)
  assert.equal(repos.match(/class="vip-github-pins__card"/g)?.length, 4)
  assert.match(repos, /href="https:\/\/github.com\/vuejs\/vitepress"/)
  assert.doesNotMatch(repos, /class="vip-github-pins__img"[^>]*height="/)
})

test('导航只选中当前页，目录首页与子页不重复高亮', () => {
  for (const page of ['guide/index.html', 'guide/configuration.html', 'guide/theme/navbar.html']) {
    const nav = read(page).match(/<nav class="vp-nav-links">([\s\S]*?)<\/nav>/)?.[1] ?? ''
    const triggers = [...nav.matchAll(/<button [^>]*aria-controls="(vip-nav-[^"]+)"[^>]*>/g)]
    assert.ok(triggers.length > 0)
    for (const [button, id] of triggers) {
      assert.match(button, /aria-expanded="false"/)
      assert.match(nav, new RegExp(`id="${id}"[^>]*vip-menu-panel[^>]*hidden`))
    }
    const links = nav.match(/<a [^>]*route-link-active[^>]*>/g) ?? []
    assert.equal(links.length, 1, page)
    assert.ok(links[0].includes(page.replace('index.html', '')), links[0])
    assert.match(links[0], /aria-current="page"/)
  }
})

test('表格能聚焦并保留每列对齐，公式、图表和代码组选项均有渲染入口', () => {
  const tables = read('guide/markdown/tables.html')
  assert.equal(tables.match(/data-vip-table="border stripe compact header fixed-first align-center"/g)?.length, 1)
  assert.match(tables, /aria-label="按文章数排序"/)
  assert.doesNotMatch(tables, /class="vip-table-search"/)
  assert.equal(tables.match(/class="vip-table-wrapper" tabindex="0"/g)?.length, 2)
  for (const align of ['left', 'center', 'right']) {
    assert.ok(tables.includes(`<td style="text-align:${align};"`))
  }
  const charts = read('guide/markdown/math-chart.html')
  assert.match(charts, /katex-display/)
  assert.equal(charts.match(/class="mermaid-wrapper"/g)?.length, 6)
  assert.match(charts, /role="listbox" aria-label="文章状态"/)
  assert.doesNotMatch(charts, /class="language-mmd\b/)
  assert.match(charts, /echarts-container/)
  assert.match(read('guide/getting-started.html'), /vp-code-tabs/)
  assert.match(read('example/containers.html'), /组合示例[\s\S]*?<details[^>]*>[\s\S]*?内部折叠[\s\S]*?<\/details>\s*<\/div>/)
  assert.match(read('guide/markdown/code.html'), /class="line-numbers"/)
})

test('Mermaid 图表示例逐图保留完整源码', () => {
  verifyMermaidExamples(read('example/mermaid-examples.html'), 'mermaid-wrapper')
})

test('更新日志用单个入口控制提交列表，不重复展示页面时间', () => {
  const article = read('example/test-1.html')
  assert.doesNotMatch(article, /vip-updated-label|vp-latest-updated/)
  for (const page of [article, read('example/test-3.html')]) {
    if (page.includes('class="update-time"') || page.includes('id="doc-changelog"')) {
      assert.equal(page.match(/class="update-time"/g)?.length, 1)
      assert.match(page, /<footer class="vp-page-meta">[\s\S]*?最近更新: <\/span><time [^>]*>\d{4}\/\d{2}\/\d{2} \d{2}:\d{2}<\/time>/)
    }
  }
  // 浅克隆或下载的源码包可能没有这篇文章的提交历史。
  if (article.includes('id="doc-changelog"')) {
    assert.match(article, /class="vp-changelog-header"[^>]+aria-expanded="false">查看日志/)
    assert.ok(article.match(/class="vp-changelog-item-(?:tag|commit)"/g).length <= 10)
  }
})

test('文章可关闭目录与贡献者，长名单初始折叠', () => {
  const contributors = read('example/contributors-demo.html')
  assert.equal(contributors.match(/class="vp-contributor"/g)?.length, 5)
  assert.match(contributors, /vp-contributors-toggle/)
  assert.doesNotMatch(read('example/contributors-hidden.html'), /class="vp-contributors"/)
  assert.doesNotMatch(read('example/test-3.html'), /id="toc"|id="doc-changelog"/)
})

test('正文已有二维码时隐藏悬浮联系入口，首页和仅有代码示例的页面保留入口', () => {
  const contact = read('vip/index.html')
  assert.equal(contact.match(/class="vip-contact"/g)?.length, 1)
  assert.doesNotMatch(contact, /vip-floating-dock-cluster-contact/)
  assert.match(contact, /vip-floating-dock-cluster-columns/)
  assert.match(home, /vip-floating-dock-cluster-contact/)
  assert.match(read('guide/theme/dock.html'), /vip-floating-dock-cluster-contact/)
})

test('外链确认、广告与两种赞助布局独立生效，空版位不占空间', () => {
  assert.match(read('vip/outbound.html'), /<dialog[^>]+vip-outbound/)
  const placements = read('example/placements.html')
  assert.equal(placements.match(/<aside class="vip-sponsors/g)?.length, 3)
  assert.match(placements, /class="vip-sponsors compact"/)
  assert.match(placements, /rel="sponsored noopener noreferrer"/)
  assert.throws(() => getVipHopeTheme({}, {
    business: { sponsors: [{ name: '示例', link: 'http://example.org' }] },
  }), /HTTPS/)
})

test('通用模式允许显式开启单个品牌入口，全关增强时不替换 Markdown 与侧栏', () => {
  const theme = getVipHopeTheme({}, { brand: false, dock: { contact: true } })
  const plugin = theme.plugins.find(item => item.name === '@142vip/vuepress/theme-enhance')
  assert.ok(plugin.define.__VIP_DOCK_CONTACTS__.length > 0)
  assert.deepEqual(plugin.define.__VIP_DOCK_COLUMNS__, [])
  const plain = getVipHopeTheme({}, { enhance: false })
  assert.equal(plain.extendsMarkdown, undefined)
  assert.equal(plain.alias, undefined)
  assert.ok(plain.extends)
})

test('所有页面的站内链接与静态图片都有对应产物', () => {
  assert.ok(base)
  const pages = readdirSync(root, { recursive: true }).filter(file => file.endsWith('.html'))
  const missing = new Set()
  for (const page of pages) {
    for (const [, value] of read(page).matchAll(/<(?:a|img)\b[^>]*?\s(?:href|src)="([^"]+)"/g)) {
      if (!value.startsWith(base) || value.startsWith('//')) {
        continue
      }
      const path = value.slice(base.length).split(/[?#]/)[0]
      const target = path === '' || path.endsWith('/') ? `${path}index.html` : path
      if (!existsSync(new URL(target, root))) {
        missing.add(`${page}: ${value}`)
      }
    }
  }
  assert.deepEqual([...missing], [])
})
