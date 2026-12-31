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

- GitHub Pages：<https://142vip.github.io/core-x/vitepress-demo/>
- Netlify 备用：<https://apps-vitepress-demo.netlify.app>

在仓库根目录运行 `pnpm build:pages`、`pnpm preview:pages`，打开 `http://localhost:8082/core-x/vitepress-demo/`。单独执行 `pnpm build` 时仍以 `/` 为站点根路径。

## 本地验证

在仓库根目录按项目约定安装工作区依赖后执行：

```sh
pnpm --dir packages/vitepress build
pnpm --dir apps/vitepress-demo dev
```

打开 `http://localhost:3080/`。停止开发服务后执行生产预览：

```sh
pnpm --dir apps/vitepress-demo build
pnpm --dir apps/vitepress-demo preview
```

用 `build:proxy` 构建时，站点前缀为 `/core-x/vitepress-demo/`。预览时也要指定相同前缀：`pnpm --dir apps/vitepress-demo exec vitepress preview --base /core-x/vitepress-demo/`。

## 回归检查

`pnpm --dir apps/vitepress-demo test` 依次构建演示站和快速开始示例，再用 Node.js 检查静态 HTML、搜索索引、工作区数据、Markdown 渲染规则及图表主题。已执行 `build:proxy` 时，用 `pnpm --dir apps/vitepress-demo test:dist` 检查现有产物，不重新构建。

单独预览通用站点时，运行 `pnpm --dir apps/vitepress-demo exec vitepress dev .vitepress/examples`。它使用自己的页脚，不显示品牌组件。

静态检查不能判断交互、布局和外部服务状态。浏览器里分别用窄屏、带侧栏的桌面布局和深浅两种配色检查下表。

## 页面与验收

| 页面 | 重点 |
| --- | --- |
| 首页 | 查看包名、版本和工作区项目；首页不应出现品牌页脚 |
| 快速开始 | 在空项目试用不含 142VIP 标志和外链的基础配置 |
| 导航与搜索 | 手机上展开「通用功能 → 正文排版」进入图表示例；桌面端搜索 Mermaid，用方向键选择结果并回车跳转 |
| 主题与插槽 | 用色盘换色后刷新，再用右下角按钮切换明暗，确认「142VIP 专区 → 页脚预览」底色和文字同步变化 |
| 表格与代码块 | 点三次「文章数」恢复原顺序，检查固定表头；悬停时检查右上角语言名是否切换为复制按钮，滚动长行和宽表，切换代码组后复制命令并核对粘贴内容 |
| Mermaid 接入 | 切换主题色，核对默认流程图和单图配色；在手机上全屏打开思维导图，双指放大后拖到「发布」分支，点百分比还原 |
| Mermaid 图表示例 | 对照表格检查柱线图，切换明暗模式检查雷达图图例；对比图表按钮和源码区的复制结果 |
| 项目目录 | 筛选名称、版本和说明；切换紧凑行距、空目录；按 Esc 清空 |
| GitHub 仓库卡片 | 对比不同简介长度的卡片，确认图片不变形。切换布局与配色；断网后检查仓库链接 |
| 142VIP 专区 | 在页脚预览中检查版本和链接，切换团队页的二维码与仓库卡片 |
| 构建与部署、配置参考 | 核对站点路径、包导出与 TypeDoc 配置 |

## 浏览器回归

先运行 `pnpm --dir apps/vitepress-demo test` 生成页面。浏览器测试需要本机 Chrome 和可由 Node.js 加载的 `playwright-core`，不需要启动开发服务器。测试工具装在独立目录时，先将它所在的 `node_modules` 加入 `NODE_PATH`。

```sh
pnpm --dir apps/vitepress-demo test:browser
```

脚本只读取构建产物。首页检查 Logo 悬停和减少动态效果，表格页检查排序、行距、空数据、固定首列与表头、打印展开。先从「通用功能 → 正文排版」进入图表页，再直接打开同一地址。两条路径都要能全屏，退出后检查焦点、滚动位置和原图比例。其余用例覆盖换色、短屏导航、手机横竖屏、双指缩放、拖动、SVG 下载、打印和错误图源恢复。

## 证书

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
