# @142vip/egg-grpc-client

[![npm version](https://img.shields.io/npm/v/@142vip/egg-grpc-client?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/egg-grpc-client)

在 Egg.js 中加载 `.proto` 文件并调用 gRPC 服务。下面的示例连接本机的 [示例服务](https://www.npmjs.com/package/@142vip/egg-grpc-server)。

## 安装

```shell
# npm
npm install @142vip/egg-grpc-client @142vip/grpc @142vip/egg

# pnpm
pnpm add @142vip/egg-grpc-client @142vip/grpc @142vip/egg
```

## 快速开始

在 Egg.js 应用的 `config/plugin.js` 中启用插件：

```js
module.exports = {
  grpcClient: {
    enable: true,
    package: '@142vip/egg-grpc-client',
  },
}
```

在 `config/config.default.js` 中配置：

```js
const { exampleProto, GrpcConnectURI } = require('@142vip/grpc')

module.exports = {
  grpcClient: {
    client: {
      connectUri: GrpcConnectURI.PORT_50001,
      protoPaths: [exampleProto],
    },
  },
}
```

启动服务端后，在 Controller 的异步方法中调用一元 RPC：

```js
const { exampleProtoServicePath, GrpcExampleServiceMethod, sendGrpcRequest } = require('@142vip/grpc')

const client = this.app.grpcClient.getInstance()
const service = client.getService(exampleProtoServicePath)
this.ctx.body = await sendGrpcRequest(service, GrpcExampleServiceMethod.ClientToServer, {
  serviceName: 'demo',
})
```

## 常用配置

将 `connectUri` 换成服务地址，`protoPaths` 换成协议文件路径数组。调用 `getService` 时使用完整服务路径。配置多个服务端时使用 `clients` 和 `getInstance('名称')`。

## 参考

- [@142vip/grpc](https://www.npmjs.com/package/@142vip/grpc)
- [@142vip/egg-grpc-server](https://www.npmjs.com/package/@142vip/egg-grpc-server)

## 许可证

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
