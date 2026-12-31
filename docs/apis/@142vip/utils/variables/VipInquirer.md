[API 参考](../../../index.md) / [@142vip/utils](../index.md) / VipInquirer

# 变量: VipInquirer

> `const` **VipInquirer**: `object`

定义于: [packages/utils/src/pkgs/inquirer.ts:196](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/inquirer.ts#L196)

终端交互

## 类型声明

### handleSimpleSearchSource %{#handlesimplesearchsource}%

> **handleSimpleSearchSource**: (`sources`) => `SimpleSearchSource`\<`string`\>

搜索源简单处理

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `sources` | `string`[] |

#### 返回

`SimpleSearchSource`\<`string`\>

### promptCheckBox %{#promptcheckbox}%

> **promptCheckBox**: \<`T`\>(`message`, `choices`, `options?`) => `Promise`\<`T`[]\>

终端交互选择，多选
- https://github.com/SBoudrias/Inquirer.js/tree/main/packages/checkbox

#### 类型参数

| 类型参数 |
| ------ |
| `T` *extends* `string` |

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `message` | `string` |
| `choices` | `string`[] \| `VipInquirerChoiceList`\<`T`\> |
| `options?` | `VipInquirerOptions` |

#### 返回

`Promise`\<`T`[]\>

### promptConfirm %{#promptconfirm}%

> **promptConfirm**: (`message`, `defaultValue?`) => `Promise`\<`boolean`\>

终端交互确认，确认框，可配置默认值

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `message` | `string` |
| `defaultValue?` | `boolean` |

#### 返回

`Promise`\<`boolean`\>

### promptConfirmWithSuccessExit %{#promptconfirmwithsuccessexit}%

> **promptConfirmWithSuccessExit**: (`message`, `__namedParameters`) => `Promise`\<`void`\>

终端交互确认，支持安全退出、自定义信息

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `message` | `string` |
| `__namedParameters` | \{ `defaultValue?`: `boolean`; `exitMsg?`: `string`; \} |
| `__namedParameters.defaultValue?` | `boolean` |
| `__namedParameters.exitMsg?` | `string` |

#### 返回

`Promise`\<`void`\>

### promptInput %{#promptinput}%

> **promptInput**: (`message`, `defaultValue?`) => `Promise`\<`string`\>

终端交互输入，输入框，可选
- https://github.com/SBoudrias/Inquirer.js/tree/main/packages/input

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `message` | `string` |
| `defaultValue?` | `string` |

#### 返回

`Promise`\<`string`\>

### promptInputRequired %{#promptinputrequired}%

> **promptInputRequired**: (`message`) => `Promise`\<`string`\>

终端交互输入，输入框，必填
- https://github.com/SBoudrias/Inquirer.js/tree/main/packages/input

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `message` | `string` |

#### 返回

`Promise`\<`string`\>

### promptList %{#promptlist}%

> **promptList**: \<`T`\>(`message`, `choices`) => `Promise`\<`T`\>

终端交互选择，单选

#### 类型参数

| 类型参数 |
| ------ |
| `T` *extends* `string` |

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `message` | `string` |
| `choices` | `VipInquirerChoiceList`\<`T`\> |

#### 返回

`Promise`\<`T`\>

### promptNumber %{#promptnumber}%

> **promptNumber**: (`message`, `defaultValue?`) => `Promise`\<`number` \| `undefined`\>

输入框，只输入数字
- https://github.com/SBoudrias/Inquirer.js/tree/main/packages/number

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `message` | `string` |
| `defaultValue?` | `number` |

#### 返回

`Promise`\<`number` \| `undefined`\>

### promptPassword %{#promptpassword}%

> **promptPassword**: (`message`) => `Promise`\<`string`\>

输入框，隐藏输入
- https://github.com/SBoudrias/Inquirer.js/tree/main/packages/password

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `message` | `string` |

#### 返回

`Promise`\<`string`\>

### promptSearch %{#promptsearch}%

> **promptSearch**: \<`T`\>(`message`, `source`, `pageSize?`) => `Promise`\<`T`\>

搜索框
- https://github.com/SBoudrias/Inquirer.js/tree/main/packages/search

#### 类型参数

| 类型参数 |
| ------ |
| `T` *extends* `string` |

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `message` | `string` |
| `source` | `SearchSource`\<`T`\> |
| `pageSize?` | `number` |

#### 返回

`Promise`\<`T`\>

### promptSelect %{#promptselect}%

> **promptSelect**: \<`T`\>(`message`, `choices`, `options?`) => `Promise`\<`T`\>

选择框，必选选择框
- https://github.com/SBoudrias/Inquirer.js/tree/main/packages/select

#### 类型参数

| 类型参数 |
| ------ |
| `T` *extends* `string` |

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `message` | `string` |
| `choices` | `string`[] \| `VipInquirerChoiceList`\<`T`\> |
| `options?` | `VipInquirerOptions` |

#### 返回

`Promise`\<`T`\>
