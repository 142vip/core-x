import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import process from 'node:process'

const errors = []
const packages = readdirSync('packages').filter(dir => existsSync(join('packages', dir, 'package.json')))

for (const dir of packages) {
  const root = join('packages', dir)
  const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
  for (const name of ['README.md', 'FEATURES.md']) {
    const file = join(root, name)
    if (!existsSync(file)) {
      errors.push(`缺少 ${file}`)
      continue
    }
    // 示例中的 shell 注释和 Markdown 标题不参与章节检查。
    const source = readFileSync(file, 'utf8').replaceAll('\r\n', '\n')
    const body = source.replace(/^```[^\n]*\n[\s\S]*?^``` *$/gm, '')
    if (!body.startsWith(`# ${pkg.name}\n`))
      errors.push(`${file}：标题应为 ${pkg.name}`)
    const headings = Array.from(body.matchAll(/^## (.+)$/gm), match => match[1])
    if (name === 'FEATURES.md') {
      for (const section of ['定位', '功能', '配置', '最佳实践', '构建', '验证']) {
        if (!headings.includes(section))
          errors.push(`${file}：缺少「${section}」`)
      }
      continue
    }
    if (headings[0] !== '安装' || headings[1] !== '快速开始' || headings.at(-1) !== '许可证')
      errors.push(`${file}：先写安装、快速开始，最后写许可证`)
    const install = source.split('\n## 安装\n')[1]?.split('\n## ')[0] ?? ''
    for (const command of ['npm install', 'pnpm add']) {
      if (!install.split('\n').some(line => line.startsWith(`${command} `) && line.split(/\s+/).includes(pkg.name)))
        errors.push(`${file}：缺少 ${command} 安装 ${pkg.name} 的示例`)
    }
  }
}

if (errors.length)
  throw new Error(errors.join('\n'))

process.stdout.write(`已检查 ${packages.length} 个模块的 README 和 FEATURES。\n`)
