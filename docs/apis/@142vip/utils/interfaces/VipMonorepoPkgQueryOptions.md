[API 参考](../../../index.md) / [@142vip/utils](../index.md) / VipMonorepoPkgQueryOptions

# 接口: VipMonorepoPkgQueryOptions

定义于: [packages/utils/src/core/monorepo.ts:39](https://github.com/142vip/core-x/blob/next/packages/utils/src/core/monorepo.ts#L39)

## 属性

### rootFallback? %{#rootfallback}%

> `optional` **rootFallback?**: `boolean`

定义于: [packages/utils/src/core/monorepo.ts:44](https://github.com/142vip/core-x/blob/next/packages/utils/src/core/monorepo.ts#L44)

单包仓且 `pnpm ls` 无命中时是否回退根 `package.json`。
`fa release` 等默认 `true`；`fa commit` scope 扫描为 `false`，避免把根包名误并入白名单。
