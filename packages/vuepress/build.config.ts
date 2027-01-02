import process from 'node:process'
import { defineBuildConfig } from 'unbuild'

// `pnpm dev`（unbuild --watch）不支持重新生成类型声明，关闭 clean 以保留上次完整构建的 d.ts
const isWatchMode = process.env.VIP_BUILD_WATCH === '1'

export default defineBuildConfig({
  entries: [
    // 将共享组件编译到包内，消费端只需安装当前主题。
    {
      builder: 'mkdist',
      input: '../../shared/docs-theme',
      pattern: ['VipContactQr.vue', 'VipGithubPins.vue', 'VipSelect.vue', 'VipDiagram.vue', 'VipTable.vue', 'markdown-table.ts', 'mermaid-*.ts'],
      outDir: 'dist/components',
      loaders: ['vue', 'js'],
    },
    {
      builder: 'mkdist',
      input: 'src/components',
      pattern: ['Mermaid.vue'],
      outDir: 'dist/components',
      loaders: ['vue'],
    },
    'src/index',
    'src/client',
    'src/client-color-mode',
    'src/client-search',
    'src/client-theme',
    'src/theme-components/BlogInfoList',
    'src/theme-components/BlogTimeline',
    'src/theme-components/DateInfo',
    'src/theme-components/GitChangelog',
    'src/theme-components/GitContributors',
    'src/theme-components/MobileActions',
    'src/theme-components/NavbarDropdown',
    'src/theme-components/NavbarLinks',
    'src/theme-components/NavScreenLinks',
    'src/theme-components/NavScreenMenu',
    'src/theme-components/PageMeta',
    'src/theme-components/SidebarLinks',
    'src/theme-components/SidebarGroup',
  ],
  declaration: true,
  clean: !isWatchMode,
  // VuePress 生态由 dependencies 提供，构建产物仅包含本包封装逻辑
  externals: [
    '../components/VipContactQr.vue',
    './components/VipGithubPins.vue',
    './components/VipSelect.vue',
    './components/VipTable.vue',
    '@142vip/open-source',
    '@142vip/utils/icons',
    '@142vip/vue',
    '@142vip/vue/constants',
    '@142vip/vue/vite',
    '@142vip/vue/utils',
    'markdown-it',
    'vue',
    'mermaid',
    'sass-embedded',
    /^@theme-hope\//,
    /^@vuepress\//,
    /^vuepress/,
  ],
  rollup: {
    emitCJS: true,
    inlineDependencies: true,
  },
})
