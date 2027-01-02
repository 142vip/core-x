# @142vip/release-version

[![npm version](https://img.shields.io/npm/v/@142vip/release-version?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/release-version)

用 `releasex` 更新 npm 包版本，并按需生成变更记录、提交和打标签。

## 安装

```shell
# npm
npm install -D @142vip/release-version

# pnpm
pnpm add -D @142vip/release-version
```

## 快速开始

用 `--dry-run` 查看计划，不写入文件或执行脚本：

```shell
npx releasex -h
npx releasex --dry-run --yes
```

以上命令只预览。正式发版默认会提交、打标签并推送，执行前请确认当前分支和远程仓库。使用 pnpm 时可将 `npx` 换成 `pnpm exec`。

## 常用配置

### 发版顺序

在目标包的 `package.json` 中配置生命周期脚本。命令按以下顺序执行：

1. `preversion` → 写入新版本 → 生成可选的 CHANGELOG。
2. 执行 `--execute` 指定的命令，再运行 `version`。需要随版本提交的新增文件，应在这一步明确暂存。
3. 提交、打标签，运行 `postversion`，最后推送。

生命周期脚本在目标包目录中执行。`version` 失败时不会继续提交和打标签，但已写入的版本号和 CHANGELOG 不会回滚。重试前请检查工作区。

### 预览与脚本调用

`releaseVersionInfo` 只解析版本。注意：编程接口 `releaseVersionDryRun` 会写入版本并执行准备脚本，只跳过提交、打标签和推送。

```ts
import { releaseApi } from '@142vip/release-version'

const operation = await releaseApi.releaseVersionInfo({ changelog: true })
operation.printReleasePlan()
```

用 `--preid` 设置预发布标识，`--changelog` 生成变更记录，`--execute` 在版本更新后执行指定命令。完整选项见 `npx releasex -h`。

单独发布工作区里的某个包时，可在 `releaseApi.releaseVersion` 中指定 `cwd` 和 `commitPackageOnly: true`。Git 只提交该目录的 `package.json`，其他已暂存文件保持原样。

## 参考

- [@142vip/changelog](https://www.npmjs.com/package/@142vip/changelog)

## 许可证

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
