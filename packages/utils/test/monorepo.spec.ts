import { join } from 'node:path'
import { afterEach, describe, expect, it, jest } from '@jest/globals'
import { VipMonorepo } from '../src/core/monorepo'
import { VipNodeJS } from '../src/core/nodejs'
import { VipNpm } from '../src/core/npm'

jest.mock('../src/core/package-json', () => ({ VipPackageJSON: {} }))

describe('VipMonorepo.getPackageJSONPathList', () => {
  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('按 pnpm 的实际查询结果返回根包和子包的相对路径，移除重复条目', () => {
    const cwd = VipNodeJS.getProcessCwd()
    const root = { name: 'root', private: true, path: cwd, version: '1.0.0' }
    const app = { ...root, name: 'app', path: join(cwd, 'apps', 'app') }
    jest.spyOn(VipNodeJS, 'existPath').mockReturnValue(true)
    const list = jest.spyOn(VipNpm, 'getPackageJSONByPnpm').mockReturnValue([root, app, app])

    expect(VipMonorepo.getPackageJSONPathList()).toEqual(['package.json', join('apps', 'app', 'package.json')])
    expect(list).toHaveBeenCalledWith(expect.stringContaining('--filter "./**"'))
  })

  it('单包项目不调用 pnpm，当前目录没有清单时返回空列表', () => {
    const exists = jest.spyOn(VipNodeJS, 'existPath').mockImplementation(file => file === 'package.json')
    const list = jest.spyOn(VipNpm, 'getPackageJSONByPnpm').mockReturnValue([])

    expect(VipMonorepo.getPackageJSONPathList()).toEqual(['package.json'])
    exists.mockReturnValue(false)
    expect(VipMonorepo.getPackageJSONPathList()).toEqual([])
    expect(list).not.toHaveBeenCalled()
  })
})
