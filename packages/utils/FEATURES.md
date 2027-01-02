# @142vip/utils

技术说明。不随 npm 发布。

## 定位

core-x 通用工具层：Node 文件/进程/Git/Docker/执行器、CLI（Commander/Inquirer）、日期/semver/lodash 扩展、Monorepo 包发现、cosmiconfig 配置、终端颜色与日志。

浏览器项目与 Node 一样写 `import … from '@142vip/utils'`。`exports` 的 `browser` 条件指向 `src/browser.ts` 的构建，把 Node API 留在 Node 入口。

维护入口：`src/browser.ts` 和 `src/node.ts` 分别组织浏览器与 Node.js 导出。新增工具先检查依赖能否在浏览器加载，不把文件、进程或命令执行模块引入浏览器入口。

## 功能

### 子路径（`package.json` exports）

- `@142vip/utils` → `src/index.ts`（主入口；`browser` 条件指向 browser 构建）
- `@142vip/utils/browser` → `src/browser.ts`（安全子集）
- `@142vip/utils/node` → `src/node.ts`（re-export 主入口）
- `@142vip/utils/enums` → `src/enums/index.ts`
- `@142vip/utils/icons` → `src/icons.ts`（构建时生成 SVG）

### 构建时图标

`@142vip/utils/icons` 单独编译 `src/icons.ts`，提供 `VipIcons` 和两个文档主题共同导出的 `iconSvg`、`iconDataUrl`、`navLabel`。图标取自 `@iconify-json/lucide`，支持当前集合中只改名称的别名。`viewBox` 优先使用单个图标的宽高，例如 `search-large` 为 32 × 32，未指定时沿用集合默认值。标题按文本转义，品牌标识保留原图。不要在默认入口或浏览器入口重新导出图标集。

`test/icons.spec.ts` 覆盖名称、别名、画布尺寸、无效输入和标题转义。更新图标集时，检查别名是否引入了旋转或翻转，并确认浏览器产物中没有 Lucide 数据。

### browser 包含 / 排除

`@142vip/utils/browser` 来自 `core/index-browser` + `pkgs/index-browser` + `enums`：

- 含：`vipDocSite`、`vipLogger`、`VipColor`、`VipConsole`、`vipDayjs`、`vipLodash`、`vipNanoId`、`vipQs`、`VipSemver`、`VipYaml`、`vipDataTransform`、全量 enums
- **不含**：`VipNodeJS`、`VipGit`、`VipDocker`、`VipExecutor`、`VipMonorepo`、`VipNpm`、`VipPackageJSON`、`VipCommander`、`vipConfig`、`VipInquirer`、`VipJSON`、`vipDetect`

浏览器图只能引用具体文件（如 `../pkgs/color`、`../core/logger`）。从 `../pkgs` 或 `../core` 桶文件引入会把 `commander`、`cosmiconfig`、`node:fs` 打进 `browser.mjs`。`--trace` 状态在 `pkgs/console-trace.ts`，避免 `console.ts` 反向依赖 `commander.ts`。

### `core/`（Node）

源码目录：`src/core/`。以下只列行为边界与常用签名；完整方法面见对应文件。

#### `VipNodeJS`（`nodejs.ts`）

进程 / 路径 / 同步读写封装。常用：`getProcessCwd`、`pathJoin`、`readFileToStrByUTF8`、`exitProcess`；完整面见 `nodejs.ts`。

#### `VipGit`（`git.ts`）

```text
VipGit.parseCommitMsg(message: string): GitCommit
VipGit.getRecentCommitHash(): string
VipGit.execCommit(message: string): void
// 另有：分支 / tag / shallow / remote / emoji 转换 —— 见源文件
```

包级还有 `getLastMatchingTag(inputTag)`（与对象方法同源）。

#### `VipDocker`（`docker.ts`）

镜像 / 容器 / 网络 CRUD、登录推送、`buildImage(options)`、`scriptExecutor(command)`。依赖本机 Docker CLI。

#### `VipExecutor`（`exec.ts`）

```text
execCommandSync(command, options?)
execCommand(command, options?)
commandStandardExecutor(options): StandardExecutorResponse
```

#### `VipMonorepo` / `VipNpm` / `VipPackageJSON`

- `VipMonorepo.getPkgNames(globs)` / `getReleasePkgJSON(globs)`：按 glob 扫 workspace
- `VipMonorepo.getPackageJSONPathList()`：返回相对于当前工作目录的清单路径。若有 `pnpm-workspace.yaml`，复用 `getReleasePkgJSON('./**', { rootFallback: false })` 展开子包。根清单按实际存在情况加入，结果去重。单包目录不执行 pnpm。见 `test/monorepo.spec.ts`。
- `VipNpm`：检测本机 npm、pnpm、Turbo，封装依赖安装。版本查询直接读取命令结果，成功时加 `v` 前缀，失败或输出为空时返回 `null`。验证见 `test/npm.spec.ts`。`isBarePackageName` 判断输入是否为不带版本的包名，不发起网络请求。
- `VipPackageJSON`：读改 `package.json`、版本与 `runScript`

#### `VipDocSite` / `VipLogger`

```text
vipDocSite.getBase(baseName, envKey?): '/' | `/${string}/`
// 默认 envKey = 'NEED_PROXY'；值为 'true' 时加 base 前缀

vipLogger.log(msg, opts?)
vipLogger.error(msg, opts?)
```

### `pkgs/`

#### `vipDayjs`（`dayjs.ts`）

```text
enum DateFormatTemplate {
  DATETIME = 'YYYY-MM-DD HH:mm:ss',
  DATE = 'YYYY-MM-DD',
  TIMESTAMP = 'YYYYMMDDHHmmSSS',
  // …其余模板见源文件 JSDoc
}

vipDayjs.formatCurrentDateToYMD(): string
vipDayjs.getCurrentTimestamp(): number
vipDayjs.isBeforeByTtl(anchorMs, ttlMs, nowMs?): boolean
```

业务时间统一走 `vipDayjs`，勿裸 `new Date()` 拼串。

#### `vipLodash`（`lodash.ts`）

lodash 全量（剔除 `VERSION`）+ 扩展；扩展键**不得**与 lodash 原生同名。

```text
type JsonRecord = Record<string, unknown>

vipLodash.isJsonRecord(value): value is JsonRecord
vipLodash.toJsonRecord(value): JsonRecord          // 非平面对象 → {}
vipLodash.compactMap(collection, iteratee)        // map + compact
vipLodash.pickDiffFields(original, next, keys)    // 仅变更字段
vipLodash.omitUndefined(obj)                      // 去掉 undefined，保留 null/0/''
```

#### `VipSemver`（`semver.ts`）

`valid` / `inc` / `satisfies` / `gt` / `lt` / `eq` / `parse` / `compare` / `prerelease`；`getNextVersions(current, preid?)` 一次算出 major～prerelease 候选。

```text
prereleaseTypes = ['premajor', 'preminor', 'prepatch', 'prerelease']
releaseTypes = [...prereleaseTypes, 'major', 'minor', 'patch']
```

#### `VipCommander` / `VipPackageCliCommander` / `vipConfig` / `VipInquirer`

```text
new VipCommander(name, version, description?)  // 构造函数 helpCommand(false)，禁用默认 help 子命令
  .init(options).parse(process.argv)

// packages CLI 统一基类（fairy-cli / changelog / releasex / agent-skills）
new VipPackageCliCommander(name, version, description?)
  .registerRootOptions()                    // fa 根：--trace / --help
  .registerCliVersionBanner(identity, { binAliases }) // -v 横幅
  .registerSubcommand(detail, { registerBusinessOptions, action })
  .bootstrapStandalone(detail, options, argv) // standalone bin

registerVipPackageCliErrorHandling(root, presentation)
// 未知子命令 / 多余参数等与 fa 同构；help / version 静默 exit 0；-h 仍 Commander 默认 help

// 选项默认：vipCommanderDefaultOptions（= vipCommanderSubcommandOptions）
// 根程序 registerRootOptions 仅 trace + help；子命令 / standalone 走 appendCommonOptions

vipConfig.loadCliConfig<T>(configName, defaults, cosmiconfigOptions?)
vipConfig.mergeCommanderConfig(cliConfig, commanderConfig) // 后者覆盖前者

// VipInquirer：promptList / promptInput / promptInputRequired / promptNumber /
// promptPassword / promptSelect / promptCheckBox / promptConfirm /
// promptConfirmWithSuccessExit / promptSearch / handleSimpleSearchSource
// Ctrl+C 抛出 ExitPromptError 后结束进程（退出码 0）。串联的后续 prompt 不再出现。
```

#### 其它 `pkgs/`（索引 → 源文件）

- `VipColor` / `VipSymbols`（`color.ts`）：`ansi-colors` + 常用符号
- `VipConsole`（`console.ts`）：`log` / `trace` / `error` + `VipConsoleLogLevel`
- `VipJSON`（`json.ts`）：clone / stringify / parse / 读写文件
- `VipYaml`（`yaml.ts`）：`load` / `loadAll`
- `vipQs`（`qs.ts`）：`stringify` / `parse`
- `vipNanoId`（`nanoid.ts`）：按 `Alphabet` 生成 id
- `vipDetect`（`detect.ts`）：端口 / 缩进 / 换行 / 本机地址
- `cli-presentation.ts`：横幅 / trace / dry-run（可选 `params` 打印生效参数）、`registerVipPackageCliErrorHandling`、`formatVipCliHelpExample`
- `commander.ts`：`VipCommander` / `VipPackageCliCommander`、`registerVipCommanderExitOverrideTree`、`VIP_COMMANDER_EXIT_*`
- `vipDataTransform`（`data-transform.ts`）：脱敏串 / 手机号

签名与默认值以对应源文件为准。

### `enums/`（`@142vip/utils/enums`）

```text
HttpStatus // 100～505，axios 包另有 506、507、508、510、511
HttpMethod // GET | POST | PUT | DELETE | PATCH | …
TimeDurationMs // ONE_SECOND … ONE_MONTH …
TimeDurationSec // 同名成员，单位秒
ProcessExitCodeEnum // SUCCESS=0 … TimeoutError=10
RegistryAddressEnum // DOCKER / NPM / NPM_ALIBABA / NPM_TENCENT 等
ReleaseVersionTypeEnum
CpuArchitectureEnum // linux/arm64 | linux/amd64
GitCommit / GitInfo / GitGeneralBranch
CliCommandBaseOptions // dryRun? / vip? / logger?
```

成员字面量见 `src/enums/*.ts`，勿在业务里散落魔法数字。

## 配置

- CLI 配置名由调用方传入（如 `changelog`、`releasex`），走 cosmiconfig
- 文档站 base：`NEED_PROXY=true` 时 `getBase(name)` 返回 `/${name}/`

## 最佳实践

- JSON 边界：`isJsonRecord` / `toJsonRecord`；数组去 falsy：`compactMap`
- 日期：`vipDayjs` + `DateFormatTemplate`
- HTTP 状态比较：`HttpStatus`（`@142vip/utils/enums`）
- 前端直接 `import { vipDayjs, vipLodash, vipNanoId, DateFormatTemplate, TimeDurationMs } from '@142vip/utils'`。打包器读取 `exports.browser`，业务仓不维护平行实现，也不要 alias 到本地文件
- packages 下 CLI：优先 `VipPackageCliCommander` + `registerSubcommand` / `bootstrapStandalone`
- 其它 CLI：继承 `VipCommander`，保持 `-v` / `--trace` / `--dry-run` 一致

## 构建

`unbuild` 多入口（`index` / `browser` / `node` / `enums` / `icons`）：

```shell
pnpm --dir packages/utils build
```

## 验证

```shell
pnpm --dir packages/utils test
pnpm --dir packages/utils test:coverage
pnpm --dir packages/utils build
pnpm --dir packages/utils typecheck
```

## 演示

无独立 demo；被 `fairy-cli`、`changelog`、`release-version`、`apps/vitepress-demo`、根 `.vitepress/` 间接使用。
