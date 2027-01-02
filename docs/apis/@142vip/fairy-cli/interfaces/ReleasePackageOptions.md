[API 参考](../../../index.md) / [@142vip/fairy-cli](../index.md) / ReleasePackageOptions

# 接口: ReleasePackageOptions

定义于: [fairy-cli/src/utils/pkg.util.ts:35](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/utils/pkg.util.ts#L35)

`fa release` / `releasePackage` 运行时选项。
编排层策略（commit 文案、tag、cwd）在本模块维护，底层发版委托 `@142vip/release-version`。

## 属性

### changelogPrerelease? %{#changelogprerelease}%

> `optional` **changelogPrerelease?**: `boolean`

定义于: [fairy-cli/src/utils/pkg.util.ts:39](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/utils/pkg.util.ts#L39)

覆盖 changelog 默认的 GitHub Release 标记：`true` = Pre-release，`false` = Latest

***

### dryRun? %{#dryrun}%

> `optional` **dryRun?**: `boolean`

定义于: [fairy-cli/src/utils/pkg.util.ts:41](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/utils/pkg.util.ts#L41)

试运行：预览版本与 CHANGELOG，不写文件、不提交、不推送

***

### push? %{#push}%

> `optional` **push?**: `boolean`

定义于: [fairy-cli/src/utils/pkg.util.ts:37](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/utils/pkg.util.ts#L37)

默认推送提交和标签；关闭时仍可在本地提交。
