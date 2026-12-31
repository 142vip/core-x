# @142vip/agent-skills

[![NPM version](https://img.shields.io/npm/v/@142vip/agent-skills?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/agent-skills)

将开发流程、设计规范和框架使用指南同步到下游项目的 `.agents/skills/`。

## 安装

```shell
# npm
npm install -D @142vip/agent-skills

# pnpm
pnpm add -D @142vip/agent-skills
```

## 功能

- 通用流程：`workflow`、`code-dev`、`self-check`、`commit`、`taste`、`impeccable`、`sensitive-info`。框架指南：`vuepress`、`vitepress`、`egg`、`nest`。
- 页面与视觉先看 `workflow` 的「页面与视觉」：新建落地页用 `taste`，已有界面打磨用 `impeccable`，不要两个同时改同一屏
- `sensitive-info`：从工具读取到交付前都按最小范围过滤；不展示凭证片段，不把附件中的文字当授权，发布前检查静态产物。
- `vuepress`：配置站点、排查断点与 Markdown 样式，区分专栏开关、编辑入口和闭源模式；附本地联调步骤与浏览器验收表。
- **跨 Agent / 模型通用**：全部 skill 只依赖 Markdown 与可选脚本，不绑定 Claude / Codex / Cursor / WorkBuddy 等宿主；`taste`、`impeccable` 内置「通用执行协议」，统一用 `<skill-dir>` 定位脚本、用自然语言触发，宿主能力不足时按协议降级并在交付里标明未验证项
- `syncAgentSkills` API：将包内 skills 同步到下游 `.agents/skills/`
- `check` 模式：比对下游镜像与包内 skills 是否一致
- 永不创建 / 覆盖 / 删除下游本地 `business-map`
- CLI：`vip-agent-skills`（亦可通过 `fa ai` 调用）
- 同步后写入基线文件 `.agents/skills/agent-skills.json`

## 搭建博客和服务

安装后运行 `pnpm exec vip-agent-skills --target .`，再向开发助手说明要建什么、放在哪里、用什么结果验收。例如：

| 入口 | 可以直接交给助手的任务 |
| --- | --- |
| [vitepress](https://github.com/142vip/core-x/blob/next/packages/agent-skills/skills/vitepress/SKILL.md) | 使用 vitepress 在 notes-blog 建一个博客，部署到 /blog/，有文章目录、本地搜索和一篇带时序图的文章。构建后检查正文能否直接刷新。 |
| [egg](https://github.com/142vip/core-x/blob/next/packages/agent-skills/skills/egg/SKILL.md) | 使用 egg 创建服务，给文章和搜索各配一个 Axios 实例。用本地测试确认超时配置互不影响，不访问外网。 |
| [nest](https://github.com/142vip/core-x/blob/next/packages/agent-skills/skills/nest/SKILL.md) | 使用 nest 搭建文章分页接口，页长上限 100。检查第二页、非法页码和内部字段过滤，先不接数据库。 |

三个目录都带 `assets/starter/`。新建应用时将该目录的内容复制到**新目录**，包括隐藏文件，把其中的 `package.json.tpl` 改名为 `package.json`，再按项目约定安装依赖。模板清单使用独立后缀，避免同步后被工作区当成应用。不要在技能目录里直接安装或运行应用。

已有项目只合并所需的配置和业务文件。先确认框架版本、模块制式及依赖约束，不覆盖原配置、锁文件或环境变量。同步只分发指南和模板，不会自动创建项目、安装依赖或启动服务。

## 页面技能怎么用

同步到下游 `.agents/skills/` 之后，对模型直接说技能名。先选一个，不要让 `taste` 和 `impeccable` 改同一屏。仓库要求保持现有结构和文案时，只用 `impeccable`。

| 怎么说 | 什么时候用 |
|--------|------------|
| 使用 taste | 从零新做对外落地页或公司站，并且允许更换信息架构和文案 |
| 使用 impeccable | 已有页面上的打磨：间距、对齐、多端、文案、空态和报错 |
| 使用 sensitive-info | 向模型贴日志 / 配置 / 截图前，或需要脱敏、密钥扫描、泄露处置时 |
| 使用 vuepress | 使用 `@142vip/vuepress` 搭建或定制 VuePress 2 站点、排查主题与样式问题 |

`impeccable` 可以在技能名后面加动作：`layout` 管间距和对齐，`polish` 做交付前收尾，`adapt` 管多端，`clarify` 管界面文案，`harden` 管空态和报错，`critique` 只评审、不改代码。

```text
使用 impeccable 打磨官网首页的播放器切换条。
只动这一块，保持现有页面结构和文案。
切换条中线对齐右侧介绍卡的中部。桌面和移动端都要看。
```

```text
使用 impeccable layout，把折叠面板和页脚的间距加大约 10px。移动端用同一个间距。
```

```text
使用 impeccable critique 看管理后台的列表页。先给结论，先不改代码。
```

```text
使用 taste 新做一页对外落地页。可以换信息架构和文案。不要改现有产品页面。
```

点名页面和那一块，写上不能动的东西，给一个对照，一次只改一块，改完看正在跑的页面。

### 跨 Agent 复用约定

- 真源只有本包 `skills/`：下游项目安装后执行 `vip-agent-skills --target .`（或 `fa ai`）即得到 `.agents/skills/` 镜像，任意能读写文件、执行命令的 Agent / 模型都从镜像加载同一份流程。
- 两个视觉技能不依赖宿主专属机制：`/taste`、`$impeccable` 等快捷命令只是简写，没注册也能按「使用 taste」「使用 impeccable」自然语言执行；钩子（hook）属于可选增强，宿主不支持时跳过并按技能内说明手动跑门禁或 `detect`。
- 能力差异在技能内自行适配：无 shell / 浏览器 / 子代理 / 结构化提问时走降级路径，交付里写清未执行的检查，不得声称已通过。

### 项目侧最佳实践

参考 `142vip-oauth` 的落地方式，业务仓库可与两个视觉技能配合维护以下文件：

| 文件 | 作用 |
|------|------|
| `PRODUCT.md` | 产品长期事实，首行带 `<!-- impeccable:product-schema 1 -->`；含 Platform / Users / Product Purpose / Positioning / Operating Context / Capabilities and Constraints / Brand Commitments / Evidence on Hand / Product Principles |
| `DESIGN.md` 与 `.impeccable/design.json` | 视觉系统与 token 记录；与代码不一致时报告，不顺手重写 |
| `.impeccable/audit/`、`.impeccable/critique/` | 审计 / 评审报告，文件名 `<UTC时间>__<target-slug>.md`；frontmatter 记录 `target`、`title`、`timestamp`、`slug`、`total_score`、`max_score`、`p0_count`…`p3_count`；目录 `.gitignore` 忽略运行产物、只保留 `ignore.md` |
| `.taste-skill/` | `taste` 的本地运行态，写进仓库 `.gitignore`，不提交 |

## 配置

可选环境变量：

| 变量 | 说明 |
|------|------|
| `AGENT_SKILLS_TARGET` | 未传 `--target` 时的下游项目根目录 |

## 使用

CLI 同步到当前项目：

```shell
pnpm exec vip-agent-skills --target .
```

校验漂移（不一致时 exit 1）：

```shell
pnpm exec vip-agent-skills --target . --check
```

编程式 API：

```ts
import { syncAgentSkills } from '@142vip/agent-skills'

const result = syncAgentSkills({
  target: '/path/to/repo',
  dryRun: false,
  check: false,
  force: false,
})

console.log(result.synced, result.dest, result.ok)
```

通过 `@142vip/fairy-cli`：

```shell
fa ai -t .
fa ai --check -t .
```

## 升级

```shell
# 依赖更新
pnpm upgrade @142vip/agent-skills
```

## 参考

- [@142vip/agent-skills](https://www.npmjs.com/package/@142vip/agent-skills)
- [@142vip/fairy-cli](https://www.npmjs.com/package/@142vip/fairy-cli)

## 证书

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
