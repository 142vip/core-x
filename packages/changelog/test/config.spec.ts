import { vipConfig, VipGit } from '@142vip/utils'
import { afterEach, describe, expect, it, jest } from '@jest/globals'
import { ChangelogDefaultConfig, parseCliOptions } from '../src/core/config'

const baseCliOptions = {
  from: 'v0.1.0',
  to: 'v1.0.0',
  github: '142vip/core-x',
  name: 'v1.0.0',
}

describe('ChangelogDefaultConfig', () => {
  it('默认 prerelease 为 false（GitHub Latest）', () => {
    expect(ChangelogDefaultConfig.prerelease).toBe(false)
  })
})

describe('parseCliOptions', () => {
  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('--github 优先于配置文件，指定仓库后无需读取 origin', () => {
    jest.spyOn(vipConfig, 'loadConfig').mockReturnValue({ repo: 'config/project' })
    const readOrigin = jest.spyOn(VipGit, 'getGitHubRepo').mockReturnValue('origin/project')
    expect(parseCliOptions(baseCliOptions).repo).toBe('142vip/core-x')
    expect(readOrigin).not.toHaveBeenCalled()
  })

  it('未指定 --github 时先用配置文件，缺少 repo 时再读取 origin', () => {
    const options = { ...baseCliOptions, github: undefined }
    jest.spyOn(vipConfig, 'loadConfig').mockReturnValueOnce({ repo: 'config/project' }).mockReturnValue(undefined)
    const readOrigin = jest.spyOn(VipGit, 'getGitHubRepo').mockReturnValue('origin/project')
    expect(parseCliOptions(options).repo).toBe('config/project')
    expect(readOrigin).not.toHaveBeenCalled()
    expect(parseCliOptions(options).repo).toBe('origin/project')
    expect(readOrigin).toHaveBeenCalledWith('github.com')
  })

  it('未传 prerelease 时按目标版本推断（稳定版为 Latest）', () => {
    const config = parseCliOptions(baseCliOptions)
    expect(config.prerelease).toBe(false)
    expect(config.from).toBe('v0.1.0')
    expect(config.to).toBe('v1.0.0')
    expect(config.repo).toBe('142vip/core-x')
  })

  it('未传 prerelease 时 alpha 标签推断为预发布', () => {
    const config = parseCliOptions({
      ...baseCliOptions,
      to: 'v0.0.1-alpha.44',
      name: 'v0.0.1-alpha.44',
    })
    expect(config.prerelease).toBe(true)
  })

  it('CLI 传入 prerelease 可覆盖为 true', () => {
    const config = parseCliOptions({
      ...baseCliOptions,
      prerelease: true,
    })
    expect(config.prerelease).toBe(true)
  })

  it('CLI 传入 prerelease false 保持 Latest', () => {
    const config = parseCliOptions({
      ...baseCliOptions,
      prerelease: false,
    })
    expect(config.prerelease).toBe(false)
  })
})
