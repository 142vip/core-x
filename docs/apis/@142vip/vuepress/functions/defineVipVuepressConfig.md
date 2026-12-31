[API 参考](../../../index.md) / [@142vip/vuepress](../index.md) / defineVipVuepressConfig

# 函数: defineVipVuepressConfig()

> **defineVipVuepressConfig**(`config`, `options?`): `UserConfig`

定义于: [packages/vuepress/src/config.ts:40](https://github.com/142vip/core-x/blob/next/packages/vuepress/src/config.ts#L40)

在原 config 上补全默认项后返回新对象（不修改入参）。

默认：
- `locales` / `lang` → 见 [resolveVipVuepressLocales](resolveVipVuepressLocales.md)（可用户自定义，不覆盖已有字段）
- `theme` → 未传时补 [getVipHopeTheme](getVipHopeTheme.md)（内置客户端修复与 `.vuepress` 页面能力随主题生效）
- `bundler` → Vite
- `shouldPrefetch: false`
- `markdown.assets.aliasSupport` → `@-prefix`（未显式配置时），避免相对图片路径被当作别名解析失败
- 站点 favicon 由主题的 `favicon` 注入（默认 `/favicon.ico`），不在 `head` 中重复写 link

可选第二参数 `appBuildLog`：注入 `buildTime` meta + 客户端 `setupVipAppBuildLog`
（客户端从 `@142vip/vue/utils` 导入，避免 SSR 拉主入口 constants 中的 `.jpg`）。

## 参数

| 参数 | 类型 |
| ------ | ------ |
| `config` | `UserConfig` |
| `options?` | [`DefineVipVuepressConfigOptions`](../interfaces/DefineVipVuepressConfigOptions.md) |

## 返回

`UserConfig`
