# @142vip/agent-skills

[![NPM version](https://img.shields.io/npm/v/@142vip/agent-skills?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/agent-skills)

通用 Agent Skills 包：同步 `workflow`、`code-dev`、`self-check`、`commit`、`taste`、`impeccable` 到下游项目

## 安装

```shell
# npm
npm install -D @142vip/agent-skills

# pnpm
pnpm add -D @142vip/agent-skills
```

## 功能

- 内置通用 Skill：`workflow`、`code-dev`、`self-check`、`commit`、`taste`、`impeccable`
- 页面与视觉先看 `workflow` 的「页面与视觉」：新建落地页用 `taste`，已有界面打磨用 `impeccable`，不要两个同时改同一屏
- `syncAgentSkills` API：将包内 skills 同步到下游 `.agents/skills/`
- `check` 模式：比对下游镜像与包内 skills 是否一致
- 永不创建 / 覆盖 / 删除下游本地 `business-map`
- CLI：`vip-agent-skills`（亦可通过 `fa ai` 调用）
- 同步后写入基线文件 `.agents/skills/agent-skills.json`

## 页面技能怎么用

同步到下游 `.agents/skills/` 之后，对模型直接说技能名。先选一个，不要让 `taste` 和 `impeccable` 改同一屏。仓库要求保持现有结构和文案时，只用 `impeccable`。

| 怎么说 | 什么时候用 |
|--------|------------|
| 使用 taste | 从零新做对外落地页或公司站，并且允许更换信息架构和文案 |
| 使用 impeccable | 已有页面上的打磨：间距、对齐、多端、文案、空态和报错 |

`impeccable` 可以在技能名后面加动作：`layout` 管间距和对齐，`polish` 做交付前收尾，`adapt` 管多端，`clarify` 管界面文案，`harden` 管空态和报错，`critique` 只评审、不改代码。

```text
使用 impeccable 打磨官网首页的播放器切换条。
只动这一块，保持现有页面结构和文案。
切换条中线对齐右侧介绍卡的中部。桌面和移动端都要看。
```

```text
使用 impeccable layout，把折叠面板和页脚的间距加大约 10px。移动端用同一个间距。
```

```text
使用 impeccable critique 看管理后台的列表页。先给结论，先不改代码。
```

```text
使用 taste 新做一页对外落地页。可以换信息架构和文案。不要改现有产品页面。
```

点名页面和那一块，写上不能动的东西，给一个对照，一次只改一块，改完看正在跑的页面。

## 配置

可选环境变量：

| 变量 | 说明 |
|------|------|
| `AGENT_SKILLS_TARGET` | 未传 `--target` 时的下游项目根目录 |

## 使用

CLI 同步到当前项目：

```shell
pnpm exec vip-agent-skills --target .
```

校验漂移（不一致时 exit 1）：

```shell
pnpm exec vip-agent-skills --target . --check
```

编程式 API：

```ts
import { syncAgentSkills } from '@142vip/agent-skills'

const result = syncAgentSkills({
  target: '/path/to/repo',
  dryRun: false,
  check: false,
  force: false,
})

console.log(result.synced, result.dest, result.ok)
```

通过 `@142vip/fairy-cli`：

```shell
fa ai -t .
fa ai --check -t .
```

## 升级

```shell
# 依赖更新
pnpm upgrade @142vip/agent-skills
```

## 参考

- [@142vip/agent-skills](https://www.npmjs.com/package/@142vip/agent-skills)
- [@142vip/fairy-cli](https://www.npmjs.com/package/@142vip/fairy-cli)

## 证书

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
