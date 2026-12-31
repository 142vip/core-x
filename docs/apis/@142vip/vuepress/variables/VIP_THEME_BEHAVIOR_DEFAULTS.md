[API 参考](../../../index.md) / [@142vip/vuepress](../index.md) / VIP\_THEME\_BEHAVIOR\_DEFAULTS

# 变量: VIP\_THEME\_BEHAVIOR\_DEFAULTS

> `const` **VIP\_THEME\_BEHAVIOR\_DEFAULTS**: `ThemeBehaviorOptions`

定义于: [packages/vuepress/src/theme/compat.ts:14](https://github.com/142vip/core-x/blob/next/packages/vuepress/src/theme/compat.ts#L14)

本包对上游主题行为的默认值。

与上游默认值的差异：
- `custom: true`：启用 `@theme-hope` 别名与 `hope-custom` 条件导出，便于覆盖组件与布局
- `compact: false`：按 V2 标准配置加载，不再转换 v1 / v2-beta 废弃配置
- `checkVuePress: false`：包内已内置 vuepress，无需使用方单独声明
- `check: true`、`debug: false` 与上游默认一致，便于统一查看与调整
