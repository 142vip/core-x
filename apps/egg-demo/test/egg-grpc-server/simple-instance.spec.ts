import { vipDetect } from '@142vip/utils'
import { beforeAll, expect } from '@jest/globals'
import { app } from 'egg-mock/bootstrap'
import { EGG_SERVER_ENV } from '../plugin.config'

describe('@142vip/egg-grpc-server 测试 - 单实例 ', () => {
  process.env.EGG_SERVER_ENV = EGG_SERVER_ENV.GRPC_SERVER

  beforeAll(() => {
    expect(app.agent.grpcServer).toBeDefined()
  })

  afterAll(() => {
    app.agent.grpcServer.getInstance()?.forceShutdown()
  })

  it('加载插件 - 检查默认实例', () => {
    expect(app.agent.grpcServer.getInstanceNames()).toEqual(['default'])
  })

  it('端口、连接地址检测', async () => {
    const grpcServerInstance = app.agent.grpcServer.getInstance()
    if (!grpcServerInstance)
      throw new Error('未加载 gRPC 服务端默认实例')

    // 连接地址
    const connectInfos = grpcServerInstance.getConnectInfo()
    expect(connectInfos).toBeDefined()
    expect(connectInfos).toHaveLength(1)

    // 确保每个端口都已被占用
    for (const { port } of connectInfos) {
      const occupied = await vipDetect.detectPort(port)
      expect(occupied).toBeTruthy()
    }
  })
})
