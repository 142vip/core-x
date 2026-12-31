[API 参考](../../../index.md) / [@142vip/vitepress](../index.md) / resolveVipMermaidTheme

# 函数: resolveVipMermaidTheme()

> **resolveVipMermaidTheme**(`isDark`, `fenceTheme?`): [`VipMermaidTheme`](../type-aliases/VipMermaidTheme.md)

定义于: [packages/vitepress/src/core/mermaid-theme.ts:46](https://github.com/142vip/core-x/blob/next/packages/vitepress/src/core/mermaid-theme.ts#L46)

解析本次确定图表配色，具体的渲染参数由共享引擎生成

流程：
1. 暗黑 → 固定 `dark`（所有主题都兼容暗黑展示）
2. 亮色 → fence 指定 \> 站点 theme \> default；若选了 dark 则回退 default

## 参数

| 参数 | 类型 |
| ------ | ------ |
| `isDark` | `boolean` |
| `fenceTheme?` | `string` \| `null` |

## 返回

[`VipMermaidTheme`](../type-aliases/VipMermaidTheme.md)
