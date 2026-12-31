[API 参考](../../../index.md) / [@142vip/utils](../index.md) / VipNpmCiInstallOptions

# 接口: VipNpmCiInstallOptions

定义于: [packages/utils/src/core/npm.ts:247](https://github.com/142vip/core-x/blob/next/packages/utils/src/core/npm.ts#L247)

## 属性

### corepackNpmRegistry? %{#corepacknpmregistry}%

> `optional` **corepackNpmRegistry?**: `string`

定义于: [packages/utils/src/core/npm.ts:251](https://github.com/142vip/core-x/blob/next/packages/utils/src/core/npm.ts#L251)

corepack 下载 pnpm 用的 npm 源，默认 `COREPACK_REGISTRY` 或 npm 官方

***

### extraPnpmArgs? %{#extrapnpmargs}%

> `optional` **extraPnpmArgs?**: `string` \| readonly `string`[]

定义于: [packages/utils/src/core/npm.ts:254](https://github.com/142vip/core-x/blob/next/packages/utils/src/core/npm.ts#L254)

追加到 `pnpm i` 末尾，对应 `fa ci` 的 `"$@"`

***

### ignoreScripts? %{#ignorescripts}%

> `optional` **ignoreScripts?**: `boolean`

定义于: [packages/utils/src/core/npm.ts:252](https://github.com/142vip/core-x/blob/next/packages/utils/src/core/npm.ts#L252)

***

### registry? %{#registry}%

> `optional` **registry?**: `string`

定义于: [packages/utils/src/core/npm.ts:249](https://github.com/142vip/core-x/blob/next/packages/utils/src/core/npm.ts#L249)

pnpm 安装源，默认 `NPM_REGISTRY` 环境变量或 npmmirror
