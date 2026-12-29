import process from 'node:process'
import { defineBuildConfig } from 'unbuild'

// `pnpm dev`（unbuild --watch）不支持重新生成类型声明，关闭 clean 以保留上次完整构建的 d.ts
const isWatchMode = process.env.VIP_BUILD_WATCH === '1'

export default defineBuildConfig({
  entries: [
    'src/index',
    'src/client',
    'src/client-color-mode',
    'src/client-search',
    'src/client-theme',
    'src/theme-components/DateInfo',
    'src/theme-components/MobileActions',
    'src/theme-components/NavbarDropdown',
    'src/theme-components/NavScreenMenu',
    'src/theme-components/SidebarLinks',
    'src/theme-components/SidebarGroup',
  ],
  declaration: true,
  clean: !isWatchMode,
  // VuePress 生态由 dependencies 提供，构建产物仅包含本包封装逻辑
  externals: [
    '@142vip/open-source',
    '@142vip/vue',
    '@142vip/vue/constants',
    '@142vip/vue/vite',
    '@142vip/vue/utils',
    'markdown-it',
    'vue',
    'mermaid',
    'sass-embedded',
    /^@vuepress\//,
    /^vuepress/,
  ],
  rollup: {
    emitCJS: true,
    inlineDependencies: true,
  },
})
