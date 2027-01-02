# @142vip/nest-logger

[![npm version](https://img.shields.io/npm/v/@142vip/nest-logger?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/nest-logger)

在 NestJS 中使用 Pino 记录请求和业务日志。

## 安装

```shell
# npm
npm install @142vip/nest-logger @142vip/nest

# pnpm
pnpm add @142vip/nest-logger @142vip/nest
```

## 快速开始

在根模块注册终端输出：

```ts
import { LoggerLevelEnum, NestLoggerModule } from '@142vip/nest-logger'
import { Module } from '@nestjs/common'

@Module({
  imports: [
    NestLoggerModule.register({
      consoleLogger: { level: LoggerLevelEnum.info },
    }),
  ],
})
export class AppModule {}
```

在服务中注入日志实例。调用 `list()` 时，终端会输出一条带服务名称的日志。

```ts
import { InjectLogger, NestLogger } from '@142vip/nest-logger'
import { Injectable } from '@nestjs/common'

@Injectable()
export class ArticleService {
  constructor(@InjectLogger(ArticleService.name) private readonly logger: NestLogger) {}

  list() {
    this.logger.info('查询文章列表')
    return []
  }
}
```

## 常用配置

如需同时记录框架日志，在 `NestFactory.create()` 返回应用实例后调用 `NestLoggerModule.useLogger(app)`。使用 `@142vip/nest-starter` 时，可设置 `starter.enableLogger: true`，不必重复注册。

## 参考

- [nestjs-pino](https://github.com/iamolegga/nestjs-pino)

## 许可证

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
