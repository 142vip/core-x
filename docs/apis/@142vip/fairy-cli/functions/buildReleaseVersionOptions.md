[API 参考](../../../index.md) / [@142vip/fairy-cli](../index.md) / buildReleaseVersionOptions

# 函数: buildReleaseVersionOptions()

> **buildReleaseVersionOptions**(`pkg?`, `options?`): [`ReleaseVersionOptions`](../../release-version/interfaces/ReleaseVersionOptions.md)

定义于: [fairy-cli/src/utils/pkg.util.ts:86](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/utils/pkg.util.ts#L86)

组装 `fa release` 传入 `@142vip/release-version` 的选项。
- 根仓库：`chore(release)` + 打 tag
- 子包：`release(@scope/pkg)` + 不打 tag + `cwd` 指向子包目录

## 参数

| 参数 | 类型 |
| ------ | ------ |
| `pkg?` | [`PackageJSONWithPath`](../../utils/interfaces/PackageJSONWithPath.md) |
| `options?` | [`ReleasePackageOptions`](../interfaces/ReleasePackageOptions.md) |

## 返回

[`ReleaseVersionOptions`](../../release-version/interfaces/ReleaseVersionOptions.md)
