[API 参考](../../../index.md) / [@142vip/fairy-cli](../index.md) / releasePackage

# 函数: releasePackage()

> **releasePackage**(`pkg?`, `options?`): `Promise`\<`void`\>

定义于: [fairy-cli/src/utils/pkg.util.ts:165](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/utils/pkg.util.ts#L165)

Monorepo 发版编排入口：升版本 → CHANGELOG → git commit / tag → push。
`dryRun` 时仅走预览分支。

## 参数

| 参数 | 类型 |
| ------ | ------ |
| `pkg?` | [`PackageJSONWithPath`](../../utils/interfaces/PackageJSONWithPath.md) |
| `options?` | [`ReleasePackageOptions`](../interfaces/ReleasePackageOptions.md) |

## 返回

`Promise`\<`void`\>
