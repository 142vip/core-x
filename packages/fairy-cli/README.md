# @142vip/fairy-cli

[![npm version](https://img.shields.io/npm/v/@142vip/fairy-cli?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/fairy-cli)

用 `fa` 在项目中运行脚本、检查代码和提交信息，也可以预览发版计划。

## 安装

```shell
# npm
npm install -D @142vip/fairy-cli

# pnpm
pnpm add -D @142vip/fairy-cli
```

## 快速开始

在包含 `package.json` 的目录运行。先查看可用命令，再预览镜像同步的请求地址。

```shell
npx fa -h
npx fa run -h
npx fa sync @142vip/utils --dry-run
```

最后一条命令不会发起网络请求。使用 pnpm 时也可以把 `npx fa` 换成 `pnpm exec fa`。

## 常用命令

| 任务 | 命令 | 说明 |
| --- | --- | --- |
| 安装依赖 | `npx fa i` | 默认使用 pnpm，已有锁文件时按锁文件安装 |
| CI 安装 | `npx fa ci` | 使用 `--frozen-lockfile --force`，会执行安装钩子 |
| 检查代码 | `npx fa lint` | 优先使用项目的 ESLint 配置，传 `--fix` 才会修改文件 |
| 执行脚本 | `npx fa run build` | 同名脚本优先读取 `package.json` |
| 校验提交 | `npx fa commit --quiet` | 用于 Git 的 `commit-msg` 钩子，不进入交互提交 |
| 预览发版 | `npx fa release --vip --dry-run` | 在多包仓库中选包并查看计划 |
| 检查技能 | `npx fa ai --check` | 对比项目与已安装的技能文件 |

## 项目配置

在根目录新建 `fairy.config.ts`。命令行显式传入的选项优先于文件中的同名配置。

```ts
import { defineFairyConfig } from '@142vip/fairy-cli'

export default defineFairyConfig({
  commit: {
    scopeGlobs: ['./packages/*'],
    scopes: ['README'],
    quiet: true,
  },
  release: {
    vip: true,
    filter: ['./packages/*'],
  },
  ai: {
    target: '.',
  },
})
```

## 预览发版

在工作区根目录运行。已知包目录时用 `--package`，想从列表中选包时用 `--vip`。

```shell
npx fa release --no-vip --package ./packages/utils --dry-run
npx fa release --vip -F './packages/*' --dry-run
```

第一条命令只读取指定包的版本，目录必须属于当前工作区。`--no-vip` 可以覆盖上面配置中的 `vip: true`。第二条命令会列出匹配的包，选择 `main` 表示根项目。

选好目标版本后，`--dry-run` 只显示计划，不改文件、不执行发版脚本，也不提交或推送。用 `--no-vip --package` 正式发版时，Git 只提交目标包的 `package.json`。请先处理该文件尚未提交的修改。正式发版默认推送到远程。加上 `--no-push` 可关闭 Git 推送，版本更新、脚本和本地提交仍按配置执行。

## 同步 npm 包

已知完整包名时，执行 `npx fa sync @142vip/utils`，不带版本号。命令向 npmmirror 提交任务，约 2 秒后查询日志。

- 不传包名时，停止输入 400 毫秒后搜索 npm。遇到限流或超时，补全包名并确认即可。
- 使用 `npx fa sync --vip` 从当前仓库选包，跳过在线搜索。
- `--dry-run` 不提交任务；省略包名时仍可能联网搜索。

## 参考

- [@142vip/agent-skills](https://www.npmjs.com/package/@142vip/agent-skills)
- [@142vip/release-version](https://www.npmjs.com/package/@142vip/release-version)

## 许可证

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
