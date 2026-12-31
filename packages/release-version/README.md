# @142vip/release-version

[![NPM version](https://img.shields.io/npm/v/@142vip/release-version?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/release-version)

用 `releasex` 更新包版本。可以在提交前生成 CHANGELOG、运行测试或构建文档。

## 安装

CLI 全局命令：`releasex` / `release`。

```shell
# npm
npm install @142vip/release-version

# pnpm
pnpm add @142vip/release-version
```

## 发版顺序

在目标包的 `package.json` 中配置生命周期脚本。命令按以下顺序执行：

1. `preversion` → 写入新版本 → 生成可选的 CHANGELOG。
2. 执行 `--execute` 指定的命令，再运行 `version`。需要随版本提交的新增文件，应在这一步明确暂存。
3. 提交、打标签，运行 `postversion`，最后推送。

生命周期脚本在目标包目录中执行。`version` 失败时不会继续提交和打标签，但已写入的版本号和 CHANGELOG 不会回滚。重试前请检查工作区。

## 配置

配置文件名：`releasex`（`defineReleaseXConfig` / `releaseVersionDefaultConfig`）。

默认：`commit: true` `push: true` `tag: true` `confirm: true` `preid: alpha`（CLI）。

## 使用

用 `--dry-run` 查看计划，不写入文件或执行脚本：

```shell
npx releasex -h
npx releasex --dry-run --yes
```

`releaseVersionInfo` 只解析版本。注意：编程接口 `releaseVersionDryRun` 会写入版本并执行准备脚本，只跳过提交、打标签和推送。

```ts
import { releaseApi } from '@142vip/release-version'

const operation = await releaseApi.releaseVersionInfo({ changelog: true })
operation.printReleasePlan()
```

### CLI 主要参数（`releasex -h`）

| 参数 | 说明 |
|------|------|
| `--preid` | 预发布标识（默认 `alpha`） |
| `-c, --commit` | 是否提交（默认 true） |
| `-t, --tag` | 是否打 tag（默认 true） |
| `-p, --push` | 是否推送（默认 true） |
| `-y, --yes` | 跳过发版前确认 |
| `-r, --recursive` | 递归更新子 package.json 版本 |
| `--changelog` | 生成 CHANGELOG.md |
| `-x, --execute` | 升版本后执行命令 |
| `--scopeName` | Monorepo 包名 |
| `--dry-run` | 试运行 |
| `--skip-git-verify` | 跳过 git 钩子 |
| `--ignore-scripts` | 忽略三个生命周期脚本 |

## 升级

自旧版迁移时请对照下表：

| 旧项 | 新项 |
|------|------|
| CLI `bumpx` / `bump` | `releasex` / `release` |
| 配置文件 `bumpx.config.*` | `releasex.config.*` |
| `defineBumpXConfig` | `defineReleaseXConfig` |
| `bumpConfigDefaults` | `releaseVersionDefaultConfig` |
| `getBumpDefaultConfig` | `getReleaseVersionDefaultConfig` |
| `releaseVersionDefaults` | `releaseVersionDefaultConfig` |
| `getReleaseVersionDefaults` | `getReleaseVersionDefaultConfig` |
| `VersionProgressEventEnum` | `VersionProgressEvent` |
| `VersionHooksEnum` | `VersionHooks` |
| `versionBump` | `releaseVersion` |
| `versionBumpDryRun` | `releaseVersionDryRun` |
| `versionBumpInfo` | `releaseVersionInfo` |
| `versionRelease` | `releaseVersion` |
| `versionReleaseDryRun` | `releaseVersionDryRun` |
| `versionReleaseInfo` | `releaseVersionInfo` |
| `VersionBumpOptions` | `ReleaseVersionOptions` |
| `VersionReleaseOptions` | `ReleaseVersionOptions` |
| `ReleaseOperation` | `ReleaseVersionOperation` |
| `buildVersionReleaseOptions`（fairy-cli） | `buildReleaseVersionOptions` |

```shell
# 依赖更新
pnpm upgrade @142vip/release-version
```

## 参考

- [@142vip/release-version](https://www.npmjs.com/package/@142vip/release-version)
- [@142vip/changelog](https://www.npmjs.com/package/@142vip/changelog)

## 证书

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
