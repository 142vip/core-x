[API 参考](../../../index.md) / [@142vip/nest-redis](../index.md) / RedisService

# 类: RedisService

定义于: [core/redis.service.ts:6](https://github.com/142vip/core-x/blob/next/packages/nest-redis/src/core/redis.service.ts#L6)

## 构造函数

### constructor

> **new RedisService**(`config`): `RedisService`

定义于: [core/redis.service.ts:18](https://github.com/142vip/core-x/blob/next/packages/nest-redis/src/core/redis.service.ts#L18)

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `config` | [`RedisConfig`](../../redis/interfaces/RedisConfig.md) |

#### 返回

`RedisService`

## 方法

### del() %{#del}%

> **del**(`key`): `Promise`\<`void`\>

定义于: [core/redis.service.ts:64](https://github.com/142vip/core-x/blob/next/packages/nest-redis/src/core/redis.service.ts#L64)

删除
- 支持延迟双删

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `key` | `string` |

#### 返回

`Promise`\<`void`\>

***

### getClient() %{#getclient}%

> **getClient**(): [`RedisClient`](../../redis/type-aliases/RedisClient.md)

定义于: [core/redis.service.ts:27](https://github.com/142vip/core-x/blob/next/packages/nest-redis/src/core/redis.service.ts#L27)

返回构造时缓存的客户端。
重复 new 会留下未关闭的连接，Jest 与进程退出都会被占住。

#### 返回

[`RedisClient`](../../redis/type-aliases/RedisClient.md)

***

### getEx() %{#getex}%

> **getEx**\<`T`\>(`key`): `Promise`\<`T` \| `null`\>

定义于: [core/redis.service.ts:46](https://github.com/142vip/core-x/blob/next/packages/nest-redis/src/core/redis.service.ts#L46)

获取

#### 类型参数

| 类型参数 |
| ------ |
| `T` |

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `key` | `string` |

#### 返回

`Promise`\<`T` \| `null`\>

***

### setEx() %{#setex}%

> **setEx**\<`T`\>(`key`, `data`, `expiredTime`): `Promise`\<`void`\>

定义于: [core/redis.service.ts:38](https://github.com/142vip/core-x/blob/next/packages/nest-redis/src/core/redis.service.ts#L38)

存储
- 过期时间按秒传给 Redis 的 EX 参数。

#### 类型参数

| 类型参数 |
| ------ |
| `T` |

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `key` | `string` |
| `data` | `T` |
| `expiredTime` | `number` |

#### 返回

`Promise`\<`void`\>
