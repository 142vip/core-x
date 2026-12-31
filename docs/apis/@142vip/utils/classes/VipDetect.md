[API 参考](../../../index.md) / [@142vip/utils](../index.md) / VipDetect

# 类: VipDetect

定义于: [packages/utils/src/pkgs/detect.ts:15](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/detect.ts#L15)

## 构造函数

### constructor

> **new VipDetect**(): `VipDetect`

#### 返回

`VipDetect`

## 方法

### detectIndent() %{#detectindent}%

> **detectIndent**(`str`): `DetectIndent`

定义于: [packages/utils/src/pkgs/detect.ts:30](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/detect.ts#L30)

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `str` | `string` |

#### 返回

`DetectIndent`

***

### detectNewLine() %{#detectnewline}%

> **detectNewLine**(`str`): "\n" \| "\r\n" \| `undefined`

定义于: [packages/utils/src/pkgs/detect.ts:34](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/detect.ts#L34)

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `str` | `string` |

#### 返回

"\n" \| "\r\n" \| `undefined`

***

### detectPort() %{#detectport}%

> **detectPort**(`port`): `Promise`\<`boolean`\>

定义于: [packages/utils/src/pkgs/detect.ts:19](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/detect.ts#L19)

检测端口

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `port` | `number` |

#### 返回

`Promise`\<`boolean`\>

***

### getAddress() %{#getaddress}%

> **getAddress**(): `Promise`\<[`Address`](../interfaces/Address.md)\>

定义于: [packages/utils/src/pkgs/detect.ts:41](https://github.com/142vip/core-x/blob/next/packages/utils/src/pkgs/detect.ts#L41)

获取地址

#### 返回

`Promise`\<[`Address`](../interfaces/Address.md)\>
