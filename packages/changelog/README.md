# @142vip/changelog

[![npm version](https://img.shields.io/npm/v/@142vip/changelog?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/changelog)

从 Git 提交生成 Markdown 变更记录，可按版本标签或包名筛选。

## 安装

```shell
# npm
npm install -D @142vip/changelog

# pnpm
pnpm add -D @142vip/changelog
```

## 快速开始

在 Git 仓库中运行，把示例中的两个标签换成项目已有的标签。`--dry-run` 只预览变更记录，不写文件，也不创建或更新 GitHub Release。

```shell
npx changelog -h
npx changelog --from v1.0.0 --to v1.1.0 --output CHANGELOG.md --dry-run
```

去掉 `--dry-run` 后，命令会先写入 `--output` 指定的文件，再尝试创建或更新 GitHub Release。未提供令牌时，命令会报错退出，已写入的文件会保留。

如果只想更新本地文件，可以在 Node.js 脚本中调用 `writeChangelogFile`。

```ts
import { changelogApi } from '@142vip/changelog'

await changelogApi.writeChangelogFile({
  from: 'v1.0.0',
  to: 'v1.1.0',
  output: 'CHANGELOG.md',
})
```

## 常用配置

- 在多包仓库中，用 `--scopeName` 按提交的作用域筛选记录。
- 用 `--github owner/repo` 指定目标仓库。省略时，先读取配置文件中的 `repo`，再尝试从 Git 远程地址 `origin` 解析。
- 默认根据目标标签判断是否为预发布版本。加上 `--prerelease` 可将 GitHub Release 标记为预发布。

创建 GitHub Release 时，通过环境变量 `GITHUB_TOKEN` 或 `TOKEN` 提供凭证。不要将令牌写进脚本。

## 参考

- [Conventional Commits](https://www.conventionalcommits.org/)
- [GitHub Releases API](https://docs.github.com/en/rest/releases)

## 许可证

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
