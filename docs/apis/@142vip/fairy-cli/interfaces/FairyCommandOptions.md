[API 参考](../../../index.md) / [@142vip/fairy-cli](../index.md) / FairyCommandOptions

# 接口: FairyCommandOptions

定义于: [fairy-cli/src/constant.ts:28](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/constant.ts#L28)

fairy-cli 各子命令 action 入参基类。
子命令通过 `registerFairySubcommand` 注入 `--dry-run` / `--vip`；
根程序在 `fairyCliMain` 中调用 `registerRootOptions`（`--trace` / `--help` / `--version`）。

## 继承

- `Omit`\<[`VipCommanderOptions`](../../utils/interfaces/VipCommanderOptions.md), `"help"`\>

## 派生类型

- [`InstallCliOptions`](InstallCliOptions.md)

## 属性

### dryRun? %{#dryrun}%

> `optional` **dryRun?**: `boolean`

定义于: [utils/src/pkgs/commander.ts:19](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/commander.ts#L19)

注册 `--dry-run`（子命令 `-h` 展示，紧挨 `--help` 上方）

#### 继承自

`Omit.dryRun`

***

### trace? %{#trace}%

> `optional` **trace?**: `boolean`

定义于: [utils/src/pkgs/commander.ts:23](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/commander.ts#L23)

注册 `--trace`（根程序 `-h` 展示；开启后 `VipConsole.trace` 输出执行日志）

#### 继承自

`Omit.trace`

***

### vip? %{#vip}%

> `optional` **vip?**: `boolean`

定义于: [utils/src/pkgs/commander.ts:21](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/commander.ts#L21)

注册 `--vip`（子命令 `-h` 展示，紧挨 `--help` 上方）

#### 继承自

`Omit.vip`
