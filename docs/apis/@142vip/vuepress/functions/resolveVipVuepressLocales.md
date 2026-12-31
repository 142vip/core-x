[API 参考](../../../index.md) / [@142vip/vuepress](../index.md) / resolveVipVuepressLocales

# 函数: resolveVipVuepressLocales()

> **resolveVipVuepressLocales**(`locales`): `NonNullable`\<[`VipVuepressUserConfig`](../type-aliases/VipVuepressUserConfig.md)\[`"locales"`\]\>

定义于: [packages/vuepress/src/config.ts:102](https://github.com/142vip/core-x/blob/next/packages/vuepress/src/config.ts#L102)

解析站点 `locales`：未传则默认 `'/' → zh-CN`；已传则保留用户路径与字段，
仅当存在 `'/'` 且未写 `lang` 时补全 `lang: 'zh-CN'`（不新增路径、不覆盖已有值）。

## 参数

| 参数 | 类型 |
| ------ | ------ |
| `locales` | `SiteLocaleConfig` \| `undefined` |

## 返回

`NonNullable`\<[`VipVuepressUserConfig`](../type-aliases/VipVuepressUserConfig.md)\[`"locales"`\]\>
