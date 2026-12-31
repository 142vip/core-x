# egg-demo

`@142vip/egg`相关包和插件的使用Demo

## 依赖下载

```bash
npm install

# 项目根目录使用pnpm
pnpm install

# 仓库根目录
npx fa ci
```

## 项目启动

```bash
# 开发环境
npm run dev

# 生产环境
npm run start
```

## 单元测试

Axios 的单实例和多实例请求共用本地 HTTP 用例。每组测试使用系统分配的临时端口，不依赖外部服务。

gRPC 用例共用 `50003`，脚本使用 `--runInBand` 串行，避免端口占用。

```bash
pnpm test
pnpm test:coverage
```

## 证书

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
