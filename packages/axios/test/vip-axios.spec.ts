import { AxiosFactory, createVipAxios, HttpMethod, vipAxios } from '@142vip/axios'
import { describe, expect, it } from '@jest/globals'
import { testAxiosRequests } from './request-cases'

describe('测试vip-axios实例', () => {
  it('测试实例 - 函数', async () => {
    const userConfig = {}
    const vipAxios = createVipAxios(userConfig)

    // 判断两种方式拿到的实例配置是否一致
    expect(vipAxios.getConfig()).toEqual(userConfig)
  })

  it('测试实例 - 构造函数', async () => {
    const userConfig = {}
    const vipAxios = new AxiosFactory(userConfig).createAxiosInstance()
    expect(vipAxios.getConfig()).toEqual(userConfig)
  })

  it('测试实例的默认配置 - 函数', async () => {
    const vipAxios = createVipAxios()

    expect(vipAxios.getConfig()).toBeUndefined()
  })

  it('测试实例的默认配置 - 默认实例', async () => {
    expect(vipAxios.getConfig()).toBeUndefined()
  })
})

describe('测试vipAxios配置', () => {
  it('用户自定义配置 - 空', async () => {
    const userConfig = {}
    const vipAxios = createVipAxios(userConfig)
    const config = vipAxios.getConfig()

    expect(config).toEqual(userConfig)
  })

  it('用户自定义配置 - 方法', async () => {
    const userConfig = {
      method: HttpMethod.PUT,
    }
    const vipAxios = createVipAxios(userConfig)
    const config = vipAxios.getConfig()

    expect(config).toEqual(userConfig)
  })

  it('默认配置', async () => {
    const config = vipAxios.getConfig()

    expect(config).toBeUndefined()
  })
})

describe('vipAxios 网络请求', () => {
  testAxiosRequests(() => vipAxios)
})
