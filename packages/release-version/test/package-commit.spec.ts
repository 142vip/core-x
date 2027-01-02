import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { expect, it } from '@jest/globals'
import { ReleaseVersionOperation } from '../src/core/releasex-operation'

it('指定子包时只提交版本文件，保留其他已暂存的文件', async () => {
  const repo = mkdtempSync(join(tmpdir(), 'release-version-'))
  const cwd = join(repo, 'packages', 'demo')
  const file = join(cwd, 'package.json')
  const git = (...args: string[]) => execFileSync('git', args, { cwd: repo, encoding: 'utf8' }).trim()
  try {
    mkdirSync(cwd, { recursive: true })
    git('init', '--quiet')
    git('config', 'user.name', 'Test')
    git('config', 'user.email', 'test@example.invalid')
    git('config', 'commit.gpgsign', 'false')
    git('config', 'core.hooksPath', join(repo, '.git', 'empty-hooks'))
    writeFileSync(file, JSON.stringify({ name: 'demo', version: '1.0.0' }))
    git('add', 'packages/demo/package.json')
    git('commit', '-qm', 'initial')
    writeFileSync(join(repo, 'other.md'), 'unrelated')
    git('add', 'other.md')

    const operation = await ReleaseVersionOperation.create({
      cwd,
      commitPackageOnly: true,
      commit: true,
      ignoreScripts: true,
      push: false,
      tag: false,
    })
    operation.state.newVersion = '1.0.1'
    await operation.prepareRelease()
    await operation.finalizeRelease()
    expect(git('diff', '--name-only', 'HEAD^', 'HEAD')).toBe('packages/demo/package.json')
    expect(JSON.parse(git('show', 'HEAD:packages/demo/package.json')).version).toBe('1.0.1')
    expect(git('diff', '--cached', '--name-only')).toBe('other.md')

    // 已在编辑的版本文件不能被发版过程覆盖。
    writeFileSync(file, '{}')
    await expect(operation.prepareRelease()).rejects.toThrow('未提交')
    expect(readFileSync(file, 'utf8')).toBe('{}')
  }
  finally {
    rmSync(repo, { recursive: true, force: true })
  }
})
