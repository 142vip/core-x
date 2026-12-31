[API 参考](../../../index.md) / [@142vip/fairy-cli](../index.md) / applyFairyCommandDefaults

# 函数: applyFairyCommandDefaults()

> **applyFairyCommandDefaults**\<`T`\>(`command`, `args`, `config`, `keys`): `T`

定义于: [fairy-cli/src/config.ts:222](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/config.ts#L222)

[resolveFairyCommandDefaults](resolveFairyCommandDefaults.md) 的参数结果

## 类型参数

| 类型参数 |
| ------ |
| `T` *extends* `object` |

## 参数

| 参数 | 类型 |
| ------ | ------ |
| `command` | \{ `getOptionValueSource`: (`key`) => `string` \| `undefined`; \} |
| `command.getOptionValueSource` | (`key`) => `string` \| `undefined` |
| `args` | `T` |
| `config` | `Partial`\<`T`\> \| `undefined` |
| `keys` | readonly keyof `T` & `string`[] |

## 返回

`T`
