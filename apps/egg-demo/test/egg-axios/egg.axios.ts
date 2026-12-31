import type { VipAxiosInstance } from '@142vip/axios'
import type { EggPluginInstance } from '@142vip/egg/src/egg.interface'
import { PluginLoadType } from '@142vip/egg'
import { expect } from '@jest/globals'
import { app } from 'egg-mock/bootstrap'
import { testAxiosRequests } from '../../../../packages/axios/test/request-cases'
import { PluginInstanceName } from '../plugin.config'

/**
 * @142vip/egg-axios 插件默认配置
 */
// eslint-disable-next-line ts/no-require-imports
export const defaultPluginConfig = require('@142vip/egg-axios/config/config.default').axios

export const axiosSimpleConfig = {
  client: {
    headers: {
      common: {
        'Content-Type': 'application/json; charset=UTF-8',
      },
    },
    timeout: 6000,
  },
}

export const axiosMultipleConfig = {
  clients: {
    example1: {
      headers: {
        common: {
          'Content-Type': 'application/json; charset=UTF-8',
        },
      },
      timeout: 7000,
    },
    example2: {
      headers: {
        common: {
          'Content-Type': 'application/json; charset=UTF-8',
        },
      },
      timeout: 8000,
    },
  },
}

export function testVipAxios(type: PluginLoadType, instanceName: string = PluginInstanceName.DEFAULT) {
  const expectedNames = type === PluginLoadType.SIMPLE
    ? [PluginInstanceName.DEFAULT]
    : [PluginInstanceName.EXAMPLE1, PluginInstanceName.EXAMPLE2]

  testAxiosRequests(() => {
    const plugin: EggPluginInstance<VipAxiosInstance> = app.axios
    expect(plugin.getInstanceNames()).toEqual(expectedNames)
    const client = plugin.getInstance(instanceName)
    if (!client)
      throw new Error(`未加载 Axios 实例：${instanceName}`)
    return client
  })
}
