# @142vip/copyright

[![npm version](https://img.shields.io/npm/v/@142vip/copyright?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/copyright)

从源代码目录生成软件著作权申请用的 Word 文档。

## 安装

```shell
# npm
npm install -D @142vip/copyright

# pnpm
pnpm add -D @142vip/copyright
```

## 快速开始

在项目根目录运行，示例只扫描 `src` 下的 TypeScript 文件。

```ts
import { CopyrightFileType, VipCopyright } from '@142vip/copyright'

await VipCopyright.quickGenerateDocx({
  copyrightTitle: '示例业务平台',
  copyrightVersion: 'V1.0',
  sourceCodeDir: './src',
  fileType: CopyrightFileType.TYPESCRIPT,
})
```

当前目录会生成三份 `.docx`：前 30 页、后 30 页和合并版。提交材料前请检查页数，并移除源码中的凭证和个人信息。

## 常用配置

`CopyrightOptions`（可选）：

| 字段 | 默认 | 说明 |
|------|------|------|
| `maxLineCountInPage` | `50` | 每页最大代码行数 |
| `maxScanSourceLineCount` | `2000` | 从头部或尾部扫描的行数上限 |
| `logger` | `false` | 终端打印路径与统计 |

本工具要求软件名称以「平台」或「系统」结尾；版本号须以 `V` 开头（如 `V1.0`）。

```ts
import { CopyrightFileType, VipCopyright } from '@142vip/copyright'

const generator = new VipCopyright('图书管理系统', 'V1.0', { logger: true })
await generator.generateDocx('./src', CopyrightFileType.TYPESCRIPT)
```

## 参考

- [中国版权保护中心](https://www.ccopyright.com.cn/)

## 许可证

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
