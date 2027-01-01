import type { UserConfig } from 'vitepress'

type ViteConfig = NonNullable<UserConfig['vite']>
type ViteSsrNoExternal = NonNullable<NonNullable<ViteConfig['ssr']>['noExternal']>

/** 浏览器控制台输出版本 / 更新时间（构建期 `define` + HTML meta） */
export interface VipAppBuildLogOptions {
  version: string
}

/** Sass 现代 API（Vite 5.4+），消除 `legacy-js-api` 弃用告警 */
const VIP_SASS_MODERN_API = 'modern' as const

/**
 * 静态 import `@142vip/cdn` 的 svg/图片须走 Vite 资产管道打包进站点，
 * SSR 阶段不可让 Node 直接加载 `.svg`（`ERR_UNKNOWN_FILE_EXTENSION`）。
 * 本地搜索依赖 mark.js 的无扩展名导入，同样需要 Vite 解析。
 */
const VIP_SSR_NO_EXTERNAL_PACKAGES = ['@142vip/vue', '@142vip/cdn', 'mark.js'] as const

export interface MergeVipViteConfigOptions {
  /** 合并 Sass modern API（启用 Mermaid 等 SCSS 主题样式时使用） */
  sass?: boolean
  /** 品牌页脚和独立回顶按钮按需加载同一组组件。 */
  sharedComponents?: boolean
}

// 页脚首次挂载后再触发依赖优化，会让 ElImage 和页面短暂使用不同的 Vue 运行时。
// 沿组件的依赖链定位 peer，站点无需在根目录额外安装 Element Plus。
const VIP_COMPONENT_DEPS = [
  '@142vip/vitepress/theme',
  // 正文通过 components 入口加载联系作者时，也会解析同入口的 Markdown 和图表模块。
  '@142vip/vitepress > @142vip/vue/constants',
  '@142vip/vitepress > element-plus/es/components/image/index.mjs',
  '@142vip/vitepress > element-plus/es/components/link/index.mjs',
  '@142vip/vitepress > element-plus/es/components/space/index.mjs',
  '@142vip/vitepress > copy-to-clipboard',
  '@142vip/vitepress > markdown-it',
  '@142vip/vitepress > mermaid',
  '@142vip/vitepress > @142vip/vue > @142vip/open-source',
  '@142vip/vitepress > @142vip/vue > element-plus',
  '@142vip/vitepress > @142vip/vue > @element-plus/icons-vue',
] as const

/** 图表和主题组件共用站点的预构建策略，显式排除的包及其子路径不再追加。 */
export function mergeOptimizeDeps(vite: ViteConfig, entries: readonly string[]): ViteConfig {
  const deps = vite.optimizeDeps
  if (deps?.noDiscovery || deps?.disabled === true || deps?.disabled === 'dev')
    return vite

  const include = [...(deps?.include ?? [])]
  const exclude = deps?.exclude ?? []
  for (const entry of entries) {
    const id = entry.split(' > ').at(-1)!
    if (include.includes(entry) || include.includes(id))
      continue
    if (exclude.some(name => entry === name || id === name || id.startsWith(`${name}/`)))
      continue
    include.push(entry)
  }
  return { ...vite, optimizeDeps: { ...deps, include } }
}

function mergeSsrNoExternal(existing?: ViteSsrNoExternal): ViteSsrNoExternal {
  if (existing === true) {
    return true
  }

  const entries = existing == null ? [] : Array.isArray(existing) ? existing : [existing]
  return [...new Set([...entries, ...VIP_SSR_NO_EXTERNAL_PACKAGES])]
}

function mergeSassModernApi(vite: ViteConfig): ViteConfig {
  const userScss = vite.css?.preprocessorOptions?.scss
  const userSass = vite.css?.preprocessorOptions?.sass

  return {
    ...vite,
    css: {
      ...vite.css,
      preprocessorOptions: {
        ...vite.css?.preprocessorOptions,
        scss: {
          ...userScss,
          api: userScss?.api ?? VIP_SASS_MODERN_API,
        },
        sass: {
          ...userSass,
          api: userSass?.api ?? VIP_SASS_MODERN_API,
        },
      },
    },
  }
}

/**
 * 合并 `@142vip/vitepress` 站点的 Vite 增量配置（不覆盖用户已显式设置的项）。
 *
 * - 始终：`ssr.noExternal` 包含 `@142vip/vue`、`@142vip/cdn`，本地打包 cdn 静态资源
 * - `sharedComponents: true`：提前解析异步组件所用的依赖
 * - `sass: true`：为 scss/sass 预处理器启用 modern API
 */
export function mergeVipViteConfig(
  vite: UserConfig['vite'] = {},
  options: MergeVipViteConfigOptions = {},
): ViteConfig {
  const withSsr: ViteConfig = {
    ...vite,
    ssr: {
      ...vite?.ssr,
      noExternal: mergeSsrNoExternal(vite?.ssr?.noExternal),
    },
  }

  // 不强拆 Vue 与主题依赖，避免覆盖 VitePress 自己的分包并引入循环初始化。
  const merged = options.sharedComponents ? mergeOptimizeDeps(withSsr, VIP_COMPONENT_DEPS) : withSsr
  return options.sass ? mergeSassModernApi(merged) : merged
}
