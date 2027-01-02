[API 参考](../../../index.md) / [@142vip/utils](../index.md) / VipNpmCiInstallOptions

# 接口: VipNpmCiInstallOptions

定义于: [packages/utils/src/core/npm.ts:250](https://github.com/142vip/core-x/blob/next/packages/utils/src/core/npm.ts#L250)

## 属性

### corepackNpmRegistry? %{#corepacknpmregistry}%

> `optional` **corepackNpmRegistry?**: `string`

定义于: [packages/utils/src/core/npm.ts:254](https://github.com/142vip/core-x/blob/next/packages/utils/src/core/npm.ts#L254)

corepack 下载 pnpm 用的 npm 源，默认 `COREPACK_REGISTRY` 或 npm 官方

***

### extraPnpmArgs? %{#extrapnpmargs}%

> `optional` **extraPnpmArgs?**: `string` \| readonly `string`[]

定义于: [packages/utils/src/core/npm.ts:257](https://github.com/142vip/core-x/blob/next/packages/utils/src/core/npm.ts#L257)

追加到 `pnpm i` 末尾，对应 `fa ci` 的 `"$@"`

***

### ignoreScripts? %{#ignorescripts}%

> `optional` **ignoreScripts?**: `boolean`

定义于: [packages/utils/src/core/npm.ts:255](https://github.com/142vip/core-x/blob/next/packages/utils/src/core/npm.ts#L255)

***

### registry? %{#registry}%

> `optional` **registry?**: `string`

定义于: [packages/utils/src/core/npm.ts:252](https://github.com/142vip/core-x/blob/next/packages/utils/src/core/npm.ts#L252)

pnpm 安装源，默认 `NPM_REGISTRY` 环境变量或 npmmirror
