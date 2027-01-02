import type { PackageJSONMainFest } from '@142vip/utils'
import {
  VipColor,
  VipConsole,
  VipExecutor,
  VipJSON,
  VipNodeJS,
} from '@142vip/utils'

const SCRIPT_FILE = VipNodeJS.getProcessArgvByIndex(1) ?? ''
const ROOT = VipNodeJS.pathResolve(VipNodeJS.pathDirname(SCRIPT_FILE), '../..')
const PACKAGES = VipNodeJS.pathJoin(ROOT, 'packages')
const SCAFFOLD = VipNodeJS.pathJoin(PACKAGES, '_example')

const SIDEBAR_MARKERS = {
  business: 'BUSINESS',
  tools: 'TOOLS',
  egg: 'EGG',
  nest: 'NEST',
  blog: 'BLOG',
  infra: 'INFRA',
} as const

type GroupKey = keyof typeof SIDEBAR_MARKERS

interface Options {
  pkgDir: string
  description: string
  group: GroupKey
}

function usage(): void {
  VipConsole.log(`
用法: ./scripts/npm-pkg <包目录名> [--description "描述"] [--group tools]

以 packages/_example 为母版复制，改写为可发布的 @142vip/* 包，并同步文档与 CI。

分组: business | tools | egg | nest | blog | infra（默认 tools）
`)
}

function parseArgs(argv: string[]): Options {
  if (argv.length === 0 || argv[0] === '-h' || argv[0] === '--help') {
    usage()
    VipNodeJS.exitProcess(argv.length === 0 ? 1 : 0)
  }

  let pkgDir = ''
  let description = ''
  let group: GroupKey = 'tools'

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (arg === '--description') {
      description = argv[++i] ?? ''
    }
    else if (arg === '--group') {
      const value = argv[++i] as GroupKey
      if (value == null || !(value in SIDEBAR_MARKERS)) {
        throw new Error(`未知分组: ${value ?? '(空)'}`)
      }
      group = value
    }
    else if (arg.startsWith('--')) {
      throw new Error(`未知参数: ${arg}`)
    }
    else if (pkgDir.length === 0) {
      pkgDir = arg
    }
    else {
      throw new Error(`仅支持一个包目录名: ${arg}`)
    }
  }

  if (pkgDir.length === 0) {
    throw new Error('请指定包目录名')
  }
  if (!/^[a-z][a-z0-9-]*$/.test(pkgDir) || pkgDir.startsWith('_')) {
    throw new Error(`非法包目录名: ${pkgDir}`)
  }
  if (VipNodeJS.existPath(VipNodeJS.pathJoin(PACKAGES, pkgDir))) {
    throw new Error(`目录已存在: packages/${pkgDir}`)
  }

  return { pkgDir, description, group }
}

function toPascal(name: string): string {
  return name.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join('')
}

function copyDir(from: string, to: string): void {
  VipNodeJS.mkdirSync(to)
  for (const name of VipNodeJS.readdirSync(from)) {
    if (name === 'dist' || name === 'node_modules' || name === 'coverage' || name.startsWith('.')) {
      continue
    }
    const src = VipNodeJS.pathJoin(from, name)
    const dest = VipNodeJS.pathJoin(to, name)
    if (VipNodeJS.isDirectory(src)) {
      copyDir(src, dest)
      continue
    }
    VipNodeJS.writeFileByUTF8(dest, VipNodeJS.readFileToStrByUTF8(src))
  }
}

function walkReplace(dir: string, pairs: Array<[string, string]>, summary: string): void {
  for (const name of VipNodeJS.readdirSync(dir)) {
    const full = VipNodeJS.pathJoin(dir, name)
    if (VipNodeJS.isDirectory(full)) {
      walkReplace(full, pairs, summary)
      continue
    }
    if (!/\.(?:json|md|ts|js|mjs|cjs)$/.test(name)) {
      continue
    }
    let text = VipNodeJS.readFileToStrByUTF8(full)
    for (const [from, to] of pairs) {
      text = text.split(from).join(to)
    }
    // 只替换标记所在行，模板改写说明文字时不需要同步改脚本。
    if (name.endsWith('.md'))
      text = text.replace(/^<!-- package-description -->.*$/m, () => summary)
    VipNodeJS.writeFileByUTF8(full, text)
  }
}

function patchJson(dir: string, pkgDir: string, pkgName: string, description: string): void {
  const jsonFile = VipJSON.readFile('package.json', dir)
  const pkg = jsonFile.data as PackageJSONMainFest

  pkg.name = pkgName
  pkg.version = '0.0.1-alpha.0'
  pkg.private = false
  pkg.description = description
  pkg.homepage = `https://142vip.github.io/core-x/packages/${pkgDir}/`
  pkg.repository = {
    type: 'git',
    url: 'git+https://github.com/142vip/core-x.git',
    directory: `packages/${pkgDir}`,
  }
  pkg.keywords = ['公众号搜：储凡', '142vip', '@142vip', pkgName]
  pkg.publishConfig = { access: 'public', registry: 'https://registry.npmjs.org' }

  VipJSON.writeFile(jsonFile)
}

function insertSorted(content: string, block: RegExp, line: string): string {
  const match = block.exec(content)
  if (match == null)
    throw new Error(`未找到插入位置：${line.trim()}`)
  const lines = match[1].split('\n').filter(row => row.trim().length > 0)
  if (lines.some(row => row.includes(line.trim()))) {
    return content
  }
  lines.push(line)
  lines.sort((a, b) => a.localeCompare(b))
  const nextBlock = `${lines.join('\n')}\n`
  return content.replace(match[0], match[0].replace(match[1], nextBlock))
}

function syncDocs(pkgName: string, pkgDir: string, group: GroupKey): void {
  const sidebarFile = VipNodeJS.pathJoin(ROOT, '.vitepress/sidebar.ts')
  const sidebar = VipNodeJS.readFileToStrByUTF8(sidebarFile)
  const marker = SIDEBAR_MARKERS[group]
  const entry = `      { text: '${pkgName}', link: '/packages/${pkgDir}/index.md' },`
  const nextSidebar = insertSorted(
    sidebar,
    new RegExp(`text: ProjectId\\.${marker},\\s*items: \\[\\n((?: +\\{ text: [^\\n]+\\n)+)`),
    entry,
  )
  if (nextSidebar !== sidebar) {
    VipNodeJS.writeFileByUTF8(sidebarFile, nextSidebar)
  }

  const readmeFile = VipNodeJS.pathJoin(ROOT, 'README.md')
  const pkgLine = `- [\`${pkgName}\`](https://www.npmjs.com/package/${pkgName})`
  const readme = VipNodeJS.readFileToStrByUTF8(readmeFile)
  const nextReadme = insertSorted(readme, /## 开源模块\n\n((?:- \[`@142vip\/[^\n]+\n)+)/, pkgLine)
  if (nextReadme !== readme)
    VipNodeJS.writeFileByUTF8(readmeFile, nextReadme)

  const cdFile = VipNodeJS.pathJoin(ROOT, '.github/workflows/CD.yaml')
  const cdLine = `          - '${pkgName}'`
  let cd = VipNodeJS.readFileToStrByUTF8(cdFile)
  if (!cd.includes(cdLine)) {
    cd = insertSorted(cd, /options:\n((?: {10}- '@142vip\/[^']+'\n)+)/, cdLine)
    VipNodeJS.writeFileByUTF8(cdFile, cd)
  }
}

async function verify(dir: string, pkgDir: string): Promise<void> {
  for (const script of ['build', 'typecheck'] as const) {
    VipConsole.log(`自检: packages/${pkgDir} → pnpm ${script}`)
    await VipExecutor.commandStandardExecutor(`cd "${dir}" && pnpm ${script}`)
  }
}

async function createPackage({ pkgDir, description, group }: Options): Promise<void> {
  const pkgName = `@142vip/${pkgDir}`
  const target = VipNodeJS.pathJoin(PACKAGES, pkgDir)
  const exportFn = `create${toPascal(pkgDir)}Message`
  const summary = description.trim() || `调用 ${exportFn} 生成问候语。`

  if (!VipNodeJS.existPath(SCAFFOLD) || !VipNodeJS.isDirectory(SCAFFOLD)) {
    throw new Error('未找到母版: packages/_example')
  }

  copyDir(SCAFFOLD, target)

  const exampleFile = VipNodeJS.pathJoin(target, 'src/core/example.ts')
  const moduleFile = VipNodeJS.pathJoin(target, 'src/core', `${pkgDir}.ts`)
  VipExecutor.execCommandSync(`mv "${exampleFile}" "${moduleFile}"`)
  VipNodeJS.writeFileByUTF8(VipNodeJS.pathJoin(target, 'src/core/index.ts'), `export * from './${pkgDir}'\n`)

  walkReplace(target, [
    ['@142vip/_example', pkgName],
    ['createExampleMessage', exportFn],
    ['packages/_example', `packages/${pkgDir}`],
    ['src/core/example.ts', `src/core/${pkgDir}.ts`],
  ], summary)

  patchJson(target, pkgDir, pkgName, summary)
  syncDocs(pkgName, pkgDir, group)
  await verify(target, pkgDir)

  VipConsole.log(`${VipColor.greenBright('完成:')} packages/${pkgDir} (${pkgName})`)
  VipConsole.log('发版: pnpm release → 选择上述包名')
}

void createPackage(parseArgs(VipNodeJS.getProcessArgv().slice(2))).catch((error: unknown) => {
  VipConsole.error(error instanceof Error ? error.message : String(error))
  VipNodeJS.existErrorProcess()
})
