[API 参考](../../../index.md) / [@142vip/vitepress](../index.md) / resolveVipSocialLinks

# 函数: resolveVipSocialLinks()

> **resolveVipSocialLinks**(`input?`): `SocialLink`[]

定义于: [packages/vitepress/src/core/config.ts:183](https://github.com/142vip/core-x/blob/next/packages/vitepress/src/core/config.ts#L183)

合并默认社交链接与用户配置。
- 传数组：整表替换（完全自定义）
- 传对象：按 icon 名覆盖或追加（如仅补 `github` / `gitee` URL）

## 参数

| 参数 | 类型 |
| ------ | ------ |
| `input?` | `Partial`\<`Record`\<`"github"` \| `"npm"` \| `"gitee"` \| `"csdn"` \| `"bilibili"` \| `"juejin"`, `string`\>\> \| `SocialLink`[] |

## 返回

`SocialLink`[]
