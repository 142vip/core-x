[API 参考](../../../index.md) / [@142vip/vuepress](../index.md) / getVipHopeTheme

# 函数: getVipHopeTheme()

> **getVipHopeTheme**(`userConfig?`, `behavior?`): `ThemeObject`

定义于: [packages/vuepress/src/theme/index.ts:206](https://github.com/142vip/core-x/blob/next/packages/vuepress/src/theme/index.ts#L206)

创建本站使用的主题：继承上游主题，并注册本包新增的默认配置与客户端修复。

参考：https://theme-hope.vuejs.press/zh/guide/advanced/extend.html

默认行为沿用 `VIP_THEME_BEHAVIOR_DEFAULTS`（见 `./compat`），
与上游默认不同的主要是 `custom: true`、`compact: false`、`checkVuePress: false`。
需要过渡期兼容旧配置时，可显式传入 `{ compact: true }`。

## 参数

| 参数 | 类型 |
| ------ | ------ |
| `userConfig` | `ThemeOptions` |
| `behavior` | [`VipVuepressThemeBehaviorOptions`](../interfaces/VipVuepressThemeBehaviorOptions.md) |

## 返回

`ThemeObject`
