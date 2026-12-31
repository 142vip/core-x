[API 参考](../../../index.md) / [@142vip/fairy-cli](../index.md) / logDryRunSteps

# 函数: logDryRunSteps()

> **logDryRunSteps**(`command`, `steps`, `params?`): `void`

定义于: [fairy-cli/src/utils/dry-run.util.ts:10](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/utils/dry-run.util.ts#L10)

试运行：打印生效参数与将要执行的操作，不触发副作用。

## 参数

| 参数 | 类型 |
| ------ | ------ |
| `command` | `string` |
| `steps` | `string`[] |
| `params?` | readonly [`VipCliDryRunParam`](../../utils/interfaces/VipCliDryRunParam.md)[] |

## 返回

`void`
