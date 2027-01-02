# @142vip/agent-skills

技术说明。不随 npm 发布。

## 定位

通用 Agent Skills 真源包：维护 `workflow` / `code-dev` / `self-check` / `commit` / `sensitive-info` / `vuepress` / `vitepress` / `egg` / `nest`，以及页面视觉技能 `taste` / `impeccable`。提供 API 与 CLI 将包内 `skills/` 同步到下游项目 `.agents/skills/`。永不创建、覆盖或删除下游本地的 `business-map` skill。

维护入口：`src/core/constants.ts` 定义同步清单，`src/core/sync.ts` 负责写入和校验。编辑 `skills/` 源文件后运行 `pnpm exec vip-agent-skills --target .`，再加 `--check` 验证镜像。

## 功能

### 子路径

- `@142vip/agent-skills`：主入口（`src/index.ts`，含 `syncAgentSkills`；不 re-export `runCli`，CLI 走 `dist/cli` / bin）
- bin：`vip-agent-skills`（`bin/vip-agent-skills.cjs` → `runCli`）

### 包内 skills 目录（`skills/`）

- `workflow/SKILL.md`
- `code-dev/SKILL.md`
- `self-check/SKILL.md`
- `commit/SKILL.md`
- `taste/`：从零新建对外落地页（含检查脚本与素材）。已有产品界面不要用它
- `impeccable/`：已有界面的打磨、评审和视觉修正
- `sensitive-info/SKILL.md`：读取前限制范围，凭证整体替换，校验工具与附件边界、静态产物和交付内容；包含扫描与泄露处置。
- `vitepress/`：文档站配置、主题、搜索和图表。
- `egg/`：插件加载、实例管理与进程挂载。
- `nest/`：启动器、日志、数据模块和接口示例。
- `vuepress/`：`@142vip/vuepress` 配置与开发。`references/theme-reference.md` 对照开关、组件和样式；`references/recipes.md` 提供多主题色、Dock、闭源配置及断点验收步骤。

`taste` 和 `impeccable` 的选型写在 `workflow` 的「页面与视觉」。这两个目录随包同步；选型约束只改 `workflow`，不要为了某一个仓库改它们的正文。

#### 跨 Agent / 模型通用化约定

- 技能正文只依赖 Markdown 与可选脚本（Node 22+ / 自包含引擎），不绑定特定 IDE、Agent 或模型；下游任何宿主都从 `.agents/skills/<name>/` 加载。
- 脚本路径统一写 `<skill-dir>`（本 `SKILL.md` 所在目录），禁止硬编码 `.agents/skills/<name>/scripts`，保证从下游镜像与 npm 包路径直接复用。
- `taste/SKILL.md`、`impeccable/SKILL.md` 顶部固定两节：「通用执行协议（跨 Agent / 模型）」说明技能目录解析、自然语言调用（`/taste`、`$impeccable` 仅为简写）、能力适配与降级、范围与交付；「项目事实与审查产物（推荐实践）」说明 `PRODUCT.md`、`DESIGN.md`、`.impeccable/{audit,critique}` 的格式与落盘约定。
- 宿主专属机制只作可选增强：frontmatter 不写宿主生命周期钩子（如 Claude Code 的 `hooks`）；`references/gate.md`、`reference/hooks.md` 保留多宿主示例并声明不支持时可跳过、手动自检。
- 降级要求统一：无 shell / 浏览器 / 子代理 / 结构化提问时走顺序或手动路径，交付中必须标明未验证项，不得声称门禁或检查已通过。
- 以上约定由 `test/skills.spec.ts` 校验，改技能时不要破坏。

`code-dev` 在写代码前先列必须到达的调用方、测试、配置与导出，再按序取第一个能完整工作的方案：不做没人要的能力、复用本仓已有实现、标准库或平台能力、已安装依赖（不为几行新增依赖）、一眼能懂的一行、否则最少能工作的代码。非平凡新逻辑留一个小测试。信任边界校验、防数据丢失的错误处理、安全与无障碍不删。`workflow` 回复末尾用一两句写明跳过项与风险。

### 常量（`src/core/constants.ts`）

- `CORE_SKILL_NAMES`：`['workflow', 'code-dev', 'self-check', 'commit', 'taste', 'impeccable', 'sensitive-info', 'vuepress']`（`as const`）
- `CoreSkillName`：`(typeof CORE_SKILL_NAMES)[number]`
- `BUSINESS_MAP_SKILL_NAME`：`'business-map'`（仅下游本地 skill，包内不同步）
- `DOWNSTREAM_SKILLS_SEGMENTS`：`['.agents', 'skills']`
- `AGENT_SKILLS_BASELINE_FILE_NAME`：`'agent-skills.json'`（同步成功后写入下游 `.agents/skills/agent-skills.json`，记录包名、版本、已同步 skill 列表）
- `ENV_AGENT_SKILLS_TARGET`：`'AGENT_SKILLS_TARGET'`（未传 `--target` 时解析下游根目录）

### 路径与元信息（`src/core/paths.ts`）

- `getPackageRoot(): string`：向上查找 `package.json` 定位包根
- `getPackageName(): string`：读取 `package.json` `name`
- `getVersion(): string`：读取 `package.json` `version`
- `getSkillsRoot(): string`：`{packageRoot}/skills`
- `getTemplatesRoot(): string`：`{packageRoot}/templates`

### 同步 API（`src/core/sync.ts`）

- `syncAgentSkills(options: VipAgentSkillSyncOptions): VipAgentSkillSyncResult`
  - `target`：下游项目根（内部 `pathResolve`）
  - `dryRun?`：只打印动作不写盘，默认 `false`
  - `force?`：目标无 `package.json` 仍继续，默认 `false`
  - `check?`：只比对不写盘；不一致时 `ok === false`，默认 `false`
- `VipAgentSkillSyncResult` 字段：`package`、`version`、`target`、`dest`、`synced`、`dryRun`、`check`、`ok`、`drifts`（漂移相对路径，如 `code-dev/SKILL.md`）

### 内部 IO 辅助（`src/core/fs.ts`，不单独导出）

- `ensureDir`、`readdirWithTypes`、`copyFile`、`writeTextFile`、`filesEqual`

### CLI（`src/cli.ts`）

- `runCli(argv?: string[]): void`
- `VipAgentSkillCliOptions`：`target?`、`dryRun?`、`force?`、`check?`（供下游如 `AiCommandOptions` extends）

CLI 命令名：`vip-agent-skills`

```text
vip-agent-skills [options]

选项（VipCommander）：
  -t, --target <path>   下游项目根目录（默认 cwd；或 env AGENT_SKILLS_TARGET）
  --dry-run             试运行，不写盘（VipCommander.init 注入）
  --check               比对包与下游镜像是否一致（不一致 exit 1）
  --force               目标无 package.json 也继续
  -h, --help            帮助

互斥：--check 与 --dry-run 不可同时使用
```

### 发布 `files`

`bin`、`dist`、`skills`、`templates`

## 配置

### 环境变量

- `AGENT_SKILLS_TARGET`：未传 `--target` / `-t` 时作为下游项目根目录

### `package.json` engines

- `node`: `>=16.0.0`

### peerDependencies

- `@142vip/utils`: `>=0.0.1-alpha.59`（CLI 与 `VipPackageCliCommander` / `logVipCliBanner` 等；monorepo 内由 workspace 解析）

## 最佳实践

- 改 Skill 内容只改 `packages/agent-skills/skills/**`，再 `fa ai` 或 `vip-agent-skills --target .` 刷新下游 `.agents/skills/`
- 新增或修改技能保持宿主无关：能力用「有 / 没有」描述并提供降级路径，宿主名称只作为举例；不要写死某工具专属 frontmatter 或快捷命令
- 业务项目按技能内推荐实践维护 `PRODUCT.md`（产品事实）、`DESIGN.md`（视觉系统）与 `.impeccable/{audit,critique}/` 报告，便于 `impeccable` 与 `taste` 跨会话复用上下文
- CI 防漂移：`vip-agent-skills --check --target .`，不一致 exit 1
- 下游业务 skill 放 `business-map/`，同步逻辑永不触碰
- 程序化集成优先 `syncAgentSkills`，CLI 与 `fa ai` 共用同一实现
- 扩展 CLI 选项时让下游 `extends VipAgentSkillCliOptions`，勿重复定义 `--target` / `--check` 语义

## 构建

`unbuild` 双格式（`.mjs` + `.cjs`）

```shell
pnpm --dir packages/agent-skills build
```

## 验证

```shell
pnpm --dir packages/agent-skills build
pnpm --dir packages/agent-skills typecheck
pnpm --dir packages/agent-skills test
pnpm --dir packages/agent-skills test:coverage
```

覆盖率报告写在包目录 `coverage/`（`lcov.info` 与 `lcov-report/index.html`）。`src/index.ts` 只做 re-export，`src/core/paths.ts` 使用 `import.meta`，这两处不纳入 CommonJS Jest 插桩。`runCli` 用 commander 替身覆盖参数优先级与退出码；`syncAgentSkills` 用路径替身覆盖同步与漂移。

同步自检（在 core-x 根目录）：

```shell
pnpm exec vip-agent-skills --target . --check
```

## 演示

本 monorepo：`.agents/skills/` 为 `fa ai` 生成的下游镜像；真源在 `packages/agent-skills/skills/`。
