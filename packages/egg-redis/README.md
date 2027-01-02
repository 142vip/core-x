# @142vip/egg-redis

[![npm version](https://img.shields.io/npm/v/@142vip/egg-redis?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/egg-redis)

为 Egg.js 应用创建 ioredis 客户端，支持单机、哨兵和集群。

## 安装

```shell
# npm
npm install @142vip/egg-redis @142vip/egg ioredis

# pnpm
pnpm add @142vip/egg-redis @142vip/egg ioredis
```

## 快速开始

在 Egg.js 应用的 `config/plugin.js` 中启用插件：

```js
module.exports = {
  redis: {
    enable: true,
    package: '@142vip/egg-redis',
  },
}
```

在 `config/config.default.js` 中配置：

```js
module.exports = {
  redis: {
    client: {
      host: '127.0.0.1',
      port: 6379,
      password: '',
      db: 0,
    },
  },
}
```

示例连接本机未设置密码的 Redis。在 Controller 的异步方法中执行：

```js
const redis = this.app.redis.getInstance()
this.ctx.body = await redis.ping() // PONG
```

## 常用配置

- 集群：设置 `mode: 'cluster'`，用 `nodes` 指定节点地址。
- 哨兵：设置 `mode: 'sentinel'`，提供 `sentinels` 和主节点名称 `name`。

当前版本在同一进程中复用首个客户端，不要用多个实例名区分不同的 Redis 服务。

## 参考

- [@142vip/egg](https://www.npmjs.com/package/@142vip/egg)
- [ioredis](https://www.npmjs.com/package/ioredis)

## 许可证

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
