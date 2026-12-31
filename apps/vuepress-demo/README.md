# vuepress-demo

`@142vip/vuepress` 使用手册和示例站。普通站点从 `starter.ts` 开始，博客配置见 `blog.ts`，联系作者、专栏、外链确认和赞助位见 `vip.ts`。

## 在线浏览

- GitHub Pages：<https://142vip.github.io/core-x/vuepress-demo/>
- Netlify 备用：<https://apps-vuepress-demo.netlify.app>

在仓库根目录运行 `pnpm build:pages`、`pnpm preview:pages`，打开 `http://localhost:8082/core-x/vuepress-demo/`。单独执行 `pnpm build` 时仍以 `/` 为站点根路径。

## 在仓库中运行

在仓库根目录按项目约定安装工作区依赖后执行：

```bash
pnpm --dir packages/vuepress build
pnpm --dir apps/vuepress-demo dev
```

打开 `http://localhost:3090/`。保存正文或样式后查看当前页面即可，修改站点配置会自动重启预览。Demo 通过 `workspace:*` 使用当前仓库里的包。修改包内 Node.js 端代码后，仍需重新构建包并重启预览。

## 验证

```bash
pnpm --dir packages/vuepress typecheck
pnpm --dir apps/vuepress-demo typecheck
pnpm --dir apps/vuepress-demo test
```

`test` 分别构建演示站和最小站点，再运行产物检查。正式页面位于 `docs/.vuepress/dist/`，最小站点只写入 `docs/.vuepress/.temp/starter-dist/`，不会随演示站发布。

| 页面 | 浏览器操作 |
| --- | --- |
| 安装与启动 | 切到 npm，确认上下两组命令一起切换 |
| 表格与对齐 | 切换行距和对齐，点三次「文章数」恢复原顺序；在手机上滑动表格检查固定列 |
| 代码与选项卡 | 悬停时检查右上角语言名是否切换为复制按钮，横向滚动长行，再复制当前选项卡的代码 |
| 搜索与发布 | 输入 Vue，检查补全建议和搜索结果；输入「表格」并用方向键、回车跳转 |
| 公式与 Mermaid 图表 | 切换文章状态，对照 304 和 200 两条响应；检查流程图、导图和时序图的主题色。下载 SVG，打开预览，按 Esc 返回 |
| Mermaid 图表示例 | 展开源码，对照甘特图的起止日期、实体关系图的主外键和雷达图的两组数据；手机上全屏打开思维导图，双指放大后拖到「发布」分支，点百分比还原 |
| 排版与更新日志 | 点「查看日志」展开或收起，窄屏检查提交日期和摘要是否重叠 |
| 博客 | 检查星标文章、分类与标签，再切到时间轴，对照归档页的日期、顺序和文章链接 |
| GitHub 仓库卡片 | 切换三种布局、明暗配色，断网后检查仓库链接 |
| 142VIP 专区 | 展开联系方式，核对两张二维码，点击示例广告后取消外链跳转 |

## 浏览器回归

浏览器测试需要本机 Chrome 和可由 Node.js 加载的 `playwright-core`。测试工具装在独立目录时，先将它所在的 `node_modules` 加入 `NODE_PATH`。

`pnpm --dir apps/vuepress-demo test:dev` 自动在本机空闲端口启动临时站点，验证正文、样式、自动侧栏、博客、搜索和站点配置的更新。测试结束后关闭服务并删除临时站点，不改动示例文档。

验证生产页面时，先运行 `pnpm --dir apps/vuepress-demo test` 生成构建产物，再执行：

```sh
pnpm --dir apps/vuepress-demo test:browser
```

脚本只读取构建产物。首页检查 Logo 悬停和减少动态效果，表格页检查排序、行距、空数据、固定首列与表头、打印展开。先从「交互示例」进入图表页，再直接打开同一地址。两条路径都要能全屏，退出后检查焦点、滚动位置和原图比例。其余用例覆盖换色、短屏导航、手机横竖屏、双指缩放、拖动、SVG 下载、打印和错误图源恢复。

## 证书

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
