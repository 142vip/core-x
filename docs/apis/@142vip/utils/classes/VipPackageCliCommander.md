[API 参考](../../../index.md) / [@142vip/utils](../index.md) / VipPackageCliCommander

# 类: VipPackageCliCommander

定义于: [packages/utils/src/pkgs/commander.ts:134](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/commander.ts#L134)

packages 目录 CLI 统一基类（fairy-cli / changelog / releasex / agent-skills）
继承 `VipCommander`，封装子命令与 standalone 的标准注册顺序。

## 继承

- [`VipCommander`](VipCommander.md)

## 构造函数

### constructor

> **new VipPackageCliCommander**(`name`, `version`, `description?`): `VipPackageCliCommander`

定义于: [packages/utils/src/pkgs/commander.ts:92](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/commander.ts#L92)

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `name` | `string` |
| `version` | `string` |
| `description?` | `string` |

#### 返回

`VipPackageCliCommander`

#### 继承自

[`VipCommander`](VipCommander.md).[`constructor`](VipCommander.md#constructor)

## 属性

### vipCliVersion %{#vipcliversion}%

> `protected` `readonly` **vipCliVersion**: `string`

定义于: [packages/utils/src/pkgs/commander.ts:90](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/commander.ts#L90)

构造时传入的 npm 版本，由 `registerCliVersionBanner` 注册 `-v`

#### 继承自

[`VipCommander`](VipCommander.md).[`vipCliVersion`](VipCommander.md#vipcliversion)

## 方法

### appendStandaloneOptions() %{#appendstandaloneoptions}%

> **appendStandaloneOptions**(`command`): [`VipCommander`](VipCommander.md)

定义于: [packages/utils/src/pkgs/commander.ts:177](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/commander.ts#L177)

standalone bin 通用 Options（与默认项一致）

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `command` | [`VipCommander`](VipCommander.md) |

#### 返回

[`VipCommander`](VipCommander.md)

***

### appendSubcommandOptions() %{#appendsubcommandoptions}%

> **appendSubcommandOptions**(`command`, `options?`): [`VipCommander`](VipCommander.md)

定义于: [packages/utils/src/pkgs/commander.ts:169](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/commander.ts#L169)

子命令通用 Options（dry-run / vip / trace / help）

#### 参数

| 参数 | 类型 | 默认值 |
| ------ | ------ | ------ |
| `command` | [`VipCommander`](VipCommander.md) | `undefined` |
| `options` | [`VipCommanderOptions`](../interfaces/VipCommanderOptions.md) | `vipCommanderSubcommandOptions` |

#### 返回

[`VipCommander`](VipCommander.md)

***

### bootstrapStandalone() %{#bootstrapstandalone}%

> **bootstrapStandalone**\<`TArgs`\>(`detail`, `options`, `argv`): `void`

定义于: [packages/utils/src/pkgs/commander.ts:211](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/commander.ts#L211)

独立 bin 入口：注册后 `parse`

#### 类型参数

| 类型参数 |
| ------ |
| `TArgs` *extends* `unknown`[] |

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `detail` | `Pick`\<[`VipCommanderDetailOptions`](../interfaces/VipCommanderDetailOptions.md), `"summary"` \| `"description"`\> |
| `options` | [`RegisterVipCommanderCommandOptions`](../interfaces/RegisterVipCommanderCommandOptions.md)\<`TArgs`\> |
| `argv` | readonly `string`[] |

#### 返回

`void`

***

### init() %{#init}%

> **init**(`options`): [`VipCommander`](VipCommander.md)

定义于: [packages/utils/src/pkgs/commander.ts:107](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/commander.ts#L107)

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `options` | `Pick`\<[`VipCommanderDetailOptions`](../interfaces/VipCommanderDetailOptions.md), `"summary"` \| `"description"`\> |

#### 返回

[`VipCommander`](VipCommander.md)

#### 继承自

[`VipCommander`](VipCommander.md).[`init`](VipCommander.md#init)

***

### initCommand() %{#initcommand}%

> **initCommand**(`options`): [`VipCommander`](VipCommander.md)

定义于: [packages/utils/src/pkgs/commander.ts:114](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/commander.ts#L114)

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `options` | [`VipCommanderDetailOptions`](../interfaces/VipCommanderDetailOptions.md) |

#### 返回

[`VipCommander`](VipCommander.md)

#### 继承自

[`VipCommander`](VipCommander.md).[`initCommand`](VipCommander.md#initcommand)

***

### parseAsync() %{#parseasync}%

> **parseAsync**(`argv?`, `parseOptions?`): `Promise`\<`VipPackageCliCommander`\>

定义于: [packages/utils/src/pkgs/commander.ts:121](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/commander.ts#L121)

Parse `argv`, setting options and invoking commands when defined.

Call with no parameters to parse `process.argv`. Detects Electron and special node options like `node --eval`. Easy mode!

Or call with an array of strings to parse, and optionally where the user arguments start by specifying where the arguments are `from`:
- `'node'`: default, `argv[0]` is the application and `argv[1]` is the script being run, with user arguments after that
- `'electron'`: `argv[0]` is the application and `argv[1]` varies depending on whether the electron application is packaged
- `'user'`: just user arguments

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `argv?` | readonly `string`[] |
| `parseOptions?` | \{ `from`: `"node"` \| `"user"`; \} |
| `parseOptions.from?` | `"node"` \| `"user"` |

#### 返回

`Promise`\<`VipPackageCliCommander`\>

Promise

#### 示例

```
await program.parseAsync(); // parse process.argv and auto-detect electron and special node flags
await program.parseAsync(process.argv); // assume argv[0] is app and argv[1] is script
await program.parseAsync(my-args, { from: 'user' }); // just user supplied arguments, nothing special about argv[0]
```

#### 继承自

[`VipCommander`](VipCommander.md).[`parseAsync`](VipCommander.md#parseasync)

***

### registerCliVersionBanner() %{#registercliversionbanner}%

> **registerCliVersionBanner**(`identity`, `options?`): `this`

定义于: [packages/utils/src/pkgs/commander.ts:150](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/commander.ts#L150)

根 `-v` / `--version`：横幅输出（含首尾空行），不打印裸版本号。
须在 `registerRootOptions` / `appendStandaloneOptions` 之后、解析前调用。

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `identity` | [`VipCliIdentity`](../interfaces/VipCliIdentity.md) |
| `options?` | \{ `binAliases?`: `string`; \} |
| `options.binAliases?` | `string` |

#### 返回

`this`

***

### registerRootOptions() %{#registerrootoptions}%

> **registerRootOptions**(): `this`

定义于: [packages/utils/src/pkgs/commander.ts:141](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/commander.ts#L141)

根程序 `fa -h`：trace + help + version

#### 返回

`this`

***

### registerStandalone() %{#registerstandalone}%

> **registerStandalone**\<`TArgs`\>(`detail`, `options`): [`VipCommander`](VipCommander.md)

定义于: [packages/utils/src/pkgs/commander.ts:199](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/commander.ts#L199)

独立 bin：init → 业务参数 → dry-run / vip / trace → action

#### 类型参数

| 类型参数 |
| ------ |
| `TArgs` *extends* `unknown`[] |

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `detail` | `Pick`\<[`VipCommanderDetailOptions`](../interfaces/VipCommanderDetailOptions.md), `"summary"` \| `"description"`\> |
| `options` | [`RegisterVipCommanderCommandOptions`](../interfaces/RegisterVipCommanderCommandOptions.md)\<`TArgs`\> |

#### 返回

[`VipCommander`](VipCommander.md)

***

### registerSubcommand() %{#registersubcommand}%

> **registerSubcommand**\<`TArgs`\>(`detail`, `options`, `commanderOptions?`): [`VipCommander`](VipCommander.md)

定义于: [packages/utils/src/pkgs/commander.ts:184](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/commander.ts#L184)

fairy-cli 子命令：initCommand → 业务参数 → dry-run / vip / trace → action

#### 类型参数

| 类型参数 |
| ------ |
| `TArgs` *extends* `unknown`[] |

#### 参数

| 参数 | 类型 | 默认值 |
| ------ | ------ | ------ |
| `detail` | [`VipCommanderDetailOptions`](../interfaces/VipCommanderDetailOptions.md) | `undefined` |
| `options` | [`RegisterVipCommanderCommandOptions`](../interfaces/RegisterVipCommanderCommandOptions.md)\<`TArgs`\> | `undefined` |
| `commanderOptions` | [`VipCommanderOptions`](../interfaces/VipCommanderOptions.md) | `vipCommanderSubcommandOptions` |

#### 返回

[`VipCommander`](VipCommander.md)
