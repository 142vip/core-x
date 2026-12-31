import type { VipAppBuildTimeResult } from '@142vip/vue/vite'
import type { Bundler } from '@vuepress/core'
import { createRequire } from 'node:module'
import path from 'node:path'
import viteBundler from '@vuepress/bundler-vite'

const require = createRequire(import.meta.url)

/** 解析本包 dependencies 中的模块目录，供 Vite alias 使用。 */
function resolveBundledPackage(name: string): string {
  return path.dirname(require.resolve(`${name}/package.json`))
}

/** 与 vuepress-theme-hope 对齐的 @vueuse 版本，避免 monorepo 被其他栈 hoist 到旧版。 */
const bundledVueUseAlias = {
  '@vueuse/core': resolveBundledPackage('@vueuse/core'),
  '@vueuse/shared': resolveBundledPackage('@vueuse/shared'),
} as const

/**
 * SSR 须内联打包的模块列表：
 * - `@142vip/vue`、`@142vip/cdn`：避免 Node 直接加载 `.jpg`（`ERR_UNKNOWN_FILE_EXTENSION`）
 * - `@vuepress/*`、`vuepress-*`：VuePress 生态客户端配置/主题插件依赖的辅助包常含 CSS 或
 *   `@internal/*` 虚拟模块（如 `@vuepress/search-helper`、`@vuepress/theme-helper`），
 *   被外置后 Node 无法直接加载
 * - `vue-router`：@vuepress/client rc.33 依赖 `vue-router/experimental`，须从其自身依赖
 *   上下文解析，避免 Node 外置时命中工作区其它旧版本
 * - `@vue/devtools-*`：同理，@vuepress/client rc.33 依赖 devtools 8.x，外置后会从产物目录
 *   解析到工作区被 hoist 的旧版本（7.x 在 Node 下无 `localStorage` 直接报错）
 */
export const VIP_VUEPRESS_SSR_NO_EXTERNAL_PACKAGES: (string | RegExp)[] = [
  '@142vip/vue',
  '@142vip/cdn',
  /^@vuepress\//,
  /^vuepress(?:-|$)/,
  'vue-router',
  '@vue/devtools-api',
  '@vue/devtools-kit',
]

export interface VuepressViteBundlerOptions {
  /** `createVipAppBuildTime` 返回值；传入时注入 `BUILD_TIME` / `VIP_APP_VERSION` */
  appBuild?: VipAppBuildTimeResult | null
}

/** 默认 Vite bundler：大 chunk 阈值 + 锁定 `@vueuse` 解析 + SSR 打包 `@142vip/cdn` 静态资源。 */
export function getVuepressDefaultViteBundler(options: VuepressViteBundlerOptions = {}): Bundler {
  const appBuild = options.appBuild ?? null

  return viteBundler({
    viteOptions: {
      ...(appBuild != null
        ? {
            define: appBuild.define,
          }
        : {}),
      plugins: [
        ...(appBuild == null ? [] : [appBuild.plugin]),
        {
          // SSR 产物放在站点临时目录。裸导入可能命中根目录的另一份 Vue，
          // 导致渲染器读取不到当前组件，VPIcon 和 GitChangelog 无法解析。
          name: 'vip-vuepress-ssr-vue',
          apply: 'build',
          enforce: 'pre',
          resolveId(id, _importer, options) {
            if (options.ssr && (id === 'vue' || id === 'vue/server-renderer')) {
              return { id: require.resolve(id), external: true }
            }
          },
        },
      ],
      build: {
        chunkSizeWarningLimit: 4096,
      },
      css: {
        preprocessorOptions: {
          scss: {
            // 上游 theme-hope / sass-palette 仍使用旧版 Sass if() 语法
            silenceDeprecations: ['if-function'],
          },
        },
      },
      resolve: {
        alias: bundledVueUseAlias,
      },
      ssr: {
        noExternal: [
          ...Object.keys(bundledVueUseAlias),
          ...VIP_VUEPRESS_SSR_NO_EXTERNAL_PACKAGES,
        ],
      },
    },
    vuePluginOptions: {},
  })
}
