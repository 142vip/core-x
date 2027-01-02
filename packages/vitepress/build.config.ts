import { defineBuildConfig } from 'unbuild'

export default defineBuildConfig({
  entries: [
    // 将共享组件编译到包内，消费端只需安装当前主题。
    {
      builder: 'mkdist',
      input: '../../shared/docs-theme',
      pattern: ['VipContactQr.vue', 'VipGithubPins.vue', 'VipSelect.vue', 'VipDiagram.vue', 'VipTable.vue', 'markdown-table.ts', 'code-tabs.ts', 'nav-menu.ts', 'theme-transition.ts', 'mermaid-*.ts'],
      outDir: 'dist/components',
      loaders: ['vue', 'js'],
    },
    {
      builder: 'mkdist',
      input: '../../shared/docs-theme',
      pattern: ['mermaid-engine.ts', 'markdown-table.ts'],
      outDir: 'dist/components',
      format: 'cjs',
      ext: 'cjs',
      loaders: ['js'],
    },
    // 参考：https://github.com/wobsoriano/vue-sfc-unbuild/blob/main/build.config.ts
    {
      builder: 'mkdist',
      input: './src',
      pattern: ['**/*.vue'],
      loaders: ['vue'],
    },
    {
      builder: 'mkdist',
      input: './src',
      pattern: ['**/*.ts'],
      format: 'cjs',
      ext: 'cjs',
      loaders: ['js'],
    },
    {
      builder: 'mkdist',
      input: './src',
      pattern: ['**/*.ts'],
      format: 'esm',
      loaders: ['js'],
    },
    {
      builder: 'mkdist',
      input: './src/theme',
      pattern: ['**/*.scss'],
      loaders: ['sass'],
    },
  ],
  declaration: true,
  clean: true,
  rollup: {
    emitCJS: true,
    inlineDependencies: true,
  },
  failOnWarn: false,
})
