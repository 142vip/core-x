[API 参考](../../../index.md) / [@142vip/agent-skills](../index.md) / VipAgentSkillCliOptions

# 接口: VipAgentSkillCliOptions

定义于: [agent-skills/src/cli.ts:27](https://github.com/142vip/core-x/blob/next/packages/agent-skills/src/cli.ts#L27)

`vip-agent-skills` CLI 选项（VipCommander action 载荷）。

- 与 commander 默认值对齐：未传时为 `false` / `undefined`，勿再 `Boolean()` 包一层。
- 设计给 **core-x** 等仓库的 `AiCommandOptions`（或同级 CLI options）**extends** 使用，
  以便共享 `--target` / `--check` / `--force` / `--dry-run` 字段语义，再叠加本项目专有选项。

## 继承

- [`VipCommanderOptions`](../../utils/interfaces/VipCommanderOptions.md)

## 属性

### check? %{#check}%

> `optional` **check?**: `boolean`

定义于: [agent-skills/src/cli.ts:42](https://github.com/142vip/core-x/blob/next/packages/agent-skills/src/cli.ts#L42)

只比对镜像是否与包内 skills 一致（`--check`）；不一致 exit 1。
与 `dryRun` 互斥。commander 默认 false。

***

### dryRun? %{#dryrun}%

> `optional` **dryRun?**: `boolean`

定义于: [utils/src/pkgs/commander.ts:19](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/commander.ts#L19)

注册 `--dry-run`（子命令 `-h` 展示，紧挨 `--help` 上方）

#### 继承自

[`VipCommanderOptions`](../../utils/interfaces/VipCommanderOptions.md).[`dryRun`](../../utils/interfaces/VipCommanderOptions.md#dryrun)

***

### force? %{#force}%

> `optional` **force?**: `boolean`

定义于: [agent-skills/src/cli.ts:37](https://github.com/142vip/core-x/blob/next/packages/agent-skills/src/cli.ts#L37)

目标无 package.json 也继续（`--force`）。
commander 默认 false。

***

### help? %{#help}%

> `optional` **help?**: `boolean`

定义于: [utils/src/pkgs/commander.ts:25](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/commander.ts#L25)

注册 `-h, --help`（置于 Options 末尾）

#### 继承自

[`VipCommanderOptions`](../../utils/interfaces/VipCommanderOptions.md).[`help`](../../utils/interfaces/VipCommanderOptions.md#help)

***

### target? %{#target}%

> `optional` **target?**: `string`

定义于: [agent-skills/src/cli.ts:32](https://github.com/142vip/core-x/blob/next/packages/agent-skills/src/cli.ts#L32)

下游项目根目录（`--target` / `-t`）。
省略时：先读 env `AGENT_SKILLS_TARGET`，再回落 process.cwd()。

***

### trace? %{#trace}%

> `optional` **trace?**: `boolean`

定义于: [utils/src/pkgs/commander.ts:23](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/commander.ts#L23)

注册 `--trace`（根程序 `-h` 展示；开启后 `VipConsole.trace` 输出执行日志）

#### 继承自

[`VipCommanderOptions`](../../utils/interfaces/VipCommanderOptions.md).[`trace`](../../utils/interfaces/VipCommanderOptions.md#trace)

***

### vip? %{#vip}%

> `optional` **vip?**: `boolean`

定义于: [utils/src/pkgs/commander.ts:21](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/commander.ts#L21)

注册 `--vip`（子命令 `-h` 展示，紧挨 `--help` 上方）

#### 继承自

[`VipCommanderOptions`](../../utils/interfaces/VipCommanderOptions.md).[`vip`](../../utils/interfaces/VipCommanderOptions.md#vip)
