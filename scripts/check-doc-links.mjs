import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import process from 'node:process'

const base = process.argv.includes('--pages') ? '/core-x/' : '/'
const site = new URL(base, 'https://docs.local')
const anchors = new Map()
const targets = new Map()
const errors = new Set()

// 检查渲染后的链接，覆盖 README 重写、组件插入的链接和 TypeDoc 跨页引用。
// 三个示例有独立路由，只核对从主站进入示例的目标文件。
for (const file of readdirSync('dist', { recursive: true })) {
  if (!file.endsWith('.html') || /^[^/]+-demo\//.test(file))
    continue
  const html = readFileSync(join('dist', file), 'utf8')
  if (file.startsWith('docs/apis/') && /<(?:th|h[2-6])\b[^>]*>theme_\w+/.test(html))
    errors.add(`${file}：TypeDoc 标题或表头缺少翻译`)
  anchors.set(file, new Set(Array.from(html.matchAll(/\sid="([^"]+)"/g), match => match[1])))
  const page = new URL(file, site)
  for (const [tag] of html.matchAll(/<a\b[^>]*>/gi)) {
    const href = tag.match(/\shref="([^"]*)"/)?.[1].trim()
    if (!href && /\s(?:id|name)="[^"]+"/.test(tag) && !tag.includes('href='))
      continue
    if (!href || href === '#' || /^javascript:/i.test(href)) {
      errors.add(`${file}：空链接 ${tag}`)
      continue
    }
    const url = new URL(href, page)
    if (url.origin !== site.origin)
      continue
    if (!url.pathname.startsWith(base)) {
      errors.add(`${file}：链接缺少 ${base} 前缀：${href}`)
      continue
    }
    targets.set(url.pathname + url.hash, file)
  }
}

// 同一个导航目标会在几百页中出现，只需校验一次。
for (const [target, source] of targets) {
  const url = new URL(target, site)
  let file = decodeURIComponent(url.pathname.slice(base.length))
  if (!file || file.endsWith('/'))
    file += 'index.html'
  const id = decodeURIComponent(url.hash.slice(1))
  if (!anchors.has(file) && !existsSync(join('dist', file)))
    errors.add(`${source}：找不到 ${target}`)
  else if (id && anchors.has(file) && !anchors.get(file).has(id))
    errors.add(`${source}：找不到锚点 ${target}`)
}

// Wiki 的 ../wiki/ 路径由 GitHub 处理，不会出现在主站的 HTML 中。
for (const file of readdirSync('docs/wiki')) {
  if (!file.endsWith('.md'))
    continue
  const source = readFileSync(join('docs/wiki', file), 'utf8')
  for (const [, target] of source.matchAll(/\]\(\.\.\/wiki\/([^)#]+)(?:#[^)]+)?\)/g)) {
    if (!existsSync(join('docs/wiki', `${decodeURIComponent(target)}.md`)))
      errors.add(`Wiki ${file}：找不到 ${target}`)
  }
}

if (errors.size)
  throw new Error(`发现 ${errors.size} 处文档问题：\n${[...errors].slice(0, 20).join('\n')}`)

process.stdout.write(`已检查 ${anchors.size} 个页面，${targets.size} 个站内目标。\n`)
