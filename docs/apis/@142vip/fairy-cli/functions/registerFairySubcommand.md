[API 参考](../../../index.md) / [@142vip/fairy-cli](../index.md) / registerFairySubcommand

# 函数: registerFairySubcommand()

> **registerFairySubcommand**\<`TArgs`\>(`program`, `commandKey`, `action`, `setup?`): `void`

定义于: [fairy-cli/src/utils/command.util.ts:38](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/utils/command.util.ts#L38)

fairy-cli 子命令标准注册：业务参数 → dry-run / vip / trace → action

## 类型参数

| 类型参数 |
| ------ |
| `TArgs` *extends* `unknown`[] |

## 参数

| 参数 | 类型 |
| ------ | ------ |
| `program` | [`VipPackageCliCommander`](../../utils/classes/VipPackageCliCommander.md) |
| `commandKey` | [`CommandEnum`](../enumerations/CommandEnum.md) |
| `action` | (...`args`) => `void` \| `Promise`\<`void`\> |
| `setup?` | (`command`) => `void` |

## 返回

`void`
