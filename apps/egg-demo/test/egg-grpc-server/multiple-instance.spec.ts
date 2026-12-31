import { vipDetect } from '@142vip/utils'
import { beforeAll, expect } from '@jest/globals'
import { app } from 'egg-mock/bootstrap'
import { EGG_SERVER_ENV, PluginInstanceName } from '../plugin.config'

describe('@142vip/egg-grpc-server 测试 - 多实例 ', () => {
  process.env.EGG_SERVER_ENV = EGG_SERVER_ENV.GRPC_SERVER_MULTIPLE
  let grpcServer: typeof app.agent.grpcServer

  beforeAll(() => {
    // 从agent.js加载的对象获取grpcServer
    grpcServer = app.agent.grpcServer
    expect(grpcServer).toBeDefined()
  })

  afterAll(() => {
    for (const server of Object.values(grpcServer.getInstances()))
      server.forceShutdown()
  })

  it(`加载插件 - 检测实例 - ${PluginInstanceName.EXAMPLE1}`, async () => {
    expect(grpcServer).toBeDefined()

    // 校验instanceNames
    const grpcServerInstanceNames = grpcServer.getInstanceNames()
    expect(grpcServerInstanceNames).toBeDefined()
    expect(grpcServerInstanceNames).toHaveLength(2)
    expect(grpcServerInstanceNames).toContain(PluginInstanceName.EXAMPLE1)

    const example1Instance = grpcServer.getInstance(PluginInstanceName.EXAMPLE1)
    expect(example1Instance).toBeDefined()
  })

  it(`加载插件 - 检测实例 - ${PluginInstanceName.EXAMPLE2}`, async () => {
    expect(grpcServer).toBeDefined()

    // 校验instanceNames
    const grpcServerInstanceNames = grpcServer.getInstanceNames()
    expect(grpcServerInstanceNames).toBeDefined()
    expect(grpcServerInstanceNames).toHaveLength(2)
    expect(grpcServerInstanceNames).toContain(PluginInstanceName.EXAMPLE2)

    const example2Instance = grpcServer.getInstance(PluginInstanceName.EXAMPLE2)
    expect(example2Instance).toBeDefined()
  })

  it(`端口、连接地址检测 - ${PluginInstanceName.EXAMPLE1}`, async () => {
    await checkInstancePort(PluginInstanceName.EXAMPLE1)
  })

  it(`端口、连接地址检测 - ${PluginInstanceName.EXAMPLE2}`, async () => {
    await checkInstancePort(PluginInstanceName.EXAMPLE2)
  })
})

async function checkInstancePort(instanceName: PluginInstanceName): Promise<void> {
  const grpcServerInstance = app.agent.grpcServer.getInstance(instanceName)
  if (!grpcServerInstance)
    throw new Error(`未加载 gRPC 服务端实例：${instanceName}`)
  const connectInfos = grpcServerInstance.getConnectInfo()
  expect(connectInfos).toBeDefined()

  // 确保每个端口都已被占用
  for (const { port } of connectInfos) {
    const occupied = await vipDetect.detectPort(port)
    expect(occupied).toBeTruthy()
  }
}
