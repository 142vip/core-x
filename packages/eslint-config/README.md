# @142vip/eslint-config

[![npm version](https://img.shields.io/npm/v/@142vip/eslint-config?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/eslint-config)

在 ESLint 的扁平配置中启用 JavaScript、TypeScript 和 Vue 规则。

## 安装

```shell
# npm
npm install -D @142vip/eslint-config eslint

# pnpm
pnpm add -D @142vip/eslint-config eslint
```

## 快速开始

在项目根目录新建 `eslint.config.mjs`：

```ts
import { defineVipEslintConfig } from '@142vip/eslint-config'

export default defineVipEslintConfig()
```

检查当前目录，下面两条命令任选一条。

```shell
npx eslint .
pnpm exec eslint .
```

## 常用配置

不带 `files` 的 `rules` 全局生效：

```js
import { defineVipEslintConfig } from '@142vip/eslint-config'

export default defineVipEslintConfig({
  rules: {
    'no-console': 'off',
  },
})
```

只作用于部分文件时带上 `files`，或从第二个参数传入。例如，只在 Vue 单文件组件中检查组件名称：

```js
import { defineVipEslintConfig } from '@142vip/eslint-config'

export default defineVipEslintConfig({
  files: ['**/*.vue'],
  rules: {
    'vue/multi-word-component-names': ['warn', {
      ignores: ['index', 'App', 'Register', '[id]', '[url]'],
    }],
    'vue/component-name-in-template-casing': ['warn', 'PascalCase', {
      registeredComponentsOnly: false,
      ignores: ['/^icon-/'],
    }],
  },
})
```

## 参考

- [@antfu/eslint-config](https://github.com/antfu/eslint-config)

## 许可证

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
