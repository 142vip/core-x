# 142VIP 品牌配置

这一页适用于 142VIP 站点。自己的博客或团队手册用[通用配置](../guide/start.md#配置站点)即可，不需要引入以下函数。

## 站点标志和页脚

`getVipThemeConfig` 加载中文文案、默认 Logo、社交链接和品牌页脚。需要在页脚中标注项目版本时，展开 `enableVipFooter(...)` 的返回值。

```ts [.vitepress/config.ts]
import {
  defineVipVitepressConfig,
  enableVipFooter,
  getVipThemeConfig,
  zhLocalSearch,
} from '@142vip/vitepress'
import { name, version } from '../package.json'

export default defineVipVitepressConfig({
  title: '项目文档',
  srcDir: 'docs',
  themeConfig: getVipThemeConfig({
    search: zhLocalSearch,
    backTop: true,
    floatingAppearance: true,
    socialLinks: [],
    ...enableVipFooter({ showBadge: true, pkgName: name, pkgVersion: version }),
  }),
}, { mermaid: true })
```

主题入口仍然使用 `defineVipExtendsTheme()`。在[页脚预览](../vip/footer.md)可以看到实际效果。页脚默认跟随首页和没有侧栏的页面显示；[团队与开源项目](../vip/community.md)这类带侧栏的文章不显示页脚，右下角仍可切换明暗模式和回到顶部。

## 替换图标和社交链接

`getVipBrandCdnUrl` 将相对路径转换成公共资源地址。`head` 里的 `rel="icon"` 指定浏览器标签页图标，`themeConfig.logo` 指定导航栏标志，两者可以不同。

```ts
import { defineVipVitepressConfig, getVipBrandCdnUrl, getVipThemeConfig } from '@142vip/vitepress'

export default defineVipVitepressConfig({
  head: [['link', {
    rel: 'icon',
    href: getVipBrandCdnUrl('icons/vip-favicon.ico'),
  }]],
  themeConfig: getVipThemeConfig({
    logo: getVipBrandCdnUrl('svg/vip-logo.svg'),
    socialLinks: [{ icon: 'github', link: 'https://github.com/142vip' }],
  }),
})
```

第一段示例传的是对象，保留其他平台，只新增或修改 GitHub。第二段传数组，导航栏只显示 GitHub。传空数组可以隐藏整组社交链接。

## 按页面控制显示

| 场景 | 写法 |
| --- | --- |
| 保留品牌导航，禁用全站品牌页脚 | `getVipThemeConfig({ vipFooter: false })` |
| 使用单行页脚 | `getVipThemeConfig({ footer: { message: '项目文档' } })`，不要再展开 `enableVipFooter` |
| 只在当前页隐藏页脚 | 页首设置 `footer: false` |
| 有侧栏的正文仍需回顶 | `themeConfig.backTop: true`，单页可用 `backTop: false` 覆盖 |

旧配置中的 `vipFooter.showBackTop` 只在品牌页脚可见时生效。显式设置 `themeConfig.backTop` 后，回顶按钮就不再依赖页脚。

## 配置函数

| 导出 | 用途 |
| --- | --- |
| `mergeVipDefaultHead` | 没有自定义图标时添加默认 favicon，站点入口会自动调用 |
| `resolveVipSocialLinks` | 根据平台配置生成社交链接数组 |
| `getVipFooter` | 为采用 MIT 许可的旧站点生成单行页脚 HTML，仅传入可信静态内容 |
| `toVipFooterComponentProps` | 使用自定义布局时，去掉不属于页脚组件的回顶和许可字段 |
