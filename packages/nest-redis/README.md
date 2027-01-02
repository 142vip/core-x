# @142vip/nest-redis

[![npm version](https://img.shields.io/npm/v/@142vip/nest-redis?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/nest-redis)

在 NestJS 中注入 Redis 客户端，按键缓存 JSON 数据。

## 安装

```shell
# npm
npm install @142vip/nest-redis @142vip/nest @142vip/redis

# pnpm
pnpm add @142vip/nest-redis @142vip/nest @142vip/redis
```

## 快速开始

启动本地 Redis，在根模块注册连接：

```ts
import { NestRedisModule } from '@142vip/nest-redis'
import { Module } from '@nestjs/common'

@Module({
  imports: [NestRedisModule.register({ url: 'redis://127.0.0.1:6379' })],
})
export class AppModule {}
```

在服务中注入 `RedisService`。下面的缓存有效期为 60 秒。

```ts
import { RedisService } from '@142vip/nest-redis'
import { Injectable } from '@nestjs/common'

@Injectable()
export class ArticleCache {
  constructor(private readonly redis: RedisService) {}

  async save(title: string) {
    await this.redis.setEx('article:latest', { title }, 60)
  }

  async read() {
    return await this.redis.getEx<{ title: string }>('article:latest')
  }
}
```

`getEx` 在键不存在或内容无法解析为 JSON 时返回 `null`。`del` 会立即删除一次，1 秒后再删除一次。

## 常用配置

- 使用 `@142vip/nest-starter` 时，在 `starter.redis` 中指定连接，无需手动注册。
- 需要原生 Redis 命令时，用 `@InjectRedisClient()` 注入客户端。
- 同一个 Redis 服务上有多个应用时，用 `RedisKeyManager` 区分键名：

```ts
import { RedisKeyManager } from '@142vip/nest-redis'

const keys = new RedisKeyManager('my-app')
keys.generateKey('user:1') // my-app:user:1
```

## 参考

- [@142vip/redis](https://www.npmjs.com/package/@142vip/redis)

## 许可证

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
