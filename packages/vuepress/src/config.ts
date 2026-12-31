import type { UserConfig } from '@vuepress/cli'
import type { NavbarOptions, SidebarOptions } from 'vuepress-theme-hope'
import { createVipAppBuildTime } from '@142vip/vue/vite'
import { navbar, sidebar } from 'vuepress-theme-hope'
import { createVipAppBuildLogPlugin, getVuepressDefaultViteBundler } from './plugins'
import { getVipHopeTheme } from './theme'

export { VUEPRESS_DEFAULT_DOCS_DIR } from './constants'

/**
 * 用户配置
 */
export type VipVuepressUserConfig = UserConfig

export interface VipVuepressAppBuildLogOptions {
  version: string
  /** 默认当前构建时间 */
  buildTime?: string
}

export interface DefineVipVuepressConfigOptions {
  /** 浏览器控制台打印站点版本与更新时间 */
  appBuildLog?: VipVuepressAppBuildLogOptions
}

/**
 * 在原 config 上补全默认项后返回新对象（不修改入参）。
 *
 * 默认：
 * - `locales` / `lang` → 见 {@link resolveVipVuepressLocales}（可用户自定义，不覆盖已有字段）
 * - `theme` → 未传时补 {@link getVipHopeTheme}（内置客户端修复与 `.vuepress` 页面能力随主题生效）
 * - `bundler` → Vite
 * - `shouldPrefetch: false`
 * - `markdown.assets.aliasSupport` → `@-prefix`（未显式配置时），避免相对图片路径被当作别名解析失败
 * - 站点 favicon 由主题的 `favicon` 注入（默认 `/favicon.ico`），不在 `head` 中重复写 link
 *
 * 可选第二参数 `appBuildLog`：注入 `buildTime` meta + 客户端 `setupVipAppBuildLog`
 *（客户端从 `@142vip/vue/utils` 导入，避免 SSR 拉主入口 constants 中的 `.jpg`）。
 */
export function defineVipVuepressConfig(
  config: VipVuepressUserConfig,
  options?: DefineVipVuepressConfigOptions,
): VipVuepressUserConfig {
  // 单语言中文默认；用户自定义 locales 优先，不整表替换
  // https://theme-hope.vuejs.press/zh/config/i18n.html
  const locales = resolveVipVuepressLocales(config.locales)
  const lang = config.lang ?? 'zh-CN'

  const appBuild = options?.appBuildLog != null
    ? createVipAppBuildTime({
        version: options.appBuildLog.version,
        buildTime: options.appBuildLog.buildTime,
        pluginName: 'vip-vuepress-html-build-time',
      })
    : null

  const head = [...(config.head ?? [])]
  if (appBuild != null) {
    head.push(['meta', {
      name: 'buildTime',
      content: appBuild.buildTime,
    }])
  }

  const plugins = [...(config.plugins ?? [])]
  if (appBuild != null) {
    plugins.push(createVipAppBuildLogPlugin())
  }

  // VuePress 2.0.0-rc.33 起 markdown.assets.aliasSupport 默认为 true，`images/a.png` 这类相对路径会被当成别名，
  // 构建时按裸模块解析失败；默认按相对路径处理，同时保留 `@` 前缀别名写法
  const markdown = config.markdown ?? {}
  const resolvedMarkdown: NonNullable<VipVuepressUserConfig['markdown']> = markdown.assets === false
    ? markdown
    : {
        ...markdown,
        assets: {
          aliasSupport: '@-prefix',
          ...(markdown.assets ?? {}),
        },
      }

  return {
    ...config,
    lang,
    locales,
    // 未指定主题时默认使用包内继承主题，开箱即用
    theme: config.theme ?? getVipHopeTheme(),
    // 默认 vite 编译；可选注入构建时间 define
    bundler: config.bundler ?? getVuepressDefaultViteBundler({ appBuild }),
    ...(head.length > 0 ? { head } : {}),
    plugins,
    shouldPrefetch: config.shouldPrefetch ?? false,
    markdown: resolvedMarkdown,
  }
}

/**
 * 解析站点 `locales`：未传则默认 `'/' → zh-CN`；已传则保留用户路径与字段，
 * 仅当存在 `'/'` 且未写 `lang` 时补全 `lang: 'zh-CN'`（不新增路径、不覆盖已有值）。
 */
export function resolveVipVuepressLocales(
  locales: VipVuepressUserConfig['locales'],
): NonNullable<VipVuepressUserConfig['locales']> {
  if (locales == null) {
    return {
      '/': { lang: 'zh-CN' },
    }
  }

  const rootLocale = locales['/']
  if (rootLocale == null || rootLocale.lang != null) {
    return { ...locales }
  }

  return {
    ...locales,
    '/': {
      ...rootLocale,
      lang: 'zh-CN',
    },
  }
}

/**
 * 导航栏
 */
export function defineVipNavbarConfig(options: NavbarOptions): NavbarOptions {
  return navbar(options)
}

/**
 * 侧边栏
 */
export function defineVipSidebarConfig(options: SidebarOptions): SidebarOptions {
  return sidebar(options)
}
