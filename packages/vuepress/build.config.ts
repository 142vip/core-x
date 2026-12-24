import { defineBuildConfig } from 'unbuild'

export default defineBuildConfig({
  entries: [
    'src/index',
    'src/client',
    'src/client-color-mode',
    'src/client-search',
  ],
  declaration: true,
  clean: true,
  // VuePress 生态由 dependencies 提供，构建产物仅包含本包封装逻辑
  externals: [
    '@142vip/open-source',
    '@142vip/vue',
    '@142vip/vue/vite',
    '@142vip/vue/utils',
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
