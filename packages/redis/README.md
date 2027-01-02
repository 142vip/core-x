# @142vip/redis

[![npm version](https://img.shields.io/npm/v/@142vip/redis?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/redis)

用 `RedisFactory` 创建 ioredis 客户端，支持单机、哨兵和集群。

## 安装

```shell
# npm
npm install @142vip/redis ioredis

# pnpm
pnpm add @142vip/redis ioredis
```

## 快速开始

先在本机启动 Redis。下面的脚本连接默认端口，输出 `PONG` 后关闭连接。

```ts
import { RedisFactory } from '@142vip/redis'

const factory = new RedisFactory()
const client = factory.getClient({ url: 'redis://127.0.0.1:6379' })
try {
  console.log(await client.ping())
}
finally {
  await client.quit()
}
```

## 常用配置

服务中可复用同一个客户端，在应用关闭时再调用 `quit()`。

- 单机：传入 `url` 或 `host` 和 `port`。
- 哨兵：传入 `sentinels` 和主节点名称 `name`。
- 集群：传入 `clusterNodes`，客户端选项放在 `clusterOptions` 中。

```ts
import { RedisFactory } from '@142vip/redis'

const cluster = new RedisFactory().getClient({
  clusterNodes: [{ host: '127.0.0.1', port: 7000 }],
})
```

## 参考

- [ioredis](https://github.com/redis/ioredis)
- [@142vip/nest-redis](https://www.npmjs.com/package/@142vip/nest-redis)

## 许可证

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
