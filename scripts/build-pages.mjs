import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { cpSync, existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import process from 'node:process'

function build(...args) {
  execFileSync('pnpm', args, {
    stdio: 'inherit',
    env: { ...process.env, NEED_PROXY: 'true', CORE_X_PAGES: 'true' },
  })
}

// 同一次构建生成站内 API 与 Wiki，不依赖上次发版提交的快照。
build('typedoc:md')
build('typedoc:wiki')
for (const file of ['Home.md', '_Sidebar.md'])
  assert.ok(readFileSync(join('docs/wiki', file), 'utf8').trim(), `Wiki 入口为空：${file}`)

// 主站会清空 dist，必须先构建。各应用只复制 Web 产物，不发布服务端或本地数据。
build('build:docs-proxy')
build('typedoc:api')
const home = readFileSync('dist/index.html', 'utf8')
const { version } = JSON.parse(readFileSync('package.json', 'utf8'))
assert.ok(home.includes(`Release Version ${version}`), '首页页脚版本与根项目不一致')
assert.match(home, /版权所有 © 2015–\d{4} 微信公众号：储凡 ✨/, '首页版权行缺失')
// 图标名必须在构建时解析为 SVG，避免静态首屏出现英文占位符。
const featureIcons = home.match(/<div class="icon"[^>]*><svg\b/g) ?? []
assert.equal(featureIcons.length, 3, '首页特性图标渲染异常')
assert.match(home, /<p class="details"[^>]*>[^<]*<code>/, '首页特性说明未解析 Markdown')
assert.match(home, /<td class="description"[^>]*>[^<]*<code>/, '项目说明未解析 Markdown')
assert.ok(existsSync('dist/core-x.svg') && home.includes('src="/core-x/core-x.svg"'), '首页标识缺失或路径错误')
const menuLinks = home.match(/<a\b[^>]+target="_self"[^>]*>[\s\S]*?<\/a>/g) ?? []
// 首页表格按包目录生成日志链接；核对真实产物，避免目录名与 npm 包名不一致导致 404。
const logs = [...home.matchAll(/href="\.\/(changelogs\/[^/"]+\/changelog\.html)"/g)]
assert.ok(logs.length, '首页缺少项目日志入口')
for (const [, file] of logs)
  assert.ok(existsSync(join('dist', file)), `缺少项目日志：${file}`)

const sitemap = readFileSync('dist/sitemap.xml', 'utf8')
assert.ok(existsSync('dist/apis/index.html'), '缺少独立 TypeDoc 首页')
for (const path of ['', 'docs/apis/', 'docs/tech.html', 'docs/media.html']) {
  const url = `https://142vip.github.io/core-x/${path}`
  const html = readFileSync(join('dist', path.endsWith('.html') ? path : `${path}index.html`), 'utf8')
  assert.ok(html.includes(`rel="canonical" href="${url}"`), `规范地址错误：${url}`)
  assert.ok(sitemap.includes(`<loc>${url}</loc>`), `站点地图缺少：${url}`)
}

const demos = [
  { name: 'vuepress-demo', output: 'docs/.vuepress/dist', page: 'guide/index.html' },
  { name: 'vitepress-demo', output: 'dist', page: 'guide/start.html' },
  { name: 'data-source-demo', output: 'dist/pages', page: 'index.html' },
]

for (const { name, output, page } of demos) {
  const base = `/core-x/${name}/`
  const app = join('apps', name)
  const dest = join('dist', name)
  build('--dir', app, name === 'data-source-demo' ? 'build:pages' : 'build')
  cpSync(join(app, output), dest, { recursive: true })

  // 防止子站误用根路径，导致 HTML 可访问而脚本或样式返回 404。
  assert.ok(menuLinks.some(link => link.includes(`href="${base}"`) && link.replace(/<[^>]+>/g, '').trim() === name), `导航未指向 ${base}`)
  assert.ok(existsSync(join(dest, 'index.html')), `缺少示例首页：${name}`)
  assert.ok(existsSync(join(dest, page)), `缺少示例页：${name}/${page}`)
  for (const file of readdirSync(dest, { recursive: true })) {
    if (!file.endsWith('.html'))
      continue
    const html = readFileSync(join(dest, file), 'utf8')
    const assets = [...html.matchAll(/(?:src|href)="(\/[^/"][^"]*?\.(?:js|css))(?:[?#][^"]*)?"/g)]
    if (file === 'index.html' || file === page)
      assert.ok(assets.length, `${name}/${file} 未引用本地资源`)
    for (const [, path] of html.matchAll(/<(?:a|img)\b[^>]*?\s(?:href|src)="(\/[^/"][^"]*)"/g))
      assert.ok(path.startsWith('/core-x/'), `${name}/${file} 链接缺少站点前缀：${path}`)
    for (const [, url] of assets) {
      assert.ok(url.startsWith(base), `资源前缀错误：${url}`)
      assert.ok(existsSync(join(dest, url.slice(base.length))), `资源不存在：${url}`)
    }
  }
}

// 主站导航同时引用独立 API 和示例站，等所有子目录就位后再检查。
execFileSync(process.execPath, ['scripts/check-doc-links.mjs', '--pages'], { stdio: 'inherit' })
