import { describe, expect, it, jest } from '@jest/globals'
import { VipExecutor } from '../src/core/exec'
import { VipNpm } from '../src/core/npm'

jest.mock('../src/core/exec', () => ({ VipExecutor: { getCommandTrimResponse: jest.fn() } }))
jest.mock('../src/core/package-json', () => ({ VipPackageJSON: {} }))

describe('VipNpm.isBarePackageName', () => {
  it.each(['vue', 'x', 'lodash.get', '@142vip/release-version', '@scope/my_pkg'])('接受包名 %s', (name) => {
    expect(VipNpm.isBarePackageName(name)).toBe(true)
  })

  it.each(['', '@scope', '@scope/', '../utils', 'a/b', 'vue@3', '@scope/pkg@next', 'a b', 'x?y'])('拒绝 %s', (name) => {
    expect(VipNpm.isBarePackageName(name)).toBe(false)
  })
})

describe('VipNpm 工具检测', () => {
  it.each([
    { command: 'npm -v', version: VipNpm.getNpmVersion, exists: VipNpm.isExistNpm },
    { command: 'pnpm -v', version: VipNpm.getPnpmVersion, exists: VipNpm.isExistPnpm },
    { command: 'turbo --version', version: VipNpm.getTurboPackVersion, exists: VipNpm.isExistTurboPack },
  ])('$command 只在命令成功且有输出时返回带 v 的版本号', async ({ command, version, exists }) => {
    const execute = jest.mocked(VipExecutor.getCommandTrimResponse)
    execute.mockResolvedValue('1.2.3')
    await expect(version()).resolves.toBe('v1.2.3')
    expect(execute).toHaveBeenLastCalledWith(command)

    execute.mockResolvedValue(null)
    await expect(version()).resolves.toBeNull()
    await expect(exists()).resolves.toBe(false)

    execute.mockResolvedValue('')
    await expect(exists()).resolves.toBe(false)
  })
})
