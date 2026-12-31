# 模块接线与排错

## 从启动顺序判断配置问题

`NestStarter.start(AppModule, Config)` 先选配置文件，再按 schema 加载，绑定配置后才解析业务模块。最后创建应用、注册健康检查并监听 `starter.port`。它返回 `Promise<void>`，不能接着调用 `app.listen()`。

- 配置目录按进程工作目录找。模板的 [config/config.js](../assets/starter/config/config.js) 使用 `module.exports`，最少要有数字类型的 `starter.port`。部署时保留应用根的 `config/`，只复制 `dist/` 会找不到文件。
- 仅 `NODE_ENV=local` 走开发文件选择。创建独立的 `config/local.config.js` 后可用 `NODE_ENV=local RUN_ENV=local pnpm start`。优先级为 `RUN_ENV`、`DEV_CONFIG`、`NEST_DEV_CONFIG`，值用文件名前缀。没有显式值时可能复用上次选择。其他环境（包括 test）默认读取 `config.js`，不要指望自动合并开发文件。
- 服务构造器里注入 `StarterConfig`，不要在文件顶层读取代理。若模块需要按配置启用，使用下例。注意真实导出拼作 **nestStaterConfig**。没有 Redis 配置时连依赖它的业务模块都不加载。

```ts
import type { DynamicModule } from '@nestjs/common'
import { nestStaterConfig } from '@142vip/nest-starter'
import { Module } from '@nestjs/common'
import { CachedNotesModule } from './cached-notes.module'
import { NotesModule } from './notes.module'

@Module({})
export class AppModule {
  static register(): DynamicModule {
    const imports = [NotesModule]
    if (nestStaterConfig.redis != null)
      imports.push(CachedNotesModule)
    return { module: AppModule, imports }
  }
}
```

上例用于已有这两个模块的项目。合入已有根模块时保留原来的管道和提供者。传给 `start` 的仍是 `AppModule`，不是提前求值的 `AppModule.register()`。不要把整个配置对象返回给浏览器。

## 哪些能力已经注册

| 需求 | 做法 | 容易漏掉的条件 |
| --- | --- | --- |
| HTTP 响应 | `@142vip/nest` 的 `ApiResponseObject(Vo)`、`ApiResponseList(Vo)`、`ApiResponsePagination(Vo)` 分别接对象、数组、分页。无业务数据用 `ApiResponseNull()`。 | Starter 已注册 `ResponseInterceptor`、`PropagationInterceptor`、`ClassSerializerInterceptor`、`GlobalFilter`。普通 Nest 应用仅加装饰器不会包装结果；确需全局包装时才在根模块用 `{ provide: APP_INTERCEPTOR, useClass: ResponseInterceptor }`。 |
| 原样响应 | `@ApiResponseSkip()` 跳过统一响应拦截器，SSE 和非 HTTP 请求也会跳过。 | 不会关闭鉴权、校验或其他拦截器；下载接口要验证响应头和原始字节。 |
| 参数和错误 | 业务入参需应用自己注册 `ValidationPipe`。已知错误用 `@nestjs/common` 的异常类和 `HttpStatus`。 | 当前 `GlobalFilter` 对普通异常可能返回 HTTP 200 和原始错误消息；校验状态码也要检查 `success`。对外错误用安全文案，不带 SQL 或凭证。 |
| 路由与 Swagger | Starter 开启 URI 版本控制。要启用文档，同时给 `starter.enableSwagger: true` 与 `starter.swagger: { docPath: 'doc' }`。仅在允许的环境开放。 | `globalPrefix` 字段本身不会调用 `setGlobalPrefix`。验证实际路由与文档 JSON，不能靠日志推断。 |
| Redis | 设置 `starter.redis` 后由 Starter 注册全局模块。业务侧显式依赖 `@142vip/nest-redis` 并注入 `RedisService`，复用 `getClient()`。 | `setEx(key, value, ttl)` 走 Redis 的 EX 秒数，`getEx<T>(key)` 反序列化，缺失或解析失败返回 null。用隔离实例测过期，不要按分钟推断。 |
| TypeORM | 配置 `starter.typeorm`，按数据库安装驱动。业务模块导入 `NestTypeOrmModule.forFeature([NoteEntity])`，仓储用 `@InjectRepository(NoteEntity)`。 | `@142vip/nest-typeorm` 已透传 TypeORM 与 Nest 集成。不要重复 `forRoot`。核对实体注册和连接名，未经授权不改表、不启用自动同步。 |
| 日志 | 开启 `starter.enableLogger` 会加载 `@142vip/nest-logger`。 | 当前启动路径还会输出整个根配置；含敏感信息时保持关闭，先解决脱敏再启用。 |

独立安装时不能依赖工作区提升依赖。若报 `Cannot find module`，先定位实际导入方，再检查它的 peer 依赖和包管理器配置。启动器在入口就导入 Redis、TypeORM 等模块，关闭连接不等于可以缺少运行时依赖。
