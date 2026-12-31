[API 参考](../../../index.md) / [@142vip/vuepress](../index.md) / VipVuepressViteBuildPluginOptions

# 接口: VipVuepressViteBuildPluginOptions

定义于: [packages/vuepress/src/plugins/plugin-vite-build.ts:5](https://github.com/142vip/core-x/blob/next/packages/vuepress/src/plugins/plugin-vite-build.ts#L5)

## 属性

### chunkSizeWarningLimit? %{#chunksizewarninglimit}%

> `optional` **chunkSizeWarningLimit?**: `number`

定义于: [packages/vuepress/src/plugins/plugin-vite-build.ts:10](https://github.com/142vip/core-x/blob/next/packages/vuepress/src/plugins/plugin-vite-build.ts#L10)

Vite `build.chunkSizeWarningLimit`（KB）。
theme-hope 会通过 `extendsBundlerOptions` 设为 1024，文档站含 md-enhance / mermaid 等依赖时单 chunk 可达 4MB+。
