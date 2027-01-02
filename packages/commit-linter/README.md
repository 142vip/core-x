# @142vip/commit-linter

[![npm version](https://img.shields.io/npm/v/@142vip/commit-linter?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/commit-linter)

在 Git 钩子或 Node.js 脚本中检查提交信息的格式、类型和作用域。

## 安装

```shell
# npm
npm install -D @142vip/commit-linter

# pnpm
pnpm add -D @142vip/commit-linter
```

## 快速开始

```ts
import { commitLinter } from '@142vip/commit-linter'

const message = commitLinter({
  scopes: ['utils'],
  commit: 'feat(utils): 增加日期格式转换',
})
console.log(message.scope) // utils
```

只传 `commit` 时仅检查提交格式。传入 `types`、`scopes` 或 `verify` 中的任一项后，还会检查类型、作用域和标题长度（5–100 个字符）。自定义类型和作用域会追加到默认列表中。

校验失败时进程以退出码 `1` 结束。自定义 `verify` 返回 `false` 或抛出异常也会导致校验失败。

## 常用配置

在项目根目录创建 `commit-linter.config.ts`：

```ts
import { defineVipCommitLinterConfig } from '@142vip/commit-linter'

export default defineVipCommitLinterConfig({
  scopeGlobs: ['./packages/*'],
  scopes: ['@142vip/utils', 'README', 'CHANGELOG'],
  verify: ({ subject }) => subject != null && !subject.includes('WIP'),
})
```

脚本可用 `loadCommitLinterConfig()` 读取配置。`scopeGlobs` 由 `@142vip/fairy-cli` 的 `fa commit` 展开；直接调用 `commitLinter` 时请传入明确的 `scopes`。

## 参考

- [@142vip/utils](https://www.npmjs.com/package/@142vip/utils)
- [@142vip/fairy-cli](https://www.npmjs.com/package/@142vip/fairy-cli)

## 许可证

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2022-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
