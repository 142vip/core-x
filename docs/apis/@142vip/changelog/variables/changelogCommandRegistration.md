[API 参考](../../../index.md) / [@142vip/changelog](../index.md) / changelogCommandRegistration

# 变量: changelogCommandRegistration

> `const` **changelogCommandRegistration**: `object`

定义于: [changelog/src/changelog-cli.ts:47](https://github.com/142vip/core-x/blob/next/packages/changelog/src/changelog-cli.ts#L47)

`registerSubcommand` / `registerStandalone` 共用载荷（业务参数 + action）

## 类型声明

### action %{#action}%

> **action**: (`options`) => `Promise`\<`void`\> = `runChangelogCli`

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `options` | [`ChangelogCliOptions`](../interfaces/ChangelogCliOptions.md) |

#### 返回

`Promise`\<`void`\>

### registerBusinessOptions %{#registerbusinessoptions}%

> **registerBusinessOptions**: (`command`) => `void` = `registerChangelogOptions`

业务 CLI 参数：token / 标签区间 / 输出路径等

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `command` | [`VipCommander`](../../utils/classes/VipCommander.md) |

#### 返回

`void`
