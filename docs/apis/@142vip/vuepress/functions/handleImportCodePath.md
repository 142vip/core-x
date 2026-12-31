[API 参考](../../../index.md) / [@142vip/vuepress](../index.md) / handleImportCodePath

# 函数: handleImportCodePath()

> **handleImportCodePath**(`pathArray`, `cwd?`): (`str`) => `string`

定义于: [packages/vuepress/src/helpers.ts:14](https://github.com/142vip/core-x/blob/next/packages/vuepress/src/helpers.ts#L14)

引入代码文件时的路径替换。
https://vuejs.press/zh/guide/markdown.html#%E5%AF%BC%E5%85%A5%E4%BB%A3%E7%A0%81%E5%9D%97

例如：引入路径中包含 `@code` 时，替换为当前目录下的 `code` 目录。

## 参数

| 参数 | 类型 | 说明 |
| ------ | ------ | ------ |
| `pathArray` | \[`string`, `string`\][] | 路径规则，格式为 `[旧路径, 新路径]` |
| `cwd?` | `string` | 基准目录，默认当前工作目录 |

## 返回

路径替换函数

(`str`) => `string`
