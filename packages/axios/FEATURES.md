# @142vip/axios

技术说明。不随 npm 发布。

## 定位

在 `axios@1.20.0` 之上封装工厂、拦截器模板与 HTTP 枚举，供 Node 爬虫与业务 HTTP 客户端复用。

维护入口：`src/core/axios.factory.ts` 创建实例，`src/core/request-scheduling.ts` 控制单个调用方的请求频率。测试入口是 `test/request-scheduling.spec.ts`，不把队列挂到共享的 `vipAxios` 实例。

## 功能

### 子路径

- `@142vip/axios`：主入口（`src/index.ts` 聚合 `core/`、`enum/`、`spider.utils.ts`）

### 类型与工厂（`core/axios.factory.ts`）

- `VipAxiosInstance`：扩展 `AxiosInstance`，附加实例方法
  - `clearInterceptor(type: InterceptorType): void`
  - `getConfig(): CreateAxiosDefaults | undefined`
- `AxiosFactory`：构造器接收 `CreateAxiosDefaults | undefined`
  - `createAxiosInstance(): VipAxiosInstance`
  - `getConfig(): CreateAxiosDefaults | undefined`
  - `clearInterceptor(type?: InterceptorType): void`：`type` 为空时同时清理请求与响应拦截器
- `createVipAxios(config?: CreateAxiosDefaults): VipAxiosInstance`
- `vipAxios`：与无参 `createVipAxios()` 共用 Axios 默认实例，传入配置对象才调用 `axios.create` 创建独立实例。

### 默认配置（`core/axios.config.ts`）

- `defaultAxiosConfig: CreateAxiosDefaults`
- `createAxiosConfig(userAxiosConfig?: Partial<CreateAxiosDefaults>): CreateAxiosDefaults`

### 请求调度（`core/request-scheduling.ts`）

- `createDebouncedRequest(request, wait)` 返回 `(input, signal?) => Promise<Result>`。等待时间以毫秒计，允许为零。每次有效输入都取消上一次调用；取消时拒绝旧 Promise，不把新结果交给旧调用方。
- `createThrottledRequest(request, options)` 返回 `(input) => Promise<Result>`。同一函数共用一份配额，默认 `strict: true`。批次信号同时传给队列和请求回调，取消后不再接收新任务。
- 两种回调都接收输入和取消信号。节流未配置批次信号时，回调的第二个参数为 `undefined`。需要多个业务参数时，组合为一个对象传入。
- `p-throttle` 为 ESM 包，由 `unbuild` 内联到两种产物。构建钩子从安装目录复制许可到 `dist/LICENSE.p-throttle`，发布时须保留此文件，公开类型不依赖该包。测试从构建后的包入口导入，先构建再运行。

### 响应体转换（`core/axios-response.transform.ts`）

- `axiosResponse.transform(response)` 仅处理 `responseType` 为 `blob` 或 `arraybuffer` 的下载请求。`Content-Type` 为 `application/json` 时解析响应，忽略大小写和字符集参数。
- 字符串直接解析。浏览器的 Blob 用 `text()` 读取，ArrayBuffer 和 Node.js 的 Buffer 通过 `TextDecoder` 解码。切片需要保留原始偏移和长度，不能直接读取整个底层缓冲区。
- 方法返回 `Promise<void>`，仅在解析成功后替换 `response.data`。测试见 `test/axios-response.spec.ts`。

### 重试（`core/axios-retry.ts`）

- `createAxiosRetry(instance, config?)`：为已有实例挂载 `axios-retry`；未传 `retries` 时默认为 `0`
- `IAxiosRetryConfig`：随 `export * from 'axios-retry'` 导出

业务侧 `VipAxios` 类与 `VipResponseData` 信封不在本包，由 `@142vip/vue` 定义。

### 依赖再导出（`src/index.ts`）

```ts
export * from 'axios'
export * from 'axios-retry'
```

只转发具名导出，不含二者的默认导出。因此没有 `import axios from '@142vip/axios'`，也没有 `import axiosRetry from '@142vip/axios'`。发请求用 `vipAxios` / `createVipAxios`；挂重试用 `createAxiosRetry`。

与本包自有符号没有重名（本包状态码是 `HttpStatus`，axios 的是 `HttpStatusCode`）。构建能通过，说明 star export 没有重名冲突。已有导入名保持不变，这次只是多导出依赖里的具名符号。

下游不要再 `import ... from 'axios'` / `from 'axios-retry'`。类和函数以值导出，例如 `AxiosHeaders`、`AxiosError`、`isAxiosError`；类型随 `export *` 一并给出，例如 `AxiosRequestConfig`、`AxiosResponse`、`InternalAxiosRequestConfig`、`IAxiosRetryConfig`。完整具名清单与上游 `axios@1.20.0`、`axios-retry@4.5.0` 的声明文件一致，不在这里抄一份。

### 拦截器（`core/interceptors.ts`）

- `InterceptorType` 枚举
  - `REQUEST = 'request'`
  - `RESPONSE = 'response'`
- `requestInterceptor(config: AxiosRequestConfig): AxiosRequestConfig`
- `responseInterceptor<T>(response: AxiosResponse): T`
- `defaultRequestInterceptor(config: AxiosRequestConfig): AxiosRequestConfig`
- `defaultResponseInterceptor(response: AxiosResponse): AxiosResponse`
- `defaultVipRequestInterceptor(config: AxiosRequestConfig): AxiosRequestConfig`（预留 traceId）
- `defaultVipResponseInterceptor(response: AxiosResponse): AxiosResponse`：`status === HttpStatus.OK` 时返回 `response.data`，否则返回完整 `response`

### 枚举 `HttpStatus`（`enum/http-status.enum.ts`）

- `CONTINUE = 100`
- `SWITCHING_PROTOCOLS = 101`
- `PROCESSING = 102`
- `EARLY_HINTS = 103`
- `OK = 200`
- `CREATED = 201`
- `ACCEPTED = 202`
- `NON_AUTHORITATIVE_INFORMATION = 203`
- `NO_CONTENT = 204`
- `RESET_CONTENT = 205`
- `PARTIAL_CONTENT = 206`
- `AMBIGUOUS = 300`
- `MOVED_PERMANENTLY = 301`
- `FOUND = 302`
- `SEE_OTHER = 303`
- `NOT_MODIFIED = 304`
- `TEMPORARY_REDIRECT = 307`
- `PERMANENT_REDIRECT = 308`
- `BAD_REQUEST = 400`
- `UNAUTHORIZED = 401`
- `PAYMENT_REQUIRED = 402`
- `FORBIDDEN = 403`
- `NOT_FOUND = 404`
- `METHOD_NOT_ALLOWED = 405`
- `NOT_ACCEPTABLE = 406`
- `PROXY_AUTHENTICATION_REQUIRED = 407`
- `REQUEST_TIMEOUT = 408`
- `CONFLICT = 409`
- `GONE = 410`
- `LENGTH_REQUIRED = 411`
- `PRECONDITION_FAILED = 412`
- `PAYLOAD_TOO_LARGE = 413`
- `URI_TOO_LONG = 414`
- `UNSUPPORTED_MEDIA_TYPE = 415`
- `REQUESTED_RANGE_NOT_SATISFIABLE = 416`
- `EXPECTATION_FAILED = 417`
- `I_AM_A_TEAPOT = 418`
- `MISDIRECTED = 421`
- `UNPROCESSABLE_ENTITY = 422`
- `FAILED_DEPENDENCY = 424`
- `PRECONDITION_REQUIRED = 428`
- `TOO_MANY_REQUESTS = 429`
- `INTERNAL_SERVER_ERROR = 500`
- `NOT_IMPLEMENTED = 501`
- `BAD_GATEWAY = 502`
- `SERVICE_UNAVAILABLE = 503`
- `GATEWAY_TIMEOUT = 504`
- `HTTP_VERSION_NOT_SUPPORTED = 505`
- `VARIANT_ALSO_NEGOTIATES = 506`
- `INSUFFICIENT_STORAGE = 507`
- `LOOP_DETECTED = 508`
- `NOT_EXTENDED = 510`
- `NETWORK_AUTHENTICATION_REQUIRED = 511`

### 枚举 `HttpMethod`（`enum/http-method.enum.ts`，全大写）

- `GET = 'GET'`
- `POST = 'POST'`
- `PUT = 'PUT'`
- `DELETE = 'DELETE'`
- `PATCH = 'PATCH'`
- `HEAD = 'HEAD'`
- `OPTIONS = 'OPTIONS'`

### 枚举 `HttpMethodLower`（`enum/http-method.enum.ts`，全小写）

- `GET = 'get'`
- `POST = 'post'`
- `PUT = 'put'`
- `DELETE = 'delete'`
- `PATCH = 'patch'`
- `HEAD = 'head'`
- `OPTIONS = 'options'`

### 爬虫工具（`spider.utils.ts`）

- `USER_AGENTS`：常见浏览器 User-Agent 常量数组
- `ACCEPT_LANGUAGES`：常见 Accept-Language 常量数组
- `getRandomUserAgent(): string`
- `getRandomAcceptLanguage(): string`
- `getRandomSpiderHeaders(): Record<'User-Agent' | 'Accept-Language', string>`

## 配置

### `defaultAxiosConfig` 内置键

- `timeout`：`10000`（毫秒）
- `headers['Content-Type']`：`'application/json'`

### `createAxiosConfig` 行为

- 以 `defaultAxiosConfig` 为基准，用户配置覆盖同名字段，`headers` 单独合并。
- 其余键遵循 [axios `CreateAxiosDefaults`](https://axios-http.com/docs/req_config)，本包不做字段白名单；常见可传 `baseURL`、`headers`、`adapter`、`params`、`auth`、`proxy`、`httpAgent`、`httpsAgent`、`maxRedirects`、`validateStatus`

## 最佳实践

- 业务层用 `HttpStatus` 枚举比较状态码，避免裸数字
- 需要解包 `data` 时使用 `defaultVipResponseInterceptor`，注意非 200 仍返回完整 `response`
- 更换拦截器前可调用 `clearInterceptor(InterceptorType.REQUEST)` 避免重复注册
- 爬虫请求在拦截器注入 `getRandomSpiderHeaders()` 降低固定指纹
- 单测见 `packages/axios/test/`

## 构建

`unbuild` → `cd packages/axios && pnpm build`

## 验证

```shell
pnpm --dir packages/axios build
pnpm --dir packages/axios test
pnpm --dir packages/axios typecheck
```

HTTP 请求测试使用回环地址和系统分配的临时端口，验证请求方法、路径、查询参数与 JSON 收发，不访问公网。

防抖和节流的调用示例见 README。单元测试用模拟时钟检查时间窗口、取消和失败处理。
