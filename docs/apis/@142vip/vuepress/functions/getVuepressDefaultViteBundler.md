[API 参考](../../../index.md) / [@142vip/vuepress](../index.md) / getVuepressDefaultViteBundler

# 函数: getVuepressDefaultViteBundler()

> **getVuepressDefaultViteBundler**(`options?`): `Bundler`

定义于: [packages/vuepress/src/plugins/plugin-vite-bundler.ts:47](https://github.com/142vip/core-x/blob/next/packages/vuepress/src/plugins/plugin-vite-bundler.ts#L47)

默认 Vite bundler：大 chunk 阈值 + 锁定 `@vueuse` 解析 + SSR 打包 `@142vip/cdn` 静态资源。

## 参数

| 参数 | 类型 |
| ------ | ------ |
| `options` | [`VuepressViteBundlerOptions`](../interfaces/VuepressViteBundlerOptions.md) |

## 返回

`Bundler`
