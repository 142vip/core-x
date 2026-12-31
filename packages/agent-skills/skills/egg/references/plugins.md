# 挂载、实例与环境

## 从单实例改成两组请求

保持 `config/plugin.js` 中的插件声明不变。下面是合并到应用配置的 **axios 字段**，替换原来的 `axios.client`，不要覆盖 `keys` 等其他配置：

```js
const axios = {
  default: { timeout: 3000 },
  clients: {
    catalog: { baseURL: 'https://example.org' },
    search: { baseURL: 'https://example.net', timeout: 6000 },
  },
}
```

服务中用 `this.app.axios.getInstance('catalog')`。不要允许请求参数直接决定实例名。同步修改健康检查和测试：断言 `app.axios.getInstanceNames().sort()` 为 `['catalog', 'search']`，两实例的 `defaults.timeout` 分别为 3000 和 6000，不必发真实请求。

- 管理器发现非空值（非 null / undefined）的 `clients` 就按键遍历，连 `{}` 也算多实例且不会注册任何客户端。单实例的名称才固定为 `default`；多实例省略名字只查名为 `default` 的项，不取第一项。
- 管理器先展开 `default`，再展开 `client` 或 `clients[name]`，这一步是浅合并。嵌套的 headers 等对象按最终实例核对。不要把 `getInstances()` 返回值或整个配置发给浏览器。
- `PluginLoader.APP` 对应应用进程，`PluginLoader.AGENT` 对应 Agent 进程。当前管理器分别检查两条限制，**同时填两个值会让两个进程都跳过**。未限制时仍取决于插件实际提供了哪些启动文件。不要假设 `ctx` 上总有同名属性。

## 选择配套包

| 包后缀（前缀为 @142vip/egg-） | 配置键 | 接入前先看 |
| --- | --- | --- |
| axios | axios | 先用模板验证挂载，再检查请求、响应拦截器返回值。 |
| mysql / sequelize | mysql / sequelize | 原生连接池与 ORM 分开选；查工厂返回的具体对象，再决定如何查询与关闭。 |
| redis | redis | 核对当前版本实际创建的客户端和连接模式；测试用替身，不连接生产缓存。 |
| grpc-client / grpc-server | grpcClient / grpcServer | 核对 proto、服务名和启动进程；当前服务端默认在 Agent，不能从应用路由直接读同一实例。 |

## 开发自己的插件

先看包入口导出。当前 `EggPluginBoot` 的构造参数为 `{ pluginName, appOrAgent, createEggPluginInstance }`。插件的 `app.js` 或 `agent.js` 继承它并传入工厂，`didLoad` 负责注册。用 `defaultPluginConfig(pkgName, { default: {...}, client: {...} })` 生成默认配置，默认加载到应用进程。工厂返回值直接存入实例表，不会自动等待异步连接。需要预热时在生命周期里等待，并测试退出时的资源释放。

不要同时调用旧的 `registerPlugin`，它走 Egg 的 `addSingleton`。不要从包入口导入内部的 `EggPluginManager`。新增插件先核对 `eggPlugin.name`、`RegisterEggPluginName`、配置键和启动文件是否一致，不要从包名猜键。core-x 中对照 `packages/egg/src/plugin/{boot,manager}.ts`、`packages/egg-axios/` 和 `apps/egg-demo/test/egg-axios/`。
