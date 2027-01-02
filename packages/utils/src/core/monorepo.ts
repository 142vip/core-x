import type { PackageJSONWithPath } from './package-json'
import { join, relative } from 'node:path'
import { VipNodeJS } from './nodejs'
import { VipNpm } from './npm'
import { VipPackageJSON } from './package-json'

/** 单包仓库：用根 package.json 构造与 `pnpm ls --json` 一致的结构 */
function getRootPackageJSONWithPath(): PackageJSONWithPath[] {
  if (!VipNodeJS.existPath('package.json')) {
    return []
  }
  const manifest = VipPackageJSON.getPackageJSON<PackageJSONWithPath>()
  return [{
    name: manifest.name,
    version: manifest.version ?? '',
    private: Boolean(manifest.private),
    path: VipNodeJS.getProcessCwd(),
  }]
}

/**
 * 从仓库根目录获取清单的相对路径。由 pnpm 展开工作区通配符并应用排除规则。
 */
function getPackageJSONPathList(): string[] {
  const paths = new Set<string>()
  if (VipNodeJS.existPath('package.json'))
    paths.add('package.json')

  if (VipNodeJS.existPath('pnpm-workspace.yaml')) {
    const root = VipNodeJS.getProcessCwd()
    for (const pkg of getReleasePkgJSON('./**', { rootFallback: false })) {
      if (pkg.path && pkg.path !== root)
        paths.add(join(relative(root, pkg.path), 'package.json'))
    }
  }
  return [...paths]
}

export interface VipMonorepoPkgQueryOptions {
  /**
   * 单包仓且 `pnpm ls` 无命中时是否回退根 `package.json`。
   * `fa release` 等默认 `true`；`fa commit` scope 扫描为 `false`，避免把根包名误并入白名单。
   */
  rootFallback?: boolean
}

/**
 * 获取发布的包名
 * 参考：
 * - pnpm 命令： https://pnpm.io/cli/list
 * - filter参数： https://pnpm.io/filtering
 */
function getReleasePkgJSON(
  filter?: string | string[],
  options?: VipMonorepoPkgQueryOptions,
): PackageJSONWithPath[] {
  if (filter == null || filter.length === 0)
    return []

  const filters = Array.isArray(filter) ? filter : [filter]
  const args = filters.map(value => `--filter "${value}"`).join(' ')
  const command = `pnpm ls --json --only-projects ${args} --depth -1`
  const packages = VipNpm.getPackageJSONByPnpm(command)
  if (packages.length > 0) {
    return packages
  }
  const allowRootFallback = options?.rootFallback !== false
  // filter 未命中且 cwd 下无 pnpm-workspace.yaml：单包文档站等，回退根 package.json（`fa release --vip` 等）
  if (allowRootFallback && !VipNodeJS.existPath('pnpm-workspace.yaml')) {
    return getRootPackageJSONWithPath()
  }
  return []
}

/**
 * 获取某个包的PkgJSON信息
 */
function getPkgJSONPath(
  pkgName: string,
  filter?: string | string[],
  options?: VipMonorepoPkgQueryOptions,
): PackageJSONWithPath | undefined {
  const pkgJSON = getReleasePkgJSON(filter, options)

  return pkgJSON.find(pkg => pkg.name === pkgName)
}

/**
 * 获取所有包名
 * - 仅仅支持pnpm
 * 参考命令：`pnpm ls --json --only-projects ${filter} --depth -1`
 */
function getPkgNames(filter?: string | string[], options?: VipMonorepoPkgQueryOptions): string[] {
  return getReleasePkgJSON(filter, options).map(pkg => pkg.name)
}

export const VipMonorepo = {
  getPackageJSONPathList,
  getPkgNames,
  getReleasePkgJSON,
  getPkgJSONPath,
}
