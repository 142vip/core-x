[API 参考](../../../index.md) / [@142vip/vitepress](../index.md) / defaultVipThemeConfig

# 变量: defaultVipThemeConfig

> `const` **defaultVipThemeConfig**: `UserConfig`\<[`VipThemeConfig`](../type-aliases/VipThemeConfig.md)\>

定义于: [packages/vitepress/src/core/config.ts:247](https://github.com/142vip/core-x/blob/next/packages/vitepress/src/core/config.ts#L247)

站点级默认配置（`defineVipVitepressConfig` 自动合并）
- favicon：经 `mergeVipDefaultHead` 注入；`head` 已配置 `rel="icon"` 时不覆盖
- logo / socialLinks：经 `getVipThemeConfig` 注入；传入字段可覆盖
