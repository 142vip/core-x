import type { AxiosAdapter, CreateAxiosDefaults } from '@142vip/axios'
import { AxiosError, HttpMethodLower, HttpStatus } from '@142vip/axios'
import { VipConsole, VipInquirer, VipMonorepo, VipNodeJS, VipPackageCliCommander } from '@142vip/utils'
import { beforeEach, describe, expect, it, jest } from '@jest/globals'

import { syncMain } from '../src/commands/sync'
import { findCommand, runCliArgv } from './helpers/command-runner'

// 仅替换传输层，保留客户端对配置、取消信号和响应的处理。
const mockAdapter = jest.fn<AxiosAdapter>()
jest.mock('@142vip/axios', () => {
  const actual = jest.requireActual<typeof import('@142vip/axios')>('@142vip/axios')
  const adapter: AxiosAdapter = async config => await mockAdapter(config)
  return {
    ...actual,
    createVipAxios: (config: CreateAxiosDefaults) => actual.createVipAxios({ ...config, adapter }),
  }
})

jest.mock('@142vip/utils', () => {
  const actual = jest.requireActual<typeof import('@142vip/utils')>('@142vip/utils')
  return {
    ...actual,
    VipInquirer: {
      ...actual.VipInquirer,
      promptSearch: jest.fn(),
    },
    VipMonorepo: {
      ...actual.VipMonorepo,
      getPkgNames: jest.fn(() => ['@142vip/utils']),
    },
    vipLogger: {
      ...actual.vipLogger,
      log: jest.fn(),
      logByBlank: jest.fn(),
      println: jest.fn(),
    },
    VipConsole: {
      ...actual.VipConsole,
      log: jest.fn(),
      error: jest.fn(),
    },
    VipNodeJS: {
      ...actual.VipNodeJS,
      existErrorProcess: jest.fn(),
    },
  }
})

describe('syncMain', () => {
  const promptSearch = jest.mocked(VipInquirer.promptSearch)

  beforeEach(() => {
    jest.clearAllMocks()
    mockAdapter.mockReset()
    promptSearch.mockReset()
  })

  function reply(data: object | string, status = HttpStatus.OK) {
    mockAdapter.mockImplementationOnce(async (config) => {
      const response = { config, data, status, headers: {}, statusText: '' }
      if (!config.validateStatus?.(status))
        throw new AxiosError('Request failed', AxiosError.ERR_BAD_REQUEST, config, undefined, response)
      return response
    })
  }

  async function getSearchSource() {
    promptSearch.mockResolvedValueOnce('@142vip/utils')
    const program = new VipPackageCliCommander('fa', '1.0.0')
    await syncMain(program)
    await runCliArgv(program, ['sync', '--dry-run'])
    return promptSearch.mock.calls[0]![1]
  }

  it('注册 sync 子命令', async () => {
    const program = new VipPackageCliCommander('fa', '1.0.0')
    await syncMain(program)
    expect(findCommand(program, 'sync').name()).toBe('sync')
  })

  it('vip 模式无包名时从 Monorepo 选择并发起同步', async () => {
    promptSearch.mockResolvedValueOnce('@142vip/utils')
    reply({ ok: true, id: 'sync-id' })
    reply({ ok: true, logUrl: 'https://log' })
    reply('sync done')

    const program = new VipPackageCliCommander('fa', '1.0.0')
    await syncMain(program)
    await runCliArgv(program, ['sync', '--vip'])

    expect(promptSearch).toHaveBeenCalled()
    expect(VipMonorepo.getPkgNames).toHaveBeenCalledWith('./packages/*')
    expect(VipConsole.log).toHaveBeenCalledWith('sync done')
    expect(mockAdapter.mock.calls.map(([config]) => [config.method, config.url])).toEqual([
      [HttpMethodLower.PUT, 'https://registry-direct.npmmirror.com/-/package/@142vip/utils/syncs'],
      [HttpMethodLower.GET, 'https://registry.npmmirror.com/-/package/@142vip/utils/syncs/sync-id'],
      [HttpMethodLower.GET, 'https://log'],
    ])
  })

  it('快速输入时取消旧搜索，只请求最后输入的关键词', async () => {
    const source = await getSearchSource()
    const previous = new AbortController()
    const pending = source('@142vip/ut', previous)
    previous.abort()
    await expect(pending).resolves.toEqual([])

    const current = new AbortController()
    reply({ objects: [{ package: { name: '@142vip/utils' } }] })
    const choices = await source('@142vip/uti', current)
    expect(choices).toMatchObject([{ value: '@142vip/utils' }])
    expect(mockAdapter).toHaveBeenCalledTimes(1)
    expect(mockAdapter.mock.calls[0]?.[0]).toMatchObject({
      url: 'https://registry.npmjs.org/-/v1/search',
      params: { text: '@142vip/uti', size: 20 },
      httpVersion: 1,
      signal: expect.objectContaining({ aborted: false }),
    })
  })

  it('npm 限流后允许继续输入包名，不显示错误页或反复请求', async () => {
    const source = await getSearchSource()
    const controller = new AbortController()
    reply('<html>Cloudflare</html>', HttpStatus.TOO_MANY_REQUESTS)
    const partial = await source('@142vip/ut', controller)
    expect(partial).toMatchObject([{ value: '@142vip/ut', description: expect.stringContaining('HTTP 429') }])
    expect(JSON.stringify(partial)).not.toContain('Cloudflare')
    const complete = await source('@142vip/utils', controller)
    expect(complete).toMatchObject([{ value: '@142vip/utils' }])
    const incomplete = await source('@142vip/', controller)
    expect(incomplete).toEqual([])
    expect(mockAdapter).toHaveBeenCalledTimes(1)
  })

  it('指定包名并使用 --dry-run 时既不搜索也不请求镜像站', async () => {
    const program = new VipPackageCliCommander('fa', '1.0.0')
    await syncMain(program)
    await runCliArgv(program, ['sync', '@142vip/utils', '--dry-run'])
    expect(promptSearch).not.toHaveBeenCalled()
    expect(mockAdapter).not.toHaveBeenCalled()
  })

  it('日志请求失败时由命令报告错误，不打印 HTML', async () => {
    reply({ ok: true, id: 'sync-id' })
    reply({ ok: true, logUrl: 'https://log' })
    reply('<html>Cloudflare</html>', HttpStatus.TOO_MANY_REQUESTS)
    const program = new VipPackageCliCommander('fa', '1.0.0')
    await syncMain(program)
    await runCliArgv(program, ['sync', '@142vip/utils'])
    expect(VipConsole.error).toHaveBeenCalledWith('同步失败：HTTP 429')
    expect(VipNodeJS.existErrorProcess).toHaveBeenCalledTimes(1)
  })
})
