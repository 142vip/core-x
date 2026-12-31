# 一次条件请求

浏览器保存了网页和它的 `ETag`。缓存过期后，浏览器可以把这个标识放进 `If-None-Match`，问服务器：“我手上这份还能用吗？”

## 内容没有变化

```mermaid
sequenceDiagram
  participant B as 浏览器
  participant S as 服务器
  B->>S: GET /article，携带 If-None-Match
  S-->>B: 304 Not Modified
  B->>B: 复用缓存的响应体
```

这次请求省掉了正文传输，但仍有一次网络往返。
