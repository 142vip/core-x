import type { VipPackageJSON, VipProject } from '@142vip/vitepress'
import { OPEN_SOURCE_ADDRESS } from '@142vip/open-source'
import { resolveWorkspacePackageMaps } from '@142vip/vitepress/workspace'
import { defineLoader } from 'vitepress'
import skills from '../../../../../packages/agent-skills/package.json'
import vitepress from '../../../../../packages/vitepress/package.json'
import vuepress from '../../../../../packages/vuepress/package.json'
import demo from '../../../package.json'

export declare const data: VipProject[]

function toProject(path: string, pkg: VipPackageJSON): VipProject {
  const repo = OPEN_SOURCE_ADDRESS.GITHUB_REPO_CORE_X
  const files = `${repo}/blob/next/${path}`
  // 清单仅在构建端读取，浏览器只收到页面所需的公开字段。
  return {
    name: pkg.name,
    version: pkg.version,
    description: pkg.description,
    private: pkg.private,
    sourceCode: `${repo}/tree/next/${path}`,
    readme: `${files}/README.md`,
    changelog: `${files}/CHANGELOG.md`,
  }
}

export default defineLoader({
  load() {
    const { packagesByDir, appsByDir } = resolveWorkspacePackageMaps({
      'packages/vitepress/package.json': vitepress,
      'packages/vuepress/package.json': vuepress,
      'packages/agent-skills/package.json': skills,
    }, { 'apps/vitepress-demo/package.json': demo })

    return [
      ...Object.entries(packagesByDir).map(([dir, pkg]) => toProject(`packages/${dir}`, pkg)),
      ...Object.entries(appsByDir).map(([dir, pkg]) => toProject(`apps/${dir}`, pkg)),
    ]
  },
})
