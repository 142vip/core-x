# data-source-demo

面向数据集成与数据开发场景的多数据源统一接入控制台，同时也是 `@142vip/data-source` 的端到端验证 Demo：通过同一套界面验证包内 14 类连接器的参数组装、调用、结果解析、异常处理与密码脱敏逻辑。

## 数据源控制台在线示例

[打开只读控制台](https://142vip.github.io/core-x/data-source-demo/)。点击「图书目录」，从「元信息浏览」展开 `library → public → books`，再打开日志中心筛选查询记录。示例数据由 `web/src/preview.ts` 提供，不连接数据库，也不保存输入。

在仓库根目录运行 `pnpm build:pages`、`pnpm preview:pages`，访问 `http://localhost:8082/core-x/data-source-demo/`。此模式只发布 `dist/pages/`，不会覆盖本地服务使用的 `dist/web/`。

## 本地完整版

- **数据源列表**：卡片展示名称、类型、连接地址与运行状态（绿色正常 / 橙色维护中 / 红色异常），点击卡片进入详情页查看连接历史与最近查询日志。
- **新建数据源**：按数据源类型动态渲染配置字段（如 MongoDB 只要求集合名，CSV 要求文件路径与编码），支持「测试连接」后再「保存」，密码保存后不回显明文。
- **连接测试**：对目标数据源执行探测语句（如 `SELECT 1`），成功展示耗时、服务端版本与编码，失败展示具体原因；日志中密码统一脱敏为 `******`。
- **查询分析**：选择数据源输入 SQL 执行查询，结果以表格展示并自动识别列名与类型，长文本截断展示、悬停查看完整内容；执行中可随时取消，取消时终止查询线程并关闭底层连接。
- **元信息浏览**：左侧树形展示数据库 / Schema / 数据表，右侧展示字段名、类型与注释；元信息在本地缓存 5 分钟，支持手动刷新。
- **日志中心**：集中查看连接测试与查询执行日志，支持按数据源、类型筛选。

## 验证 @142vip/data-source

应用内 `src/core/data-source.executor.ts` 按 `DataSourceType` 将请求分发到 `@142vip/data-source` 的对应连接器；`src/core/data-source.seed.ts` 初始化 14 个示例数据源，保证每种连接器至少有一条可直接操作的配置。

| 示例数据源 | 应用内类型 | `@142vip/data-source` 连接器 | 验证路径 |
| --- | --- | --- | --- |
| 业务主库 MySQL | `mysql` | `VipMysql` | 连接测试 / 查询分析 / 元信息浏览 |
| 分析库 PostgreSQL | `postgresql` | `VipPostgreSql` | 连接测试 / 查询分析 / 元信息浏览（默认可用） |
| ERP-Oracle | `oracle` | `VipOracle` | 连接测试 / 查询分析 / 元信息浏览 |
| SQL Server | `sqlserver` | `VipSqlServer` | 连接测试 / 查询分析 / 元信息浏览 |
| 客户文档 MongoDB | `mongodb` | `VipMongo` | 连接测试 / JSON 条件查询 |
| 数仓 ClickHouse | `clickhouse` | `VipClickhouse` | 连接测试 / 查询分析 / 元信息浏览 |
| 国产库-达梦 | `dameng` | `VipDameng` | 连接测试 / 查询分析 / 元信息浏览 |
| 国产库-金仓 | `kingbase` | `VipKingBase` | 连接测试 / 查询分析 / 元信息浏览 |
| IBM DB2 | `db2` | `VipIbmDB` | 连接测试 / 查询分析 / 元信息浏览 |
| HTTP API | `http` | `VipHttpApi` | 连接测试 / 查询分析 |
| 阿里云网关 | `ali-gateway` | `VipAliGatewayApi` | 连接测试 / 查询分析 |
| DTable | `dtable` | `VipDTableApi` | 连接测试 / 查询分析 |
| 实时计算 API | `realtime-api` | `VipDtStackApi` | 连接测试 / 查询分析 |
| CSV 客户清单 | `csv` | `VipCsv` | 连接测试 / 查询分析 / 元信息浏览（默认可用） |

连接测试默认发送探测语句（SQL 类为 `SELECT 1`，Oracle 为 `SELECT 1 FROM DUAL`，IBM DB2 为 `SELECT 1 FROM SYSIBM.SYSDUMMY1`，MongoDB 为 `{}`，CSV 直接读取文件，API 类调用对应连接器）；查询分析与元信息查询复用同一执行链路。未启动对应数据库 / 服务时，连接器返回的错误会经脱敏后展示在测试结果卡片与日志中心，可用于核对异常分支。

`pnpm test` 中的 `data-source.connector.spec.ts` 会校验包内 14 类连接器导出完整，并用真实 `VipCsv` 解析 `demo/export.csv` 验证结果结构。

## 技术栈

- TypeScript + Node.js 22 + pnpm Monorepo
- 应用内核心模块（`src/core`）：基于 unbuild 输出 ESM + CJS 双格式产物，Jest + ts-jest 单元测试
- `@142vip/data-source`：MySQL、PostgreSQL、Oracle、SQL Server、MongoDB、ClickHouse、达梦、金仓、IBM DB2、HTTP API、阿里云网关、DTable、实时计算 API、CSV
- `@142vip/utils`：`vipDayjs` 时间处理、日志与状态码
- 服务端：Node.js 原生 HTTP 服务，使用 `worker_threads` 执行查询任务
- 前端：Vue 3 + Vue Router + Vite + Element Plus + `@element-plus/icons-vue` + `@142vip/vue` 消息封装，暗色控制台与响应式布局

## 快速开始

在仓库根目录安装依赖后启动：

```shell
# 仓库根目录
npx fa ci

# 启动控制台（默认 http://127.0.0.1:8080）
cd apps/data-source-demo
pnpm dev
```

`pnpm dev` 会依次构建核心库（unbuild）、服务端（tsc）与前端（Vite）后启动服务；也可以分开执行：

```shell
pnpm build
pnpm start
```

开发调试时可分别启动服务端与 Vite 开发服务（默认代理 `/api` 到 `127.0.0.1:8080`）：

```shell
pnpm dev:server
pnpm dev:web
```

运行单元测试：

```shell
pnpm test
```

环境变量：

| 变量 | 默认值 | 说明 |
| --- | --- | --- |
| `DATA_SOURCE_DEMO_PORT` | `8080` | 控制台监听端口 |
| `DATA_SOURCE_DEMO_HOST` | `127.0.0.1` | 控制台监听地址 |
| `DATA_SOURCE_DEMO_METADATA_TTL_MS` | `300000` | 元信息缓存时长（毫秒） |

## 演示环境

控制台首次启动会在 `data/store.json` 生成 14 个示例数据源与初始日志：

- **分析库 PostgreSQL**：默认指向本地 `127.0.0.1:5432`，账号 `root / 123456`，数据库 `ds_demo`，可直接体验连接测试、查询分析与元信息浏览。
- **CSV 客户清单**：指向 `demo/export.csv`，可直接体验 CSV 连接测试与数据浏览。
- **HTTP API**：指向控制台自身的 `/api/health`，可用于验证 HTTP 类型连接测试。
- 其余数据库 / API 为示例配置，未启动对应服务时连接测试会按实际结果返回失败原因。

初始化本地 PostgreSQL 演示库（需本地已安装并启动 PostgreSQL）：

```shell
createdb -h 127.0.0.1 -U root ds_demo
psql -h 127.0.0.1 -U root -d ds_demo -f demo/demo-data.sql
```

脚本会创建 `trade` 与 `report` 两个 Schema、订单相关数据表及字段注释，并写入演示用订单统计数据。

重置控制台数据：删除 `apps/data-source-demo/data/store.json` 后重启服务即可恢复初始 14 个数据源。

## 目录结构

```text
apps/data-source-demo/
├── build.config.ts              # unbuild 构建核心库（lib/index.mjs + index.cjs + 类型）
├── demo/
│   ├── export.csv               # CSV 示例数据
│   └── demo-data.sql            # PostgreSQL 演示库初始化脚本
├── test/                        # Jest 单元测试
├── src/
│   ├── index.ts                 # 核心模块入口（data-source-demo）
│   ├── enums.ts                 # 枚举子入口（data-source-demo/enums）
│   ├── config.ts                # 数据目录、缓存时长等默认配置
│   ├── core/                    # 领域层：连接器调度、数据源、元信息、查询结果等
│   └── server/
│       ├── app.ts               # HTTP 路由与静态资源服务
│       ├── config.ts            # 端口与前端产物目录
│       ├── query.manager.ts     # 查询任务与取消
│       ├── query.worker.ts      # 独立线程执行查询
│       └── server.ts            # 服务入口
└── web/
    ├── index.html
    └── src/
        ├── main.ts              # Vue 应用与 Element Plus 注册
        ├── router.ts            # Hash 路由与页面懒加载
        ├── api.ts               # 接口请求封装
        ├── utils.ts             # 状态、日志与默认查询工具
        ├── styles.css           # 暗色主题与响应式样式
        ├── components/          # 页头、测试结果卡片、日志表格、元信息树
        └── views/               # 列表、新建、连接测试、查询、元信息、日志、详情
```

## 接口

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| `GET` | `/api/data-sources` | 数据源列表（密码脱敏） |
| `POST` | `/api/data-sources` | 新建数据源 |
| `GET` | `/api/data-sources/:id` | 数据源详情（含连接历史、最近查询日志） |
| `POST` | `/api/data-sources/:id/test` | 测试已保存数据源 |
| `POST` | `/api/data-sources/test` | 测试新建表单配置 |
| `GET` | `/api/data-source-types` | 数据源类型与动态字段定义 |
| `POST` | `/api/query` | 发起查询，返回查询任务 ID |
| `GET` | `/api/query/:id` | 查询任务状态与结果 |
| `POST` | `/api/query/:id/cancel` | 取消查询并关闭底层连接 |
| `GET` | `/api/metadata/{databases,schemas,tables,columns}` | 元信息查询（支持 `refresh=1`） |
| `GET` | `/api/logs` | 日志查询（支持 `sourceId`、`type`、`limit`） |
