[API 参考](../../../index.md) / [@142vip/nest](../index.md) / ResponseVo

# 类: ResponseVo\<T\>

定义于: [dtos/response.vo.ts:6](https://github.com/142vip/core-x/blob/next/packages/nest/src/dtos/response.vo.ts#L6)

## 继承

- [`BaseVo`](BaseVo.md)\<`T`\>

## 派生类型

- [`ResponseSuccessVo`](ResponseSuccessVo.md)
- [`ResponseErrorVo`](ResponseErrorVo.md)

## 类型参数

| 类型参数 |
| ------ |
| `T` |

## 构造函数

### constructor

> **new ResponseVo**\<`T`\>(`obj`): `ResponseVo`\<`T`\>

定义于: [dtos/base.vo.ts:2](https://github.com/142vip/core-x/blob/next/packages/nest/src/dtos/base.vo.ts#L2)

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `obj` | `T` |

#### 返回

`ResponseVo`\<`T`\>

#### 继承自

[`BaseVo`](BaseVo.md).[`constructor`](BaseVo.md#constructor)

## 属性

### success %{#success}%

> **success**: `boolean`

定义于: [dtos/response.vo.ts:17](https://github.com/142vip/core-x/blob/next/packages/nest/src/dtos/response.vo.ts#L17)

操作结果

#### 示例

```ts
true
```
