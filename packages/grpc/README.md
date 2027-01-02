# @142vip/grpc

[![npm version](https://img.shields.io/npm/v/@142vip/grpc?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/grpc)

从 `.proto` 文件加载服务定义，在 Node.js 中启动 gRPC 服务或调用远程方法。

## 安装

```shell
# npm
npm install @142vip/grpc

# pnpm
pnpm add @142vip/grpc
```

## 快速开始

下面的示例在本机端口 `50001` 启动服务，调用一次 `ClientToServer`，然后关闭客户端和服务端。

```ts
import {
  GrpcConnectURI,
  GrpcExampleServerManager,
  GrpcExampleServiceMethod,
  sendGrpcRequest,
} from '@142vip/grpc'

const server = new GrpcExampleServerManager()
const address = GrpcConnectURI.PORT_50001
await server.listen(address)
const client = server.getServiceClient(address)

try {
  const result = await sendGrpcRequest(client, GrpcExampleServiceMethod.ClientToServer, {
    serviceName: 'demo',
  })
  console.log(result)
}
finally {
  client.close()
  server.shutdown()
}
```

## 常用配置

用 `GrpcProtoLoader` 读取自己的协议文件。服务路径由包名和服务名组成，例如 `vip.grpc.example.v1.Example`。

```ts
import { exampleProto, GrpcProtoLoader } from '@142vip/grpc'

const loader = new GrpcProtoLoader(exampleProto)
console.log(loader.getServicePaths())
```

服务端用 `getServerServiceDefinition` 取得服务定义，客户端用 `getClientServiceConstructor` 取得构造函数。

## 参考

- [@grpc/grpc-js](https://www.npmjs.com/package/@grpc/grpc-js)
- [@142vip/egg-grpc-client](https://www.npmjs.com/package/@142vip/egg-grpc-client) / [egg-grpc-server](https://www.npmjs.com/package/@142vip/egg-grpc-server)

## 许可证

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
