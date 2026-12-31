import type { VipAxiosInstance } from '@142vip/axios'
import type { MySQLPool } from '@142vip/egg'
import type { EggPluginInstance } from '@142vip/egg/src/egg.interface'
import type { GrpcClient, GrpcServer } from '@142vip/grpc'

// typings/ 由 Egg 在本地生成，测试不能依赖开发服务器启动过。
interface AppPlugins {
  axios: EggPluginInstance<VipAxiosInstance>
  mysql: EggPluginInstance<MySQLPool>
  grpcClient: EggPluginInstance<GrpcClient>
}

// gRPC 服务端只在 Agent 进程注册。
interface AgentPlugins {
  axios: EggPluginInstance<VipAxiosInstance>
  grpcServer: EggPluginInstance<GrpcServer>
}

declare module 'egg' {
  interface Application extends AppPlugins {}
  interface Agent extends AgentPlugins {}
}

declare module 'egg-mock' {
  interface MockApplication extends AppPlugins {
    agent: MockAgent
  }
  interface MockAgent extends AgentPlugins {}
}
