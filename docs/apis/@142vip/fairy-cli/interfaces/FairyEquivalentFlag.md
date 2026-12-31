[API 参考](../../../index.md) / [@142vip/fairy-cli](../index.md) / FairyEquivalentFlag

# 接口: FairyEquivalentFlag

定义于: [fairy-cli/src/utils/equivalent-command.util.ts:6](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/utils/equivalent-command.util.ts#L6)

一个命令参数如何写成终端 flag

## 属性

### defaultValue? %{#defaultvalue}%

> `optional` **defaultValue?**: `string` \| `boolean`

定义于: [fairy-cli/src/utils/equivalent-command.util.ts:12](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/utils/equivalent-command.util.ts#L12)

与命令内置默认相同则不写入等价命令

***

### flag %{#flag}%

> **flag**: `string`

定义于: [fairy-cli/src/utils/equivalent-command.util.ts:9](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/utils/equivalent-command.util.ts#L9)

肯定形式，如 `-s`、`--vip`、`-F`

***

### key %{#key}%

> **key**: `string`

定义于: [fairy-cli/src/utils/equivalent-command.util.ts:7](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/utils/equivalent-command.util.ts#L7)

***

### kind %{#kind}%

> **kind**: [`FairyEquivalentFlagKind`](../type-aliases/FairyEquivalentFlagKind.md)

定义于: [fairy-cli/src/utils/equivalent-command.util.ts:10](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/utils/equivalent-command.util.ts#L10)

***

### offFlag? %{#offflag}%

> `optional` **offFlag?**: `string`

定义于: [fairy-cli/src/utils/equivalent-command.util.ts:14](https://github.com/142vip/core-x/blob/next/packages/fairy-cli/src/utils/equivalent-command.util.ts#L14)

布尔生效值为 false、且默认是 true 时使用，如 `--no-push`
