import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { describe, expect, it } from '@jest/globals'
import { CORE_SKILL_NAMES } from '../src/core/constants'

const skillsRoot = join(__dirname, '..', 'skills')
const visualSkills = ['taste', 'impeccable'] as const
const hostFrontmatterPattern = /^\s*hooks\s*:/m

function listDocFiles(dir: string): string[] {
  const files: string[] = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) {
      files.push(...listDocFiles(full))
    }
    else if (/\.(?:md|toml|ya?ml)$/.test(entry.name)) {
      files.push(full)
    }
  }
  return files
}

function readFrontmatter(content: string): string {
  const matched = /^---\n([\s\S]*?)\n---/.exec(content)
  return matched?.[1] ?? ''
}

describe('skill 通用化约定', () => {
  it.each(['vitepress', 'egg', 'nest'])('%s 起步项目可从指南定位，且不会注册成工作区包', (name) => {
    const dir = join(skillsRoot, name)
    const starter = join(dir, 'assets', 'starter')
    const manifest: unknown = JSON.parse(readFileSync(join(starter, 'package.json.tpl'), 'utf8'))
    expect(manifest).toMatchObject({
      private: true,
      [name === 'vitepress' ? 'devDependencies' : 'dependencies']: expect.objectContaining({
        [`@142vip/${name}`]: expect.stringMatching(/\S/),
      }),
    })
    expect(existsSync(join(starter, 'package.json'))).toBe(false)
    for (const file of listDocFiles(dir).filter(path => path.endsWith('.md'))) {
      const doc = readFileSync(file, 'utf8')
      for (const [, target] of doc.matchAll(/\]\(((?:\.\.?\/|assets\/|references\/)[^#)]+)\)/g)) {
        expect(existsSync(join(dirname(file), target))).toBe(true)
      }
    }
  })

  it('所有通用 skill 都有带 name 与 description 的 SKILL.md', () => {
    for (const name of CORE_SKILL_NAMES) {
      const skillFile = join(skillsRoot, name, 'SKILL.md')
      expect(existsSync(skillFile)).toBe(true)
      const frontmatter = readFrontmatter(readFileSync(skillFile, 'utf8'))
      expect(frontmatter).toMatch(/^name:\s*\S/m)
      expect(frontmatter).toMatch(/^description:/m)
    }
  })

  it('视觉技能声明跨 Agent 通用执行协议与技能目录占位符', () => {
    for (const name of visualSkills) {
      const content = readFileSync(join(skillsRoot, name, 'SKILL.md'), 'utf8')
      expect(content).toContain('通用执行协议')
      expect(content).toContain('<skill-dir>')
    }
  })

  it('不绑定宿主专属生命周期钩子 frontmatter', () => {
    for (const name of CORE_SKILL_NAMES) {
      const frontmatter = readFrontmatter(readFileSync(join(skillsRoot, name, 'SKILL.md'), 'utf8'))
      expect(frontmatter).not.toMatch(hostFrontmatterPattern)
    }
  })

  it('视觉技能文档不硬编码下游镜像脚本路径', () => {
    const violations: string[] = []
    for (const name of visualSkills) {
      for (const file of listDocFiles(join(skillsRoot, name))) {
        if (readFileSync(file, 'utf8').includes(`.agents/skills/${name}/scripts`)) {
          violations.push(file)
        }
      }
    }
    expect(violations).toEqual([])
  })
})
