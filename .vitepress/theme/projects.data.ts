import type { VipHomeTableConfig, VipPackageJSON } from '@142vip/vitepress'
import { OPEN_SOURCE_ADDRESS } from '@142vip/open-source'
import { VipJSON, VipNodeJS } from '@142vip/utils'
import { resolveWorkspacePackageMaps } from '@142vip/vitepress/workspace'
import { defineLoader } from 'vitepress'
import { projectIcon } from '../icons'
import { workspaceProjects } from '../sidebar'

export declare const data: VipHomeTableConfig[]

// 把文件读取留在构建端。前端只接收表格字段，不携带脚本、依赖和维护者信息。
export default defineLoader({
  watch: workspaceProjects.map(({ path }) => `../../${path}/package.json`),
  load(files): VipHomeTableConfig[] {
    const packages: Record<string, VipPackageJSON> = {}
    const apps: Record<string, VipPackageJSON> = {}
    for (const file of files) {
      // 构建时可能返回相对路径，不能只匹配以斜杠开头的 /apps/。
      const manifests = /(?:^|\/)apps\/[^/]+\/package\.json$/.test(file) ? apps : packages
      manifests[file] = VipJSON.parse<VipPackageJSON>(VipNodeJS.readFileToStrByUTF8(file), {})
    }
    const { packagesByDir, appsByDir } = resolveWorkspacePackageMaps(packages, apps)

    const examples: VipHomeTableConfig = { title: '示例项目', data: [] }
    const projects: VipHomeTableConfig = { title: '开源模块', data: [] }
    for (const { demo, dir, path, changelog } of workspaceProjects) {
      const pkg = demo ? appsByDir[dir] : packagesByDir[dir]
      if (!pkg)
        throw new Error(`侧栏项目缺少清单：${path}/package.json`)

      const table = demo ? examples : projects
      table.data.push({
        icon: projectIcon(dir),
        name: pkg.name,
        version: pkg.version,
        description: pkg.description,
        private: demo || pkg.private,
        changelog: `.${changelog.replace(/\.md$/, '.html')}`,
        readme: `./${path}/`,
        sourceCode: `${OPEN_SOURCE_ADDRESS.GITHUB_REPO_CORE_X}/tree/next/${path}/`,
      })
    }
    return [examples, projects]
  },
})
