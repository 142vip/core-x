import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { createServer } from 'node:net'
import { join, resolve } from 'node:path'
import process from 'node:process'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

const { chromium } = createRequire(import.meta.url)('playwright-core')
const cli = fileURLToPath(new URL('../bin/vuepress.js', import.meta.resolve('@142vip/vuepress')))

test('开发预览：保存内容、增删文章、修改配置均无需手动重启', { timeout: 120000 }, async (t) => {
  // 使用独立站点和固定的空闲端口，配置重载时浏览器仍能连回同一个地址。
  await mkdir(resolve('.temp'), { recursive: true })
  const root = await mkdtemp(resolve('.temp/dev-check-'))
  const host = '127.0.0.1'
  const socket = createServer().listen(0, host)
  await once(socket, 'listening')
  const { port } = socket.address()
  socket.close()
  await once(socket, 'close')

  const config = join(root, 'vuepress.config.mjs')
  const settings = join(root, 'settings.mjs')
  const home = join(root, 'docs/README.md')
  const component = join(root, 'docs/Status.vue')
  const content = '<script setup>\nimport Status from "./Status.vue"\n</script>\n\n# 首页\n\n<Status />\n\n'
  const article = join(root, 'docs/posts/review.md')
  const style = join(root, 'docs/.vuepress/styles/index.scss')
  await mkdir(join(root, 'docs/posts'), { recursive: true })
  await mkdir(join(root, 'docs/.vuepress/styles'), { recursive: true })
  await writeFile(home, `${content}编写草稿`)
  await writeFile(component, '<template><span>待审核</span></template>')
  await writeFile(settings, 'export default {}')
  await writeFile(style, ':root { --revision: 1; }')
  const source = `
    import { defineVipVuepressConfig, getVipHopeTheme } from '@142vip/vuepress'
    import settings from './settings.mjs'

    export default defineVipVuepressConfig({
      host: '${host}', port: ${port}, title: '校对手册',
      theme: getVipHopeTheme({
        navbar: [{ text: '首页', link: '/' }],
        sidebar: 'structure',
        plugins: { blog: { filter: page => page.path.startsWith('/posts/') } },
        ...settings,
      }, { brand: false }),
    })
  `
  await writeFile(config, source)
  const server = spawn(process.execPath, [cli, 'dev', 'docs'], { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] })
  const exit = once(server, 'exit')
  t.after(async () => {
    server.kill()
    await exit
    await rm(root, { recursive: true, force: true })
  })
  const logs = []
  const errors = []
  server.stderr.on('data', chunk => logs.push(chunk.toString()))
  server.stdout.on('data', chunk => logs.push(chunk.toString()))
  t.after(() => {
    if (!t.passed)
      t.diagnostic(logs.join('').slice(-2000))
  })
  await new Promise((resolve, reject) => {
    server.stdout.on('data', (chunk) => {
      if (chunk.toString().includes('Local:'))
        resolve()
    })
    server.once('exit', () => reject(new Error('预览服务提前退出')))
  })

  const browser = await chromium.launch({ channel: 'chrome' })
  t.after(async () => {
    await browser.close()
  })
  const origin = `http://${host}:${port}`
  const context = await browser.newContext()
  await context.route('**/*', async (route) => {
    if (new URL(route.request().url()).origin === origin)
      await route.continue()
    else
      await route.abort()
  })
  context.setDefaultTimeout(16000)
  context.on('weberror', event => errors.push(event.error().stack))
  const page = await context.newPage()
  await page.goto(origin)
  await page.getByText('编写草稿').first().waitFor()
  const initialDocument = await page.evaluateHandle(() => window.document)
  await writeFile(home, `${content}核对引文`)
  await page.getByText('核对引文').first().waitFor()
  await writeFile(component, '<template><span>审核中</span></template>')
  await page.getByText('审核中').first().waitFor()
  await writeFile(style, ':root { --revision: 2; }')
  await page.waitForFunction(() => getComputedStyle(document.documentElement).getPropertyValue('--revision').trim() === '2')
  const sameDocument = await initialDocument.evaluate(doc => doc === window.document)
  assert.ok(sameDocument, '正文、组件和样式应局部更新')

  const blog = await context.newPage()
  await blog.goto(`${origin}/article/`)
  await blog.locator('.vp-article-list').waitFor()
  const post = blog.locator('.vp-article-list a[href="/posts/review.html"]')
  const entry = page.locator('.vp-sidebar-links a[href="/posts/review.html"]').first()
  await writeFile(article, '---\ncategory: 校对\n---\n# 术语校对\n\n核对术语表')
  await entry.waitFor()
  await post.waitFor()
  await writeFile(article, '# 术语检查\n\n核对术语表')
  await entry.filter({ hasText: '术语检查' }).waitFor()
  await post.filter({ hasText: '术语检查' }).waitFor()
  await page.locator('.vp-search-button').first().click()
  await page.locator('.vp-search-box input').fill('术语检查')
  await page.locator('#vp-search-results a[href="/posts/review.html"]').first().waitFor()
  await page.keyboard.press('Escape')
  await rm(article)
  await entry.waitFor({ state: 'detached' })
  await post.waitFor({ state: 'detached' })
  await blog.close()

  // 关闭主题热更新后，仍应能保存正文；增删文章不再改写三个索引。
  const disabled = source.replace('校对手册', '编辑手册').replace('sidebar:', 'hotReload: false, sidebar:')
  await writeFile(config, disabled)
  await page.locator('#navbar').getByText('编辑手册').first().waitFor()
  const temp = join(root, 'docs/.vuepress/.temp')
  const indexes = ['theme-helper/sidebar.js', 'blog/store.js', 'slimsearch/store.js']
  const before = await Promise.all(indexes.map(file => readFile(join(temp, file), 'utf8')))
  await writeFile(article, '# 校对记录')
  await writeFile(home, `${content}校对完成`)
  await page.getByText('校对完成').first().waitFor()
  const after = await Promise.all(indexes.map(file => readFile(join(temp, file), 'utf8')))
  assert.deepEqual(after, before)

  // 本地配置依赖变动时自动重启。单独开启搜索，手写侧栏仍只显示指定的链接。
  await writeFile(settings, `export default {
    sidebar: [{ text: '手册首页', link: '/' }],
    plugins: { slimsearch: { hotReload: true } },
  }`)
  await page.locator('.vp-sidebar-links').getByText('手册首页').first().waitFor()
  await Promise.all([
    page.waitForEvent('load'),
    writeFile(join(root, 'docs/summary.md'), '# 出版流程'),
  ])
  await page.locator('.vp-search-button').first().click()
  await page.locator('.vp-search-box input').fill('出版流程')
  await page.locator('#vp-search-results a[href="/summary.html"]').first().waitFor()
  const added = await page.locator('.vp-sidebar-links a[href="/summary.html"]').count()
  assert.equal(added, 0)
  assert.deepEqual(errors, [])
})
