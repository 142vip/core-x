[API 参考](../../../index.md) / [@142vip/fairy-cli](../index.md) / formatPnpmInstallPreview

# 函数: formatPnpmInstallPreview()

> **formatPnpmInstallPreview**(`registry`, `force?`, `extra?`, `ignoreScripts?`): `string`

定义于: [fairy-cli/src/utils/install.util.ts:130](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/utils/install.util.ts#L130)

dry-run：`fa i` 的 pnpm 命令摘要（与 `VipNpm.installByPnpm` lock 策略一致）

## 参数

| 参数 | 类型 |
| ------ | ------ |
| `registry` | `string` |
| `force?` | `boolean` |
| `extra?` | `string` |
| `ignoreScripts?` | `boolean` |

## 返回

`string`
