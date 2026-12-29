# vitepress-demo

这是 `@142vip/vitepress` 的使用手册和示例站，直接使用工作区中的包。普通文档站从「快速开始」接入。团队介绍、联系方式、开源趋势和品牌页脚单独放在「142VIP 专区」。

| 要改的内容 | 源文件 |
| --- | --- |
| 快速开始的站点配置和主题入口 | `.vitepress/examples/` 是可单独运行的站点，文章和配置直接引用这里的源码 |
| 本站导航、分组与搜索 | `.vitepress/config.ts` |
| 首页版本和项目表 | `.vitepress/theme/index.ts` |
| 项目表的公开字段 | `.vitepress/theme/data/projects.data.ts` |
| 接入指南、通用组件和配置参考 | `docs/guide/`、`docs/example/`、`docs/reference.md` |
| 品牌配置与预览 | `docs/example/brand.md`、`docs/vip/` |

## 在线浏览

- Netlify： <https://apps-vitepress-demo.netlify.app>
- Vercel： <https://apps-vitepress-demo.vercel.app>

## 本地验证

在 core-x 根目录执行。首次安装或依赖变更时先运行 `./scripts/ci`。

```sh
pnpm --dir packages/vitepress build
pnpm --dir apps/vitepress-demo dev
```

打开 `http://localhost:3080/`。停止开发服务后执行生产预览：

```sh
pnpm --dir apps/vitepress-demo build
pnpm --dir apps/vitepress-demo preview
```

用 `build:proxy` 构建时，站点前缀为 `/core-x/`。预览时也要指定相同前缀：`pnpm --dir apps/vitepress-demo exec vitepress preview --base /core-x/`。

## 回归检查

`pnpm --dir apps/vitepress-demo test` 依次构建演示站和快速开始示例，再用 Node 检查静态 HTML、搜索索引、工作区数据、Markdown 渲染规则及图表主题。已执行 `build:proxy` 时，用 `pnpm --dir apps/vitepress-demo test:dist` 检查现有产物，不重新构建。

单独预览通用站点时，运行 `pnpm --dir apps/vitepress-demo exec vitepress dev .vitepress/examples`。它使用自己的页脚，不显示品牌组件。

静态检查不能判断交互、布局和外部服务状态。浏览器里分别用窄屏、带侧栏的桌面布局和深浅两种配色检查下表。

## 页面与验收

| 页面 | 重点 |
| --- | --- |
| 首页 | 查看包名、版本和工作区项目；首页不应出现品牌页脚 |
| 快速开始 | 在空项目试用不含 142VIP 标志和外链的基础配置 |
| 导航与搜索 | 搜索 Mermaid，用方向键选择结果并回车跳转 |
| 主题与插槽 | 查看 CSS 变量、插槽及页面级回顶设置 |
| 表格与代码块 | 切换代码组，检查行内代码、表格、容器和窄屏滚动 |
| Mermaid 图表 | 切换主题、全屏、缩放、还原和退出 |
| 项目目录 | 筛选名称、版本和说明；切换紧凑行距、空目录；按 Esc 清空 |
| GitHub 仓库卡片 | 切换仓库布局与配色；断网时确认仍可访问仓库链接 |
| 142VIP 专区 | 在页脚预览中检查版本和链接，切换团队页的二维码与仓库卡片 |
| 构建与部署、配置参考 | 核对站点路径、包导出与 TypeDoc 配置 |

## 证书

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
