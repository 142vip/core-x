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

在 Git 仓库中运行，把示例标签换成项目里已有的两个标签。

```shell
npx changelog -h
npx changelog --from v1.0.0 --to v1.1.0 --output CHANGELOG.md --dry-run
```

确认预览后去掉 `--dry-run`，将结果写入 `CHANGELOG.md`。使用 pnpm 时可运行 `pnpm exec changelog`。

## 常用配置

- `--scopeName`：在多包仓库中按包名筛选。
- `--github`：指定 GitHub 仓库，格式为 `owner/repo`。
- `--prerelease`：将 GitHub Release 标记为预发布版本。

创建 GitHub Release 时，通过环境变量 `GITHUB_TOKEN` 或 `TOKEN` 提供凭证。不要将令牌写进脚本。

## 参考

- [Conventional Commits](https://www.conventionalcommits.org/)
- [GitHub Releases API](https://docs.github.com/en/rest/releases)

## 许可证

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
