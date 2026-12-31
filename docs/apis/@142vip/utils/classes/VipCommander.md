[API 参考](../../../index.md) / [@142vip/utils](../index.md) / VipCommander

# 类: VipCommander

定义于: [packages/utils/src/pkgs/commander.ts:88](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/commander.ts#L88)

终端交互（基础类）
参考：https://www.npmjs.com/package/commander

## 继承

- `Command`

## 派生类型

- [`VipPackageCliCommander`](VipPackageCliCommander.md)

## 构造函数

### constructor

> **new VipCommander**(`name`, `version`, `description?`): `VipCommander`

定义于: [packages/utils/src/pkgs/commander.ts:92](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/commander.ts#L92)

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `name` | `string` |
| `version` | `string` |
| `description?` | `string` |

#### 返回

`VipCommander`

#### 重写了

`CommanderRoot.constructor`

## 属性

### vipCliVersion %{#vipcliversion}%

> `protected` `readonly` **vipCliVersion**: `string`

定义于: [packages/utils/src/pkgs/commander.ts:90](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/commander.ts#L90)

构造时传入的 npm 版本，由 `registerCliVersionBanner` 注册 `-v`

## 方法

### init() %{#init}%

> **init**(`options`): `VipCommander`

定义于: [packages/utils/src/pkgs/commander.ts:107](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/commander.ts#L107)

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `options` | `Pick`\<[`VipCommanderDetailOptions`](../interfaces/VipCommanderDetailOptions.md), `"summary"` \| `"description"`\> |

#### 返回

`VipCommander`

***

### initCommand() %{#initcommand}%

> **initCommand**(`options`): `VipCommander`

定义于: [packages/utils/src/pkgs/commander.ts:114](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/commander.ts#L114)

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `options` | [`VipCommanderDetailOptions`](../interfaces/VipCommanderDetailOptions.md) |

#### 返回

`VipCommander`

***

### parseAsync() %{#parseasync}%

> **parseAsync**(`argv?`, `parseOptions?`): `Promise`\<`VipCommander`\>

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

`Promise`\<`VipCommander`\>

Promise

#### 示例

```
await program.parseAsync(); // parse process.argv and auto-detect electron and special node flags
await program.parseAsync(process.argv); // assume argv[0] is app and argv[1] is script
await program.parseAsync(my-args, { from: 'user' }); // just user supplied arguments, nothing special about argv[0]
```

#### 重写了

`CommanderRoot.parseAsync`
