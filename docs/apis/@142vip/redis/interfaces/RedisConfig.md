[API 参考](../../../index.md) / [@142vip/redis](../index.md) / RedisConfig

# 接口: RedisConfig

定义于: [redis.interface.ts:33](https://github.com/142vip/core-x/blob/next/packages/redis/src/core/redis.interface.ts#L33)

Redis 建立连接配置

## 继承

- [`RedisClientConfig`](RedisClientConfig.md).`Partial`\<[`RedisClusterConfig`](RedisClusterConfig.md)\>

## 属性

### clusterNodes? %{#clusternodes}%

> `optional` **clusterNodes?**: `ClusterNode`[]

定义于: [redis.interface.ts:26](https://github.com/142vip/core-x/blob/next/packages/redis/src/core/redis.interface.ts#L26)

#### 继承自

[`RedisClusterConfig`](RedisClusterConfig.md).[`clusterNodes`](RedisClusterConfig.md#clusternodes)

***

### clusterOptions? %{#clusteroptions}%

> `optional` **clusterOptions?**: `ClusterOptions`

定义于: [redis.interface.ts:27](https://github.com/142vip/core-x/blob/next/packages/redis/src/core/redis.interface.ts#L27)

#### 继承自

[`RedisClusterConfig`](RedisClusterConfig.md).[`clusterOptions`](RedisClusterConfig.md#clusteroptions)

***

### url? %{#url}%

> `optional` **url?**: `string`

定义于: [redis.interface.ts:19](https://github.com/142vip/core-x/blob/next/packages/redis/src/core/redis.interface.ts#L19)

#### 继承自

[`RedisClientConfig`](RedisClientConfig.md).[`url`](RedisClientConfig.md#url)
