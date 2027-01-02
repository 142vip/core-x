# @142vip/nest-starter

[![npm version](https://img.shields.io/npm/v/@142vip/nest-starter?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/nest-starter)

用一份配置启动 NestJS 应用，按需接入日志、Swagger、Redis 和 TypeORM。

## 安装

```shell
# npm
npm install @142vip/nest-starter @142vip/nest @142vip/nest-logger @142vip/nest-redis @142vip/nest-typeorm @142vip/utils

# pnpm
pnpm add @142vip/nest-starter @142vip/nest @142vip/nest-logger @142vip/nest-redis @142vip/nest-typeorm @142vip/utils
```

## 快速开始

在已有 NestJS 项目的根目录创建 `config/config.js`。只启动 HTTP 服务时，先配置端口即可。

```js
module.exports = {
  starter: { port: 3000 },
}
```

在 `src/main.ts` 中传入项目的根模块和配置类：

```ts
import { NestAppConfig, NestStarter } from '@142vip/nest-starter'
import { AppModule } from './app.module'

void NestStarter.getInstance().start(AppModule, NestAppConfig)
```

按原项目的启动方式运行。未设置 `NODE_ENV=local` 时，启动器读取 `config/config.js` 并监听配置的端口。

## 常用配置

### 本地开发

在 `config/local.config.js` 中导出相同结构的对象。编译项目后，可以指定环境并跳过交互选择：

```shell
NODE_ENV=local RUN_ENV=local node dist/main.js
```

### 可选模块

- `starter.enableLogger`：启用日志。
- `starter.enableSwagger` 和 `starter.swagger`：开启并配置接口文档。
- `starter.redis` 和 `starter.typeorm`：配置后自动注册相应模块。连接信息从环境变量读取。

如果业务模块要根据配置决定加载哪些子模块，可在 `AppModule` 上实现静态方法 `register()`。启动器会先加载配置，再调用该方法。

## 参考

- [@142vip/nest](https://www.npmjs.com/package/@142vip/nest)

## 许可证

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
