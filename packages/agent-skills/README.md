# @142vip/agent-skills

[![npm version](https://img.shields.io/npm/v/@142vip/agent-skills?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/agent-skills)

把代码开发、自检和框架使用指南同步到项目的 `.agents/skills/`。团队成员和 CI 可以用同一条命令检查文件是否一致。

## 安装

```shell
# npm
npm install -D @142vip/agent-skills

# pnpm
pnpm add -D @142vip/agent-skills
```

## 快速开始

在项目根目录先预览，再同步。已有的同名技能会被更新，项目自己的业务说明请放在 `business-map`。

```shell
pnpm exec vip-agent-skills --help
pnpm exec vip-agent-skills --target . --dry-run
pnpm exec vip-agent-skills --target .
pnpm exec vip-agent-skills --target . --check
```

使用 npm 时，把 `pnpm exec` 换成 `npx`。检查不一致时命令返回退出码 `1`，可用于 CI。已安装 `@142vip/fairy-cli` 的项目也可以使用 `npx fa ai` 和 `npx fa ai --check`。

## 常用配置

未指定 `--target` 时，可以用 `AGENT_SKILLS_TARGET` 设置项目目录。

### 按任务选择指南

- 改代码：`workflow` 确定范围，`code-dev` 查找可复用的接口，`self-check` 检查构建和测试，`commit` 整理提交。
- 建文档站：`vitepress` 和 `vuepress` 分别提供站点配置、导航和本地预览示例。
- 开发服务：`egg` 介绍插件和实例挂载，`nest` 介绍启动配置、日志与数据模块。
- 设计页面：新建落地页用 `taste`，调整已有界面用 `impeccable`。
- 处理日志和配置：`sensitive-info` 说明哪些信息应先脱敏。

### 从脚本同步

```ts
import { syncAgentSkills } from '@142vip/agent-skills'

const result = syncAgentSkills({
  target: '.',
  dryRun: false,
  check: false,
  force: false,
})

console.log(result.synced, result.dest, result.ok)
```

## 参考

- [@142vip/fairy-cli](https://www.npmjs.com/package/@142vip/fairy-cli)

## 许可证

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
