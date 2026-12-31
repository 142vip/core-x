[API 参考](../../../index.md) / [@142vip/nest-redis](../index.md) / RedisKeyManager

# 类: RedisKeyManager\<T\>

定义于: [redis-key.manager.ts:4](https://github.com/142vip/core-x/blob/next/packages/nest-redis/src/redis-key.manager.ts#L4)

redis key管理器

## 类型参数

| 类型参数 |
| ------ |
| `T` *extends* `string` |

## 构造函数

### constructor

> **new RedisKeyManager**\<`T`\>(`clientKey`): `RedisKeyManager`\<`T`\>

定义于: [redis-key.manager.ts:5](https://github.com/142vip/core-x/blob/next/packages/nest-redis/src/redis-key.manager.ts#L5)

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `clientKey` | `T` |

#### 返回

`RedisKeyManager`\<`T`\>

## 方法

### generateKey() %{#generatekey}%

> **generateKey**(`key`): `string`

定义于: [redis-key.manager.ts:12](https://github.com/142vip/core-x/blob/next/packages/nest-redis/src/redis-key.manager.ts#L12)

创建缓存key

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `key` | `string` |

#### 返回

`string`
