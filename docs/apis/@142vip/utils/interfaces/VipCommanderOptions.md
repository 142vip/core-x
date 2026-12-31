[API 参考](../../../index.md) / [@142vip/utils](../index.md) / VipCommanderOptions

# 接口: VipCommanderOptions

定义于: [packages/utils/src/pkgs/commander.ts:17](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/commander.ts#L17)

## 派生类型

- [`VipAgentSkillCliOptions`](../../agent-skills/interfaces/VipAgentSkillCliOptions.md)
- [`ChangelogCliOptions`](../../changelog/interfaces/ChangelogCliOptions.md)
- [`ReleaseVersionCliOptions`](../../release-version/interfaces/ReleaseVersionCliOptions.md)

## 属性

### dryRun? %{#dryrun}%

> `optional` **dryRun?**: `boolean`

定义于: [packages/utils/src/pkgs/commander.ts:19](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/commander.ts#L19)

注册 `--dry-run`（子命令 `-h` 展示，紧挨 `--help` 上方）

***

### help? %{#help}%

> `optional` **help?**: `boolean`

定义于: [packages/utils/src/pkgs/commander.ts:25](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/commander.ts#L25)

注册 `-h, --help`（置于 Options 末尾）

***

### trace? %{#trace}%

> `optional` **trace?**: `boolean`

定义于: [packages/utils/src/pkgs/commander.ts:23](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/commander.ts#L23)

注册 `--trace`（根程序 `-h` 展示；开启后 `VipConsole.trace` 输出执行日志）

***

### vip? %{#vip}%

> `optional` **vip?**: `boolean`

定义于: [packages/utils/src/pkgs/commander.ts:21](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/commander.ts#L21)

注册 `--vip`（子命令 `-h` 展示，紧挨 `--help` 上方）
