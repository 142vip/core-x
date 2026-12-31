[API 参考](../../../index.md) / [@142vip/egg](../index.md) / IORedis

# 类: IORedis

定义于: [cache/redis.ts:16](https://github.com/142vip/core-x/blob/next/packages/egg/src/cache/redis.ts#L16)

## 构造函数

### constructor

> **new IORedis**(): `IORedis`

#### 返回

`IORedis`

## 方法

### createClient() %{#createclient}%

> **createClient**(`config`): `Redis`

定义于: [cache/redis.ts:20](https://github.com/142vip/core-x/blob/next/packages/egg/src/cache/redis.ts#L20)

简单&哨兵模式

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `config` | `RedisOptions` |

#### 返回

`Redis`

***

### createCluster() %{#createcluster}%

> **createCluster**(`nodes`, `options?`): `Cluster`

定义于: [cache/redis.ts:27](https://github.com/142vip/core-x/blob/next/packages/egg/src/cache/redis.ts#L27)

集群模式

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `nodes` | `ClusterNode`[] |
| `options?` | `ClusterOptions` |

#### 返回

`Cluster`
