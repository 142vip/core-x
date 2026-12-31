[API 参考](../../../index.md) / [@142vip/vuepress](../index.md) / createVipGitMarkdownPlugin

# 函数: createVipGitMarkdownPlugin()

> **createVipGitMarkdownPlugin**(): `PluginObject`

定义于: [packages/vuepress/src/plugins/plugin-git-markdown.ts:9](https://github.com/142vip/core-x/blob/next/packages/vuepress/src/plugins/plugin-git-markdown.ts#L9)

在 Git 插件按文件筛选、清洗行内 Markdown 后截断，避免向浏览器发送更早的提交。
不再读取整个仓库的历史，也不覆盖站点自定义的提交摘要。

## 返回

`PluginObject`
