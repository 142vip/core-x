[API 参考](../../../index.md) / [@142vip/utils](../index.md) / VipConsole

# 变量: VipConsole

> `const` **VipConsole**: `object`

定义于: [packages/utils/src/pkgs/console.ts:52](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/console.ts#L52)

日志

## 类型声明

### error %{#error}%

> **error**: (`e`) => `void`

错误日志

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `e` | `any` |

#### 返回

`void`

### log %{#log}%

> **log**: (`message?`, `level?`) => `void`

普通日志

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `message?` | `string` |
| `level?` | [`VipConsoleLogLevel`](../enumerations/VipConsoleLogLevel.md) |

#### 返回

`void`

### trace %{#trace}%

> **trace**: (...`data`) => `void`

CLI `--trace` 追踪日志；未开启时不输出

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| ...`data` | `unknown`[] |

#### 返回

`void`
