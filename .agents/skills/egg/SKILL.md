---
name: agent-egg
description: "用 Egg.js 3、@142vip/egg 及 @142vip/egg-* 插件搭建服务、增加路由和测试。用于 Axios、MySQL、Redis、gRPC 等插件单实例与多实例配置、应用和 Agent 进程挂载及启动排错。"
---

# 用 @142vip/egg 搭建服务

先分清应用和插件。业务应用用 Egg 的路由、Controller、Service；`@142vip/egg` 提供插件启动与实例管理能力，不是替代 Egg 的 Web 框架。先看 `package.json`、`config/plugin.js`、`config/config.*.js` 和一条已跑通的路由。现有应用沿用它的 JS/TS 及模块制式，不要改整仓的 `type`。

## 新建一个能测试的应用

[起步项目](assets/starter/) 用 Egg 3、CommonJS、`@142vip/egg-axios`。健康检查只验证客户端是否加载，不访问公网。以下命令从已同步技能的项目根执行，目标必须不存在；其他宿主把源路径换成本技能下的 `assets/starter`。

```sh
mkdir notes-egg && cp -R .agents/skills/egg/assets/starter/. notes-egg/ && mv notes-egg/package.json.tpl notes-egg/package.json
```

进入应用目录，按包管理器安装依赖，执行 `pnpm test`。本地开发可用下面的临时签名密钥启动，另开终端验证。部署时由运行环境提供稳定的 `EGG_KEYS`，不要提交或输出它。在 core-x 内新增应用改用 `apps/<name>` 和工作区依赖，安装只在根目录运行 `./scripts/ci`。

```sh
EGG_KEYS="$(node -p 'crypto.randomUUID()')" pnpm dev
curl -fsS http://127.0.0.1:7001/health
```

预期 `{"ready":true}`。这只表示进程内的客户端可用，不说明下游服务在线。模板没有绑定数据库，不要为健康检查添加数据库凭证。

## 增加接口

以「按编号查文章」为例，按调用方向改动：

1. 在 [路由](assets/starter/app/router.js) 增加 `router.get('/notes/:id', controller.notes.show)`。若有同前缀静态路径，先注册静态路由。
2. 按 [控制器](assets/starter/app/controller/health.js) 新建 `app/controller/notes.js`，继承 `require('egg').Controller`。在 `show` 中校验 `ctx.params.id`，再调用 `await ctx.service.notes.findById(id)`，只向 `ctx.body` 写允许公开的字段。
3. 按 [服务](assets/starter/app/service/health.js) 新建 `app/service/notes.js`，继承 `Service`。客户端从 `this.app.axios.getInstance()` 取，不在每次请求里创建。请求地址由服务端固定，不能把用户传入的完整地址直接交给客户端。
4. 按 [测试](assets/starter/checks/health.cjs) 用 `egg-mock` 等待 `app.ready()` 再断言。对外请求用本地替身，分别测命中、查无记录、非法参数、下游失败。结束时关闭应用并还原 mock。模板只在测试关闭监听和定时器，不要照搬到开发环境。

## 插件怎么选

[声明插件](assets/starter/config/plugin.js) 只管启用和包名；[运行配置](assets/starter/config/config.default.js) 用插件键，不是 npm 包名。下游用 `package`，别复制 core-x demo 的相对 `path`。开发时若限定了 `env`，检查 `EGG_SERVER_ENV` 是否同时命中环境配置和启用列表。

单实例取 `app.axios.getInstance()`，不要直接调用 `app.axios.get()`。多实例、进程选择、插件开发和故障定位看 [插件接入表](references/plugins.md)。当前管理器会打印插件配置；不要把真实认证头、连接串、密码放进示例或测试，接生产数据前先确认日志已脱敏。
