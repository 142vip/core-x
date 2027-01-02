# @142vip/data-source

技术说明。不随 npm 发布。

## 定位

为多类型外部数据源提供统一的连接与查询入口（`DataSourceConnector`），返回 `DataSourceParseResponse`；覆盖 SQL、NoSQL、HTTP API 与 CSV。

`src/data-source.interface.ts` 定义结果与连接参数，`src/data-source.manager.ts` 只声明管理器接口。增加连接器时检查 `src/core/index.ts` 的导出和 `apps/data-source-demo` 中的调用。

## 功能

### 子路径

- `@142vip/data-source`：主入口（`src/index.ts` 聚合 `core/`、`data-source.interface.ts`、`data-source.manager.ts`、`data-source.utils.ts`）

### 通用接口（`data-source.interface.ts`）

- `DataSourceResponseError`
  - `message?: string`
- `DataSourceParseResponse<T = unknown> extends DataSourceResponseError`
  - `success: boolean`
  - `data?: T`
- `DataSourceTable`
  - `name: string`
  - `schema: string`
- `DataSourceColumn`
  - `table: string`
  - `name: string`
  - `schema: string`
  - `type: string`
  - `comment?: string`
- `ColumnComment`
  - `name: string`
  - `comment: string`
- `ApiQueryConfig`
  - `path: string`
  - `params: string`
  - `body: string`
  - `headers: string`
- `DataSourceConnectionOptions`（SQL 基础连接）
  - `host: string`
  - `port: number`
  - `username: string`
  - `password: string`
  - `querySql: string`

### 连接器契约（`data-source.connector.ts`）

- `DataSourceConnector<T>`
  - `getConnectionData(params: T): Promise<DataSourceParseResponse>`

### 管理器契约（`data-source.manager.ts`，接口约定，供上层实现）

- `DataSourceManager`
  - `parseData(): Promise<DataSourceParseResponse>`
  - `testConnect(): Promise<DataSourceParseResponse>`
  - `getDataBaseNames(): Promise<DataSourceParseResponse<string[]>>`
  - `getTableNames(): Promise<DataSourceParseResponse<DataSourceTable[]>>`
  - `getTableColumns(tableName: string, schema?: string): Promise<DataSourceParseResponse<DataSourceColumn[]>>`

### 工具函数（`data-source.utils.ts`）

- `testURL(url: string): boolean`
- `checkPasswordIsNil(password?: string | null): { password: string | null }`：空密码返回 `null`，非空返回 `'******'`
- `handlerDataSourceConnectError<T>(dataSourceName: string, error: any): DataSourceParseResponse<T>`

### SQL / NoSQL 连接器（`core/sql/`）

均实现 `DataSourceConnector<T>`，公开方法均为 `getConnectionData(options): Promise<DataSourceParseResponse>`。

- `VipMysql` + `MysqlOptions extends DataSourceConnectionOptions`
  - 额外字段：`database: string`
  - 连接 flag：`flags: ['-CONNECT_ATTRS']`（兼容 Doris）
- `VipPostgreSql` + `PostgreSqlOptions extends DataSourceConnectionOptions`
  - 额外字段：`database: string`
- `VipOracle` + `OracleOptions extends DataSourceConnectionOptions`
  - 额外字段：`sid?: string`、`serviceName?: string`
- `VipSqlServer` + `SqlServerOptions extends DataSourceConnectionOptions`
  - 额外字段：`database: string`
  - 连接 `options.encrypt` 固定 `false`（按 IP 连接时避免 TLS ServerName 校验）
- `VipMongo` + `MongoDBOptions extends Omit<DataSourceConnectionOptions, 'querySql'>`
  - 额外字段：`database: string`、`table: string`、`findFilter?: Record<string, any>`、`findOptions?: Record<string, any>`
- `VipClickhouse` + `ClickHouseOptions extends DataSourceConnectionOptions`
  - 额外字段：`database: string`
- `VipDameng` + `DamengOptions extends DataSourceConnectionOptions`（无额外必填字段）
- `VipKingBase` + `KingBaseOptions extends DataSourceConnectionOptions`
  - 额外字段：`database: string`
- `VipIbmDB` + `IbmDBOptions extends DataSourceConnectionOptions`
  - 额外字段：`database: string`

### API 连接器（`core/apis/`）

- `VipHttpApi` + `HttpApiOptions extends AxiosRequestConfig`（类型来自 `@142vip/axios`）
  - `getConnectionData<T>(options): Promise<DataSourceParseResponse<T>>`：用 `createVipAxios()` 发请求。未传 `validateStatus` 时不把非 2xx 抛出；`status === HttpStatus.OK` 返回响应 `data`，否则 `{ success: false }`
- `VipAliGatewayApi` + `AliGatewayApiOptions extends AliGatewayAPIAuth`
  - `AliGatewayAPIAuth`：`appKey: string`、`appSecret: string`
  - 额外字段：`method: 'post' | 'get' | 'put' | 'delete'`（须全小写）、`url: string`、`bodyParams?: Record<string, unknown>`、`headerParams?: Record<string, unknown>`
  - 内部超时：`AliGateway_API_TIMEOUT = 30000`
- `VipDTableApi` + `DTableApiOptions`
  - `apiKey: string`
  - `tableId: string`
  - `viewId: string`
  - `maxRecords?: number`（默认分页上限 `1000`）
  - 关联类型：`DTableAPIData`（`page?`、`size?`、`total?`、`records?`）
  - 默认 API 基址：`https://oapi.dtable.cloud/v0`
- `VipDtStackApi` + `DTStackAPIOptions extends DTStackAPIAuth`
  - `DTStackAPIAuth`：`apiId: number`、`appKey: number`、`appSecret: string`
  - 额外字段：`url: string`、`method: 'GET' | 'POST'`、`pathParams: string`、`headerParams: Record<string, unknown>`、`bodyParams: Record<string, unknown>`、`queryParams: Record<string, unknown>`

### CSV 连接器（`core/vip-csv.ts`）

- `VipCsv` + `CSVOptions`
  - `file: Buffer`
  - `encode: string`（支持 `'utf8'`、`'gbk'` 或自动检测）
  - 解析使用 `csv-parse/sync`，`columns: true`、`skip_empty_lines: true`

### `package.json` 运行时依赖（与 peer 对齐）

- `@142vip/axios`（`workspace:*`，发布时解析为当前版本）
- `@clickhouse/client@1.18.5`
- `aliyun-api-gateway@1.1.6`
- `csv-parse@5.5.0`
- `dmdb@1.0.18856`
- `ibm_db@3.3.2`
- `iconv-lite@0.6.3`
- `jschardet@3.0.0`
- `lodash@4.17.21`
- `mongodb@6.19.0`
- `mssql@11.0.1`
- `oracledb@6.1.0`
- `pg@8.11.3`

## 配置

### SQL 类共用 `DataSourceConnectionOptions` 键

- `host`
- `port`
- `username`
- `password`
- `querySql`

### 各连接器额外键

见上文「SQL / NoSQL 连接器」「API 连接器」「CSV 连接器」各 `*Options` 字段列表。

## 最佳实践

- 新增数据库驱动时检查 `package.json` 的依赖声明和 `build.config.ts` 的打包配置，避免依赖工作区中其他包安装的驱动。
- 数据库和 CSV 连接器用 `result.success` 区分成功与失败。HTTP 200 的响应体由上游接口定义，网络错误会抛出异常。
- 密码日志用 `checkPasswordIsNil` 脱敏
- SQL Server 连接固定 `encrypt: false`。tedious 默认加密，Node 不允许把 IP 当作 TLS ServerName；Azure 需要加密时在业务侧另建连接，不要改回默认 `true`
- 元数据能力按 `DataSourceManager` 接口在业务层封装，当前包以 `getConnectionData` 为主

## 构建

`unbuild` → `cd packages/data-source && pnpm build`

## 验证

```shell
pnpm --dir packages/data-source build
pnpm --dir packages/data-source test
pnpm --dir packages/data-source typecheck
```

默认测试不需要外部服务。CSV 使用内存数据，HTTP 使用本机临时端口，网关和 DTable 用例在 SDK 或 HTTP 层模拟返回。真实数据库用例由 Jest 标记为跳过，不以连接失败代替断言。

### 数据库联调

在有权访问测试库的环境中，按需选一个连接器运行。以 MySQL 为例，先通过本地环境注入 `DATA_SOURCE_MYSQL_HOST`、`DATA_SOURCE_MYSQL_USER`、`DATA_SOURCE_MYSQL_PASSWORD`，不要把凭据写进仓库。默认端口为 3306，库名为 `test`，可用 `DATA_SOURCE_MYSQL_PORT` 和 `DATA_SOURCE_MYSQL_DATABASE` 覆盖。

```sh
# 从仓库根目录执行，只运行 MySQL 联调
DATA_SOURCE_LIVE=1 pnpm --dir packages/data-source exec jest --runInBand --runTestsByPath test/sql/vip-mysql.spec.ts
```

其他连接器把变量名中的 `MYSQL` 换成 `CLICKHOUSE`、`DAMENG`、`IBM_DB`、`KINGBASE`、`MONGO`、`MSSQL`、`ORACLE` 或 `POSTGRESQL`。Oracle 需要 x64 和 Instant Client，使用 `DATABASE` 指定 SID；MongoDB 需要在测试库的 `test` 集合预置至少一条文档。

开启联调后，缺少必填配置、无法连接或查询结果不符均会使测试失败。用例包含一次错误密码验证，请使用专用测试账号。

## 演示

`apps/data-source-demo` 提供只读查询示例，启动方式见该应用的 README。
