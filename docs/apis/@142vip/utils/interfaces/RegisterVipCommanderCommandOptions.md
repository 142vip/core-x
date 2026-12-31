[API 参考](../../../index.md) / [@142vip/utils](../index.md) / RegisterVipCommanderCommandOptions

# 接口: RegisterVipCommanderCommandOptions\<TArgs\>

定义于: [packages/utils/src/pkgs/commander.ts:78](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/commander.ts#L78)

## 类型参数

| 类型参数 | 默认类型 |
| ------ | ------ |
| `TArgs` *extends* `unknown`[] | `unknown`[] |

## 属性

### action %{#action}%

> **action**: (...`args`) => `void` \| `Promise`\<`void`\>

定义于: [packages/utils/src/pkgs/commander.ts:81](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/commander.ts#L81)

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| ...`args` | `TArgs` |

#### 返回

`void` \| `Promise`\<`void`\>

***

### registerBusinessOptions %{#registerbusinessoptions}%

> **registerBusinessOptions**: (`command`) => `void`

定义于: [packages/utils/src/pkgs/commander.ts:80](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/commander.ts#L80)

注册业务参数（仅 `.option` / `.argument`，不含 action）

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `command` | [`VipCommander`](../classes/VipCommander.md) |

#### 返回

`void`
