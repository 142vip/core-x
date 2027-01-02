# @142vip/egg-grpc-server

[![npm version](https://img.shields.io/npm/v/@142vip/egg-grpc-server?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/egg-grpc-server)

在 Egg.js 的 Agent 进程中启动 gRPC 服务，把协议中的 RPC 方法绑定到 `app/grpc` 下的实现。

## 安装

```shell
# npm
npm install @142vip/egg-grpc-server @142vip/grpc @142vip/egg

# pnpm
pnpm add @142vip/egg-grpc-server @142vip/grpc @142vip/egg
```

## 快速开始

在 Egg.js 应用的 `config/plugin.js` 中启用插件：

```js
module.exports = {
  grpcServer: {
    enable: true,
    package: '@142vip/egg-grpc-server',
  },
}
```

在 `config/config.default.js` 中配置：

```js
const { exampleProto, GrpcConnectURI } = require('@142vip/grpc')

module.exports = {
  grpcServer: {
    client: {
      connectUri: GrpcConnectURI.PORT_50001,
      protoPaths: [exampleProto],
    },
  },
}
```

在 `app/grpc/Example.js` 中实现示例协议的四个方法：

```js
const grpc = require('@142vip/grpc')
const { Service } = require('egg')

class Example extends Service {}
Object.assign(Example.prototype, {
  ClientToServer: grpc.clientToServer,
  ClientToServerStream: grpc.clientToServerStream,
  ClientStreamToServer: grpc.clientStreamToServer,
  ClientStreamToServerStream: grpc.clientStreamToServerStream,
})

module.exports = Example
```

启动应用后，使用 [Egg gRPC 客户端](https://www.npmjs.com/package/@142vip/egg-grpc-client) 连接 `127.0.0.1:50001`。

## 常用配置

服务只在 Agent 进程监听，不要将 `app` 加入 `loaders`。自定义协议时，修改 `protoPaths`，实现文件名与服务名保持一致。可用 `grpcServicePath` 更换默认目录 `app/grpc`。

## 参考

- [@142vip/grpc](https://www.npmjs.com/package/@142vip/grpc)
- [@142vip/egg-grpc-client](https://www.npmjs.com/package/@142vip/egg-grpc-client)

## 许可证

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
