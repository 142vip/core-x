# .typedoc

仓库 TypeDoc 配置统一管理目录（2026-08 由根目录 4 个 `typedoc*.config.js` 迁移整合）。

## 方案选型（2026-08 调研结论）

Monorepo（31 包）+ VitePress 场景下的 API 文档方案：

- **TypeDoc + typedoc-plugin-markdown + typedoc-vitepress-theme（当前方案，推荐）**：单层依赖即覆盖「多包聚合（`entryPointStrategy: 'packages'`）+ Markdown 产物 + vitepress sidebar 注入」全链路；生态活跃（typedoc-plugin-markdown 4.12.0，2026-06 仍在发版）。
- **API Extractor + api-documenter**（备选）：微软系，类型树严谨，但需要 `api-extractor.json` 逐包配置 + 二次文档管线，多步繁琐，与 VitePress 集成成本高。
- **Docusaurus**（备选）：自带插件生态好，但需更换文档框架，破坏现有 vitepress 站点，不满足「非破坏改动」约束。

结论：维持 TypeDoc 路线，通过本目录统一配置管理，不引入新框架。

## 配置分层

| 文件 | 职责 | 对应产物 |
| --- | --- | --- |
| `config.js` | 共享默认配置真源（17 个包的 entryPoints、名称等） | — |
| `api.config.js` | 生成 HTML API 文档 | `dist/apis` |
| `md.config.js` | 生成 VitePress 可消费的 Markdown（含 sidebar） | `docs/apis` |
| `wiki.config.js` | 生成 GitHub Wiki Markdown | `docs/wiki` |

## 脚本映射（package.json）

| Script | 配置 |
| --- | --- |
| `pnpm typedoc:api` | `npx typedoc --options .typedoc/api.config.js` |
| `pnpm typedoc:md` | `npx typedoc --options .typedoc/md.config.js` |
| `pnpm typedoc:wiki` | `npx typedoc --options .typedoc/wiki.config.js` |

## 构建顺序

1. 修改公开接口后，运行 `pnpm typedoc:md`、`pnpm typedoc:wiki`，检查生成的内容。不要直接修改生成文件。
2. `pnpm build:docs` 只构建主站。VitePress 从 `docs/apis/typedoc-sidebar.json` 读取包目录，详情页按包和成员类型显示侧栏。
3. `pnpm build:pages` 按 `/core-x/` 构建主站，再执行 `pnpm typedoc:api` 并加入三个示例。独立 API 位于 `dist/apis/`，先生成它再构建主站会被清空。

## 配置说明

三个目标都通过 `@142vip/vitepress` 的 `defineVipTypedocConfig` 合并默认值。目录以 `config.js` 导出的 `repoRoot` 为基准。Markdown 和 Wiki 都开启 `sanitizeComments`，避免注释中的泛型被误读为 HTML 标签。
