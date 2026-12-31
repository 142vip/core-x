[API 参考](../../../index.md) / [@142vip/vuepress](../index.md) / createVipThemeEnhancePlugin

# 函数: createVipThemeEnhancePlugin()

> **createVipThemeEnhancePlugin**(`flags`, `dockOptions?`, `business?`, `brand?`): `PluginObject`

定义于: [packages/vuepress/src/plugins/plugin-theme-enhance.ts:121](https://github.com/142vip/core-x/blob/next/packages/vuepress/src/plugins/plugin-theme-enhance.ts#L121)

注册主题视觉增强的客户端配置。

样式随入口 CSS 加载，客户端只按开关注册交互组件，避免水合前后布局跳变。
`dockOptions` 为 `null` 时表示关闭右下角 Dock。
由 [getVipHopeTheme](getVipHopeTheme.md) 随主题对象注册，无需使用方手动配置。

## 参数

| 参数 | 类型 | 默认值 |
| ------ | ------ | ------ |
| `flags` | [`VipVuepressThemeEnhanceFlags`](../interfaces/VipVuepressThemeEnhanceFlags.md) | `undefined` |
| `dockOptions` | `ResolvedVipDockOptions` \| `null` | `null` |
| `business` | [`VipBusinessOptions`](../interfaces/VipBusinessOptions.md) | `{}` |
| `brand` | `boolean` | `true` |

## 返回

`PluginObject`
