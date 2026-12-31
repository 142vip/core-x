import { existsSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { getVipTypedocDefaultConfig } from '@142vip/vitepress'

export const repoRoot = path.resolve(import.meta.dirname, '..')
const packages = path.join(repoRoot, 'packages')
const defaults = getVipTypedocDefaultConfig()

// 只收录有公开 TS 入口的模块。脚手架模板和直接发布 JS 的插件由 README 说明。
export const defaultTypedocConfig = {
  name: 'API 参考',
  entryPointStrategy: 'packages',
  entryPoints: readdirSync(packages)
    .filter(name => !name.startsWith('_'))
    .map(name => path.join(packages, name))
    .filter(dir => existsSync(path.join(dir, 'src/index.ts')))
    .sort(),
  packageOptions: {
    ...defaults.packageOptions,
    // 包模式逐包解析；只在顶层排除外部声明不会影响子项目。
    excludeExternals: true,
    gitRevision: 'next',
  },
  locales: {
    zh: {
      ...defaults.locales.zh,
      // 构造函数的引用固定为 #constructor，标题也使用源码里的名称。
      kind_constructor: 'constructor',
      theme_type: '类型',
      theme_description: '说明',
      theme_default_type: '默认类型',
      theme_default_value: '默认值',
      theme_extends: '继承',
      theme_extended_by: '派生类型',
      theme_re_exports: '重新导出',
      theme_union_members: '联合类型成员',
    },
  },
}
