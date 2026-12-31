import { describe, expect, it } from '@jest/globals'
import { app } from 'egg-mock/bootstrap'
import { axiosMultipleConfig } from '../egg-axios/egg.axios'
import { EGG_SERVER_ENV, PluginInstanceName } from '../plugin.config'

/**
 * 多实例配置测试 - 实例的配置与插件的配置相等
 */
describe('多实例配置测试 - @142vip/egg-axios', () => {
  process.env.EGG_SERVER_ENV = EGG_SERVER_ENV.AXIOS_MULTIPLE

  it('环境变量初始化测试', () => {
    expect(process.env.EGG_SERVER_ENV).toBe(EGG_SERVER_ENV.AXIOS_MULTIPLE)
  })

  it('实例的配置与插件的配置相等', () => {
    const instanceNames = app.axios.getInstanceNames()
    expect(instanceNames).toEqual([PluginInstanceName.EXAMPLE1, PluginInstanceName.EXAMPLE2])
    for (const [instanceName, client] of Object.entries(axiosMultipleConfig.clients)) {
      const config = app.axios.getInstance(instanceName)?.getConfig()
      expect(config).toMatchObject({
        instanceName,
        timeout: client.timeout,
      })
    }
  })
})
