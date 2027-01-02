# @142vip/_example

技术说明。不随 npm 发布。

## 定位

<!-- package-description -->私有模板，供 `./scripts/npm-pkg` 生成新包。

## 功能

- 入口：`src/index.ts` 通过 `src/core/index.ts` 导出 `src/core/example.ts`。
- `createExampleMessage(name: string): string` 返回包含包名和输入名字的字符串，不读写文件。

## 配置

无运行时配置。发布入口和文件范围见 `package.json` 的 `exports`、`files`。

## 最佳实践

替换示例函数时同步修改入口、README 的调用示例和测试。新增 Node.js 依赖前确认是否需要浏览器入口。

## 构建

`pnpm --dir packages/_example build` 使用 unbuild 输出 ESM、CommonJS 和类型声明。

## 验证

```shell
pnpm --dir packages/_example typecheck
pnpm --dir packages/_example build
npm pack ./packages/_example --dry-run --ignore-scripts
```
