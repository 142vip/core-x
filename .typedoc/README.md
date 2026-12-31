# API 文档

修改公开方法时，把参数约束、返回值和异常情况写在声明旁。安装步骤和可运行的示例放在包 README。不要直接编辑 `docs/apis/` 和 `docs/wiki/`，下次生成会覆盖这两个目录。

## 本地检查

在仓库根目录执行。只改了注释时，运行第一条即可。

| 命令 | 输出 |
| --- | --- |
| `pnpm typedoc:md` | `docs/apis/` 下的页面和 `typedoc-sidebar.json` |
| `pnpm typedoc:wiki` | `docs/wiki/` 下的 GitHub Wiki 页面 |
| `pnpm typedoc:api` | `dist/apis/` 下的独立 HTML |
| `pnpm build:pages` | 从同一份源码构建 API、Wiki、主站和三个示例站；线上部署成功后，工作流再同步 Wiki |
| `pnpm typedoc` | 更新站内 API、Wiki 和独立 HTML，构建主站并检查链接，不提交文件 |

打开主站的「API 参考」，先查包名，再点进一个修改过的成员。找不到新成员时，检查它是否从 `src/index.ts` 导出。新增包无需登记到 TypeDoc 配置。`config.js` 从 `packages/` 查找 TypeScript 入口，跳过以下划线开头的模板目录。只有 JavaScript 入口的插件请查阅各自的 README。

## 整体发版

运行 `pnpm release` 并选择 `main`。写入仓库版本和 CHANGELOG 后，根项目的 `version` 脚本会执行 `pnpm typedoc`。主站构建会清空 `dist/`，所以独立 HTML 最后生成。链接检查通过后，脚本只暂存 API 与 Wiki 两个目录的变更。单包发版不会触发根项目的脚本。

如果检查失败，先根据报错定位来源页，修正源码注释或 Markdown。重新运行 `pnpm typedoc` 验证，再检查版本号、CHANGELOG 和暂存区，避免重复升版。部署目录和 Wiki 发布条件见[构建与部署](../docs/tech.md)。

## 配置

- `config.js` 复用 `@142vip/vitepress` 的默认值。包模式下，`entryPoints` 指定包目录，`packageOptions` 控制各包是否排除第三方声明。
- `md.config.js` 生成站内目录。参数用表格展示，避免参数名和类属性名生成相同的标题 ID。
- `api.config.js` 生成独立 HTML，窄屏换行规则在 `api.css`。`links.js` 在渲染结束时适配主站的标题锚点和独立页面的自引用。
- `wiki.config.js` 生成 GitHub 专用的扁平目录。Wiki 链接按 GitHub 路径解析，不参与主站打包。
