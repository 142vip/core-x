#!/usr/bin/env node
/**
 * 将 `vuepress` 命令转发到内置 @vuepress/cli，使用方只需安装 @142vip/vuepress。
 *
 * 兼容说明：VuePress 2.0.0-rc.33 起改用 rolldown 加载配置文件，相对路径必须显式以 `./` 或 `../` 开头。
 * 旧配置里常见的 `.vuepress/config`（漏写 `./`）会被当成包名解析失败（ERR_INVALID_MODULE_SPECIFIER）。
 * 此处启动前检测并生成临时修正副本传给 CLI，原配置变更仍会同步副本并触发 dev 重启。
 */

import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { cli } from '@vuepress/cli'

/** 约定的用户配置文件（与 @vuepress/cli resolveUserConfigConventionalPath 对齐） */
const CONFIG_FILE_NAMES = ['vuepress.config.ts', 'vuepress.config.js', 'vuepress.config.mjs']
/** 位于 sourceDir/.vuepress 下的约定配置文件 */
const NESTED_CONFIG_FILE_NAMES = ['config.ts', 'config.js', 'config.mjs']
/** 需要跳过取值的 CLI 选项 */
const VALUE_OPTIONS = new Set(['-c', '--config', '-p', '--port', '-t', '--temp', '--host', '--cache', '-d', '--dest'])
/** 匹配静态 import/export 与动态 import 中漏写 `./` 的点开头相对路径 */
const DOT_RELATIVE_SPECIFIER_RES = [
  /(\b(?:from|import)\s+)(['"])(\.(?!\/|\.\/)[^'"]+)\2/g,
  /(\bimport\s*\(\s*)(['"])(\.(?!\/|\.\/)[^'"]+)\2/g,
]

function parseCliArgs(argv) {
  const command = argv[0]
  if (command !== 'dev' && command !== 'build')
    return null

  let configOption = null
  let configArgIndex = -1
  let configArgInline = false
  let watch = true
  const positionals = []
  for (let i = 1; i < argv.length; i++) {
    const arg = argv[i]
    if (arg === '-c' || arg === '--config') {
      configArgIndex = i + 1
      configOption = argv[++i] ?? null
      continue
    }
    if (arg.startsWith('--config=') || arg.startsWith('-c=')) {
      configArgIndex = i
      configArgInline = true
      configOption = arg.slice(arg.indexOf('=') + 1)
      continue
    }
    if (arg === '--no-watch') {
      watch = false
      continue
    }
    if (VALUE_OPTIONS.has(arg)) {
      i++
      continue
    }
    if (arg.startsWith('-'))
      continue
    positionals.push(arg)
  }

  return {
    command,
    configOption,
    configArgIndex,
    configArgInline,
    sourceDir: positionals[0] ?? '.',
    watch,
  }
}

function resolveConfigPath({ configOption, sourceDir }) {
  const cwd = process.cwd()
  if (configOption != null) {
    const configPath = path.resolve(cwd, configOption)
    return fs.existsSync(configPath) ? configPath : null
  }
  const candidates = [
    ...CONFIG_FILE_NAMES.map(name => path.resolve(cwd, name)),
    ...NESTED_CONFIG_FILE_NAMES.map(name => path.resolve(cwd, sourceDir, '.vuepress', name)),
  ]
  return candidates.find(candidate => fs.existsSync(candidate)) ?? null
}

/** 修正漏写 `./` 的点开头相对路径；无需修正时返回 null */
function rewriteDotRelativeImports(source) {
  let changed = false
  let next = source
  for (const pattern of DOT_RELATIVE_SPECIFIER_RES) {
    next = next.replace(pattern, (_match, prefix, quote, specifier) => {
      changed = true
      return `${prefix}${quote}./${specifier}${quote}`
    })
  }
  return changed ? next : null
}

function createShimPath(configPath) {
  const ext = path.extname(configPath)
  const base = path.basename(configPath, ext)
  return path.join(path.dirname(configPath), `.${base}.vip-compat${ext}`)
}

function patchArgv({ configArgIndex, configArgInline }, shimPath) {
  const argv = process.argv.slice(2)
  if (configArgIndex < 0) {
    argv.push('--config', shimPath)
  }
  else if (configArgInline) {
    const arg = argv[configArgIndex]
    argv[configArgIndex] = `${arg.slice(0, arg.indexOf('=') + 1)}${shimPath}`
  }
  else {
    argv[configArgIndex] = shimPath
  }
  process.argv = [process.argv[0], process.argv[1], ...argv]
}

function run() {
  const parsed = parseCliArgs(process.argv.slice(2))
  const configPath = parsed ? resolveConfigPath(parsed) : null
  if (configPath == null) {
    cli()
    return
  }

  const source = fs.readFileSync(configPath, 'utf8')
  const rewrittenSource = rewriteDotRelativeImports(source)
  if (rewrittenSource == null) {
    cli()
    return
  }

  const shimPath = createShimPath(configPath)
  fs.writeFileSync(shimPath, rewrittenSource)

  const syncShim = () => {
    const latest = fs.readFileSync(configPath, 'utf8')
    fs.writeFileSync(shimPath, rewriteDotRelativeImports(latest) ?? latest)
  }

  const cleanup = () => {
    fs.rmSync(shimPath, { force: true })
  }
  process.on('exit', cleanup)
  process.on('SIGINT', () => {
    cleanup()
    process.exit(130)
  })
  process.on('SIGTERM', () => {
    cleanup()
    process.exit(143)
  })

  if (parsed.command === 'dev' && parsed.watch) {
    // 原配置变更时刷新临时副本，CLI 监听到副本变化会自动重启 dev server
    fs.watchFile(configPath, { interval: 400 }, () => {
      try {
        syncShim()
      }
      catch {
        // 原配置正在写入或已删除时忽略，等待下一次事件
      }
    })
  }

  process.stdout.write('[142vip/vuepress] 配置文件存在漏写 "./" 的相对路径导入，已自动生成兼容副本\n')
  patchArgv(parsed, shimPath)
  cli()
}

run()
