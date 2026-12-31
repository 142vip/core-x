[API 参考](../../../index.md) / [@142vip/axios](../index.md) / VipAxiosInstance

# 接口: VipAxiosInstance()

定义于: [packages/axios/src/core/axios.factory.ts:11](https://github.com/142vip/core-x/blob/next/packages/axios/src/core/axios.factory.ts#L11)

VipAxios实例类型
- 继承自AxiosInstance，添加了自定义方法
- 提供了清除拦截器的方法
- 提供了获取默认配置的方法

## 继承

- `AxiosInstance`

## 调用签名

> **VipAxiosInstance**\<`T`, `R`, `D`, `P`\>(`config`): `Promise`\<`AxiosResponseResult`\<`T`, `R`, `D`, `P`\>\>

定义于: [packages/axios/src/core/axios.factory.ts:11](https://github.com/142vip/core-x/blob/next/packages/axios/src/core/axios.factory.ts#L11)

VipAxios实例类型
- 继承自AxiosInstance，添加了自定义方法
- 提供了清除拦截器的方法
- 提供了获取默认配置的方法

### 类型参数

| 类型参数 | 默认类型 |
| ------ | ------ |
| `T` | `any` |
| `R` | *typeof* `axiosResponseDefault` |
| `D` | `any` |
| `P` | `any` |

### 参数

| 参数 | 类型 |
| ------ | ------ |
| `config` | `AxiosRequestConfig`\<`D`, `P`\> |

### 返回

`Promise`\<`AxiosResponseResult`\<`T`, `R`, `D`, `P`\>\>

## 调用签名

> **VipAxiosInstance**\<`T`, `R`, `D`, `P`\>(`url`, `config?`): `Promise`\<`AxiosResponseResult`\<`T`, `R`, `D`, `P`\>\>

定义于: [packages/axios/src/core/axios.factory.ts:11](https://github.com/142vip/core-x/blob/next/packages/axios/src/core/axios.factory.ts#L11)

VipAxios实例类型
- 继承自AxiosInstance，添加了自定义方法
- 提供了清除拦截器的方法
- 提供了获取默认配置的方法

### 类型参数

| 类型参数 | 默认类型 |
| ------ | ------ |
| `T` | `any` |
| `R` | *typeof* `axiosResponseDefault` |
| `D` | `any` |
| `P` | `any` |

### 参数

| 参数 | 类型 |
| ------ | ------ |
| `url` | `string` |
| `config?` | `AxiosRequestConfig`\<`D`, `P`\> |

### 返回

`Promise`\<`AxiosResponseResult`\<`T`, `R`, `D`, `P`\>\>

## 属性

### clearInterceptor %{#clearinterceptor}%

> **clearInterceptor**: (`type`) => `void`

定义于: [packages/axios/src/core/axios.factory.ts:12](https://github.com/142vip/core-x/blob/next/packages/axios/src/core/axios.factory.ts#L12)

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `type` | [`InterceptorType`](../enumerations/InterceptorType.md) |

#### 返回

`void`

***

### getConfig %{#getconfig}%

> **getConfig**: () => `CreateAxiosDefaults`\<`any`, `any`\> \| `undefined`

定义于: [packages/axios/src/core/axios.factory.ts:13](https://github.com/142vip/core-x/blob/next/packages/axios/src/core/axios.factory.ts#L13)

#### 返回

`CreateAxiosDefaults`\<`any`, `any`\> \| `undefined`
