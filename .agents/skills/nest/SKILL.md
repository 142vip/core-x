---
name: agent-nest
description: "使用 @142vip/nest、@142vip/nest-starter 和配套模块搭建 NestJS 服务，开发 REST 接口、DTO 校验、VO 输出、分页、Swagger、配置注入、Redis 和 TypeORM。适用于启动失败、配置不生效、响应重复包装等问题。"
---

# 用 @142vip/nest 搭建接口

先读应用的 `main.ts`、根模块、配置入口和一个业务模块。不要把 `@142vip/nest` 当成 `@nestjs/common` 的完整替代品。

- 已有 `NestFactory.create`：保留原入口。先找全局管道、拦截器和异常过滤器。只接需要的装饰器或提供者；改全局响应结构前确认调用方能兼容。
- 已有 `NestStarter.getInstance().start`：直接添加业务模块，不再创建第二个应用、第二个监听端口或重复注册全局响应拦截器。
- 空项目：优先 [起步项目](assets/starter/)，用 TypeScript 编译，运行时为 CommonJS。示例有两条内存数据，不需要数据库、缓存或 CLI 全局安装。

## 新建服务并检查返回值

从已同步技能的项目根执行，目标必须不存在。其他宿主把源路径换成本技能下的 `assets/starter`。在 core-x 内新增应用则用独立的 `apps/<name>`，直接依赖的本地包用工作区版本，安装统一在根目录运行 `./scripts/ci`。

```sh
mkdir notes-api && cp -R .agents/skills/nest/assets/starter/. notes-api/ && mv notes-api/package.json.tpl notes-api/package.json
```

在应用目录按现有包管理器安装依赖。模板对齐 NestJS 11 和仓库对应的预发布包，先核对可用版本及 peer 依赖。运行 `pnpm build`，再运行 `pnpm start`。首次使用模板的 `config/config.js`，不要设 `NODE_ENV=local`。端口默认 3100，可通过 `PORT` 覆盖。另开终端检查：

```sh
curl -i http://127.0.0.1:3100/health
curl -i 'http://127.0.0.1:3100/notes?pageNum=2&pageSize=1'
curl -i 'http://127.0.0.1:3100/notes?pageNum=0'
```

健康检查返回纯文本 `SERVER OK`。第二个请求只有一条记录，编号为 2，`data.total` 和 `data.pageCount` 都是 2，不能出现 `draft`。第三个请求应返回 HTTP 400 和 `success: false`。测试结束关闭本次启动的进程。

## 从分页接口改出业务模块

| 要改什么 | 从哪里开始 |
| --- | --- |
| 启动与配置 | [main.ts](assets/starter/src/main.ts) 从 `@142vip/nest-starter` 导入 `NestStarter`、`NestAppConfig`。无业务配置时直接传基类；扩展时把带校验的子类传给 `start`。 |
| 依赖注入 | [app.module.ts](assets/starter/src/app.module.ts) 中控制器放 `controllers`，服务放 `providers`。增加第二个业务域时再按域拆模块，由根模块导入。开启装饰器和元数据；作为 DI 令牌或 DTO 的类必须运行时导入。 |
| 参数 | [notes.dto.ts](assets/starter/src/notes.dto.ts) 配合应用的 `APP_PIPE`。宽松分页可复用 `PaginationDto`，它用正数判断并回退到 1、10；查询字符串未转成数字时可能也会回退。需要拒绝小数、零或过大页长时，用模板的 `@Type(() => Number)` 加校验器和共享默认值。 |
| 查询 | [notes.service.ts](assets/starter/src/notes.service.ts) 接受 `PaginationParams`，返回 `PaginationResponse<NoteVo>`。按相同筛选条件取总数和当前页，不能用本页长度代替总数。换成数据库时补稳定排序。 |
| 输出 | [notes.controller.ts](assets/starter/src/notes.controller.ts) 用 `@ApiResponsePagination(NoteVo)`，只返回 `records, total, pageNum, pageSize`。拦截器计算 `pageCount`，转换每条记录，再包一层 `{ success, data }`。VO 用 `@Exclude()` 与 `@Expose()` 明确公开字段。 |

新增更新接口用 `@Patch`，验证无效输入、越权与不存在的记录；不要把整个请求体直接传给持久层。需要多环境、已有应用接入、Swagger、日志、Redis 或数据库时读 [模块接线与排错](references/modules.md)。

core-x 内对照 `apps/nest-demo/src/` 的模块结构，具体行为以 `packages/nest-starter/src/nest-starter.ts` 和 `packages/nest/src/{decorators,interceptors,dtos,filters}` 为准。不要复制演示账户、日志或整份配置。
