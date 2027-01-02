import { describe, expect, it, jest } from '@jest/globals'
import { defineVipTypedocConfig, defineVipVitepressConfig, enableVipFooter, getVipBrandCdnUrl, getVipThemeConfig, getVipTypedocDefaultConfig, renderVipInlineMarkdown, resolveVipSocialLinks, toVipFooterComponentProps, zhLocalSearch } from '../src'
import { getStarHistorySvgUrl } from '../src/components/utils/star-history'
import { createVipMermaidConfig, parseVipMermaidFenceInfo, resolveVipMermaidTheme } from '../src/core/mermaid-theme'
import { resolveWorkspacePackageMaps } from '../src/workspace'

// Jest 在 CommonJS 环境运行，构建时间插件依赖的 import.meta 由 demo 的实际构建验证。
jest.mock('@142vip/vue/vite', () => ({}))

describe('卡片和项目说明', () => {
  it('渲染行内代码和强调，卡片自身可点击时不嵌套链接', () => {
    const text = '用 `pnpm` [**安装**](./start)'
    expect(renderVipInlineMarkdown(text)).toBe('用 <code>pnpm</code> <a href="./start"><strong>安装</strong></a>')
    expect(renderVipInlineMarkdown(text, false)).toBe('用 <code>pnpm</code> <strong>安装</strong>')
  })

  it('不执行 HTML，不加载图片或生成脚本链接', () => {
    const html = renderVipInlineMarkdown('<b>说明</b> ![图](./logo.png) [链接](javascript:alert(1))')
    expect(html).toContain('&lt;b&gt;说明&lt;/b&gt;')
    expect(html).not.toMatch(/<img|href="javascript:/)
  })
})

describe('站点默认值', () => {
  it('普通站点不添加品牌资源，保留原生页脚与本地搜索', () => {
    const themeConfig = { footer: { message: 'Notes' }, search: zhLocalSearch }
    const config = defineVipVitepressConfig({ themeConfig }, { brand: false })
    expect(config.head).toBeUndefined()
    expect(config.themeConfig).toMatchObject({ ...themeConfig, vipFooter: false })
    expect(config.themeConfig?.socialLinks).toBeUndefined()
    expect(config.themeConfig?.logo).toBeUndefined()
    expect(themeConfig).not.toHaveProperty('vipFooter')
  })

  it('页脚时间沿用页面提交时间，允许站点覆盖默认文案', () => {
    for (const brand of [true, false]) {
      const config = defineVipVitepressConfig({ lastUpdated: true }, { brand })
      expect(config.themeConfig?.lastUpdated).toMatchObject({
        text: '最近更新',
        formatOptions: { forceLocale: true, hourCycle: 'h23', minute: '2-digit' },
      })
    }
    const custom = { text: '修订时间', formatOptions: { timeZone: 'UTC' } }
    expect(getVipThemeConfig({ lastUpdated: custom }).lastUpdated).toEqual(custom)
  })

  it('普通站点可单独启用色盘，保留已有 head、行号开关和复制文案', () => {
    const config = defineVipVitepressConfig({
      head: [['meta', { name: 'author', content: '编辑部' }]],
      themeConfig: { themeColor: true },
      markdown: { lineNumbers: false, codeCopyButtonTitle: '复制示例' },
    }, { brand: false })
    expect(config.themeConfig).toMatchObject({ themeColor: true, vipFooter: false })
    expect(config.head?.[0]?.[0]).toBe('meta')
    expect(config.head?.[1]?.[2]).toContain('VITEPRESS_THEME_COLOR')
    expect(config.markdown).toMatchObject({ lineNumbers: false, codeCopyButtonTitle: '复制示例' })
  })

  it('保留用户图标、社交链接及品牌页脚选项', () => {
    const config = defineVipVitepressConfig({
      head: [['link', { rel: 'icon', href: '/mark.svg' }]],
      themeConfig: getVipThemeConfig({ socialLinks: [], ...enableVipFooter({ showBackTop: true }) }),
    })
    expect(config.head).toEqual([['link', { rel: 'icon', href: '/mark.svg' }]])
    expect(config.themeConfig).toMatchObject({ socialLinks: [], footer: false, vipFooter: { showBackTop: true } })
    expect(getVipThemeConfig({ footer: { message: 'Notes' } }).vipFooter).toBe(false)
    expect(getVipThemeConfig().logo).toBeTruthy()
  })

  it('仅启用页脚或回顶时，才从共享组件的依赖链预构建所需包', () => {
    for (const themeConfig of [undefined, getVipThemeConfig(), { vipFooter: false as const, backTop: true }]) {
      const config = defineVipVitepressConfig({ themeConfig })
      expect(config.vite?.optimizeDeps?.include).toEqual(expect.arrayContaining([
        '@142vip/vitepress/theme',
        '@142vip/vitepress > @142vip/vue/constants',
        '@142vip/vitepress > element-plus/es/components/space/index.mjs',
        '@142vip/vitepress > @142vip/vue > @142vip/open-source',
        '@142vip/vitepress > @142vip/vue > element-plus',
        '@142vip/vitepress > @142vip/vue > @element-plus/icons-vue',
      ]))
    }
    expect(defineVipVitepressConfig({}, { brand: false }).vite?.optimizeDeps).toBeUndefined()
    const themeConfig = getVipThemeConfig({ footer: { message: 'Notes' } })
    expect(defineVipVitepressConfig({ themeConfig }).vite?.optimizeDeps).toBeUndefined()
  })

  it('尊重站点显式的预构建、排除和禁用配置，不修改原数组', () => {
    const themeConfig = getVipThemeConfig()
    const include = ['custom', 'element-plus', '@142vip/vitepress/theme']
    const exclude = ['@element-plus/icons-vue']
    const vite = { resolve: { dedupe: ['vue'] }, optimizeDeps: { include, exclude } }
    const config = defineVipVitepressConfig({ themeConfig, vite }, { mermaid: true })
    expect(config.vite?.resolve).toEqual(vite.resolve)
    const optimized = config.vite?.optimizeDeps?.include ?? []
    expect(optimized).toEqual(expect.arrayContaining([
      ...include,
      '@142vip/vitepress > @142vip/vue > @142vip/open-source',
      'mermaid',
      '@braintree/sanitize-url',
      'copy-to-clipboard',
    ]))
    expect(optimized).not.toContain('@142vip/vitepress > @142vip/vue > @element-plus/icons-vue')
    expect(optimized).not.toContain('@142vip/vitepress > @142vip/vue > element-plus')
    expect(optimized).not.toContain('@142vip/vitepress > mermaid')
    expect(optimized).not.toContain('@142vip/vitepress > copy-to-clipboard')
    expect(config.vite?.optimizeDeps?.exclude).toEqual(exclude)
    expect(include).toHaveLength(3)

    for (const optimizeDeps of [{ noDiscovery: true }, { disabled: true }, { disabled: 'dev' as const }]) {
      expect(defineVipVitepressConfig({ themeConfig, vite: { optimizeDeps } }, { mermaid: true }).vite?.optimizeDeps).toEqual(optimizeDeps)
    }
  })

  it('同时启用图表和页脚时不重新引入被排除的包和子路径', () => {
    const exclude = ['mermaid', 'element-plus', 'copy-to-clipboard']
    const config = defineVipVitepressConfig({ vite: { optimizeDeps: { exclude } } }, { mermaid: true })
    const include = config.vite?.optimizeDeps?.include ?? []
    expect(include).toContain('@braintree/sanitize-url')
    expect(include.some(entry => /(?:^|> )(?:mermaid|element-plus|copy-to-clipboard)(?:\/|$)/.test(entry))).toBe(false)
  })

  it('不覆盖用户的代码主题、分包、SSR 和预构建配置', () => {
    const manualChunks = () => 'custom'
    const build = { rollupOptions: { output: { manualChunks } } }
    const config = defineVipVitepressConfig({
      markdown: { theme: 'github-light' },
      vite: { build, ssr: { noExternal: ['custom', 'mark.js'] }, optimizeDeps: { include: ['mermaid'] } },
    }, { mermaid: true })
    expect(config.markdown?.theme).toBe('github-light')
    expect(config.vite?.build).toEqual(build)
    expect(config.vite?.ssr?.noExternal).toEqual(['custom', 'mark.js', '@142vip/vue', '@142vip/cdn', '@142vip/vitepress'])
    expect(config.vite?.optimizeDeps?.include?.filter(name => name === 'mermaid')).toHaveLength(1)
    expect(defineVipVitepressConfig().vite?.build).toBeUndefined()
    expect(defineVipVitepressConfig({ vite: { ssr: { noExternal: true } } }).vite?.ssr?.noExternal).toBe(true)
  })
})

describe('品牌资源和文档工具', () => {
  it('统一资源前缀，指定社交账号不覆盖其他平台', () => {
    const logo = getVipBrandCdnUrl('svg/vip-logo.svg')
    expect(getVipBrandCdnUrl('/media/svg/vip-logo.svg')).toBe(logo)
    const github = 'https://github.com/example'
    const links = resolveVipSocialLinks({ github })
    expect(links).toContainEqual({ icon: 'github', link: github })
    expect(links.filter(item => item.icon !== 'github')).toEqual(resolveVipSocialLinks().filter(item => item.icon !== 'github'))
    expect(resolveVipSocialLinks([])).toEqual([])
  })

  it('品牌页脚使用公众号署名，不透传回顶按钮参数', () => {
    expect(toVipFooterComponentProps({
      showBackTop: true,
      labels: { backTop: '顶部' },
      pkgName: 'docs',
    })).toEqual({
      variant: 'admin',
      pkgName: 'docs',
      labels: { copyright: 'All Rights Reserved © 2015 - {year}. 微信公众号：储凡' },
    })
    const labels = { copyright: '© {year} 示例站', contact: '联系团队' }
    expect(toVipFooterComponentProps({ labels }).labels).toEqual(labels)
  })

  it('趋势图只传公开仓库名、坐标轴和深色主题', () => {
    const url = new URL(getStarHistorySvgUrl(['Org/Repo'], true))
    expect(Object.fromEntries(url.searchParams)).toEqual({ repos: 'org/repo', type: 'Date', theme: 'dark' })
  })

  it('TypeDoc 覆盖输出路径而不修改默认配置', () => {
    const config = defineVipTypedocConfig({ out: 'docs/api', lang: 'en' })
    expect(config).toMatchObject({ out: 'docs/api', lang: 'en', readme: 'none' })
    expect(getVipTypedocDefaultConfig().lang).toBe('zh')
  })
})

describe('Mermaid 与工作区', () => {
  it('明暗切换不改变布局，象限图的标签与数据点留有间距', () => {
    const light = createVipMermaidConfig()
    const dark = createVipMermaidConfig('dark')
    expect(light.layout).toBe('dagre')
    expect(dark.layout).toBe(light.layout)
    expect(dark.flowchart).toEqual(light.flowchart)
    expect(dark.quadrantChart).toEqual(light.quadrantChart)
    const { pointRadius = 0, pointTextPadding = 0 } = light.quadrantChart ?? {}
    expect(pointTextPadding).toBeGreaterThan(pointRadius)
  })

  it('识别围栏别名，忽略无效主题，深色优先', () => {
    expect(parseVipMermaidFenceInfo('mmd theme=forest')).toEqual({ isMermaid: true, theme: 'forest' })
    expect(parseVipMermaidFenceInfo('mermaid theme=invalid')).toEqual({ isMermaid: true })
    expect(parseVipMermaidFenceInfo('ts')).toEqual({ isMermaid: false })
    expect(resolveVipMermaidTheme(true, 'forest')).toBe('dark')
    expect(resolveVipMermaidTheme(false, 'forest')).toBe('forest')
  })

  it('按子目录索引两个工作区，兼容默认导出和裸清单', () => {
    const pkg = { name: '@site/docs', version: '1', description: 'Docs' }
    const result = resolveWorkspacePackageMaps(
      { '../packages/docs/package.json': { default: pkg }, '../other/package.json': pkg },
      { '../apps/docs/package.json': { name: 'demo' } },
    )
    expect(result.packagesByDir).toEqual({ docs: pkg })
    expect(result.appsByDir.docs.name).toBe('demo')
  })

  it('识别 Windows 下的数据加载器路径，跳过嵌套清单', () => {
    const result = resolveWorkspacePackageMaps({}, {
      'C:\\repo\\apps\\admin\\package.json': { default: { name: 'vip-admin' } },
      'C:\\repo\\apps\\admin\\dist\\package.json': { name: 'dist' },
    })
    expect(result.appsByDir).toEqual({ admin: { name: 'vip-admin' } })
  })
})
