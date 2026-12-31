[API 参考](../../../index.md) / [@142vip/nest-starter](../index.md) / NestConfigPathOptions

# 接口: NestConfigPathOptions

定义于: [config/config.util.ts:52](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/config.util.ts#L52)

## 属性

### absolutePath? %{#absolutepath}%

> `optional` **absolutePath?**: `string`

定义于: [config/config.util.ts:58](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/config.util.ts#L58)

显式指定配置文件绝对路径

***

### configDirName? %{#configdirname}%

> `optional` **configDirName?**: `string`

定义于: [config/config.util.ts:56](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/config.util.ts#L56)

配置目录名，默认 config

***

### configPath? %{#configpath}%

> `optional` **configPath?**: [`NestConfigPath`](NestConfigPath.md)

定义于: [config/config.util.ts:60](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/config.util.ts#L60)

预解析结果，供 NestConfigModule.register 跳过重复解析

***

### cwd? %{#cwd}%

> `optional` **cwd?**: `string`

定义于: [config/config.util.ts:54](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/config.util.ts#L54)

工作目录，默认 process.cwd()

***

### devConfig? %{#devconfig}%

> `optional` **devConfig?**: `string`

定义于: [config/config.util.ts:66](https://github.com/142vip/core-x/blob/next/packages/nest-starter/src/config/config.util.ts#L66)

指定开发配置环境名，跳过交互
- 对应文件：`{devConfig}.config.js`
- 示例：`local` → local.config.js，`staging` → staging.config.js
