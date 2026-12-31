[API 参考](../../../index.md) / [@142vip/utils](../index.md) / formatVipCliAlignedCommands

# 函数: formatVipCliAlignedCommands()

> **formatVipCliAlignedCommands**(`rows`, `options?`): `string`

定义于: [packages/utils/src/pkgs/cli-presentation.ts:53](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/cli-presentation.ts#L53)

子命令帮助列表：左列命令+别名对齐，右列说明对齐。

## 参数

| 参数 | 类型 |
| ------ | ------ |
| `rows` | [`VipCliCommandHelpRow`](../interfaces/VipCliCommandHelpRow.md)[] |
| `options?` | \{ `columnGap?`: `number`; `indent?`: `number`; \} |
| `options.columnGap?` | `number` |
| `options.indent?` | `number` |

## 返回

`string`
