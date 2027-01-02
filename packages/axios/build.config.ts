import { copyFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { defineBuildConfig } from 'unbuild'

export default defineBuildConfig({
  entries: [
    'src/index',
  ],
  declaration: true,
  clean: true,
  hooks: {
    'build:done': ({ options }) => {
      // 内联依赖的许可随产物发布，升级依赖时直接取安装版本的原文。
      const entry = createRequire(import.meta.url).resolve('p-throttle')
      copyFileSync(join(dirname(entry), 'license'), join(options.outDir, 'LICENSE.p-throttle'))
    },
  },
  rollup: {
    emitCJS: true,
    // p-throttle 只有 ESM 入口，构建时内联，避免下游 CommonJS 直接 require 它。
    inlineDependencies: true,
  },
})
