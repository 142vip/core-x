[API 参考](../../../index.md) / [@142vip/vuepress](../index.md) / VIP\_VUEPRESS\_SSR\_NO\_EXTERNAL\_PACKAGES

# 变量: VIP\_VUEPRESS\_SSR\_NO\_EXTERNAL\_PACKAGES

> `const` **VIP\_VUEPRESS\_SSR\_NO\_EXTERNAL\_PACKAGES**: (`string` \| `RegExp`)[]

定义于: [packages/vuepress/src/plugins/plugin-vite-bundler.ts:31](https://github.com/142vip/core-x/blob/next/packages/vuepress/src/plugins/plugin-vite-bundler.ts#L31)

SSR 须内联打包的模块列表：
- `@142vip/vue`、`@142vip/cdn`：避免 Node 直接加载 `.jpg`（`ERR_UNKNOWN_FILE_EXTENSION`）
- `@vuepress/*`、`vuepress-*`：VuePress 生态客户端配置/主题插件依赖的辅助包常含 CSS 或
  `@internal/*` 虚拟模块（如 `@vuepress/search-helper`、`@vuepress/theme-helper`），
  被外置后 Node 无法直接加载
- `vue-router`：@vuepress/client rc.33 依赖 `vue-router/experimental`，须从其自身依赖
  上下文解析，避免 Node 外置时命中工作区其它旧版本
- `@vue/devtools-*`：同理，@vuepress/client rc.33 依赖 devtools 8.x，外置后会从产物目录
  解析到工作区被 hoist 的旧版本（7.x 在 Node 下无 `localStorage` 直接报错）
