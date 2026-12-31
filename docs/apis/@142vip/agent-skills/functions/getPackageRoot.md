[API 参考](../../../index.md) / [@142vip/agent-skills](../index.md) / getPackageRoot

# 函数: getPackageRoot()

> **getPackageRoot**(): `string`

定义于: [agent-skills/src/core/paths.ts:12](https://github.com/142vip/core-x/blob/next/packages/agent-skills/src/core/paths.ts#L12)

解析包根目录（skills / templates / package.json 所在层）。
从当前模块向上查找 package.json，兼容 src/core、dist/shared 等布局。

## 返回

`string`
