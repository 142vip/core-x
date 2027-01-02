import { describe, expect, it, jest } from '@jest/globals'
import { VipNpm } from '../src/core/npm'

jest.mock('../src/core/package-json', () => ({ VipPackageJSON: {} }))

describe('VipNpm.isBarePackageName', () => {
  it.each(['vue', 'x', 'lodash.get', '@142vip/release-version', '@scope/my_pkg'])('接受包名 %s', (name) => {
    expect(VipNpm.isBarePackageName(name)).toBe(true)
  })

  it.each(['', '@scope', '@scope/', '../utils', 'a/b', 'vue@3', '@scope/pkg@next', 'a b', 'x?y'])('拒绝 %s', (name) => {
    expect(VipNpm.isBarePackageName(name)).toBe(false)
  })
})
