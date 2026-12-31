import path from 'node:path'
import { defineVipTypedocConfig } from '@142vip/vitepress'
import { defaultTypedocConfig, repoRoot } from './config.js'

export default defineVipTypedocConfig({
  ...defaultTypedocConfig,
  plugin: [path.join(repoRoot, '.typedoc/links.js')],
  customCss: path.join(repoRoot, '.typedoc/api.css'),
  favicon: path.join(repoRoot, 'public/core-x.svg'),
  out: path.join(repoRoot, 'dist/apis'),
})
