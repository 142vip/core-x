[API 参考](../../../index.md) / [@142vip/utils](../index.md) / VipNodeJS

# 变量: VipNodeJS

> `const` **VipNodeJS**: `object`

定义于: [packages/utils/src/core/nodejs.ts:284](https://github.com/142vip/core-x/blob/next/packages/utils/src/core/nodejs.ts#L284)

## 类型声明

### existErrorProcess %{#existerrorprocess}%

> **existErrorProcess**: () => `void`

异常退出进程，错误码为1

#### 返回

`void`

### existPath %{#existpath}%

> **existPath**: (`path`) => `boolean`

路径是否存在

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `path` | `PathLike` |

#### 返回

`boolean`

### existSuccessProcess %{#existsuccessprocess}%

> **existSuccessProcess**: () => `void`

正常退出进程，退出码为0，异常无法捕获

#### 返回

`void`

### exitProcess %{#exitprocess}%

> **exitProcess**: (`exitCode?`) => `void`

进程退出

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `exitCode?` | `number` |

#### 返回

`void`

### getCPUArch %{#getcpuarch}%

> **getCPUArch**: () => `Architecture`

CPU 架构

#### 返回

`Architecture`

### getEnv %{#getenv}%

> **getEnv**: () => `ProcessEnv`

获取环境变量

#### 返回

`ProcessEnv`

### getProcess %{#getprocess}%

> **getProcess**: () => `Process`

#### 返回

`Process`

### getProcessArgv %{#getprocessargv}%

> **getProcessArgv**: () => `string`[]

进程参数

#### 返回

`string`[]

### getProcessArgvByIndex %{#getprocessargvbyindex}%

> **getProcessArgvByIndex**: (`index`) => `string` \| `null`

根据索引获取进程参数
node process-args.js one two=three four
Would generate the output:
0: /usr/local/bin/node
1: /Users/xxx/work/node/process-args.js
2: one
3: two=three
4: fou

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `index` | `number` |

#### 返回

`string` \| `null`

### getProcessCwd %{#getprocesscwd}%

> **getProcessCwd**: () => `string`

进程工作目录

#### 返回

`string`

### getProcessEnv %{#getprocessenv}%

> **getProcessEnv**: (`key`) => `string` \| `undefined`

进程环境变量

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `key` | `string` |

#### 返回

`string` \| `undefined`

### getProcessFirstArgv %{#getprocessfirstargv}%

> **getProcessFirstArgv**: () => `string`

进程第一个参数

#### 返回

`string`

### getProcessPlatform %{#getprocessplatform}%

> **getProcessPlatform**: () => `Platform`

进程平台

#### 返回

`Platform`

### getProcessStdin %{#getprocessstdin}%

> **getProcessStdin**: () => `ReadStream`

#### 返回

`ReadStream`

### getProcessStdout %{#getprocessstdout}%

> **getProcessStdout**: () => `WriteStream`

#### 返回

`WriteStream`

### getProcessVersions %{#getprocessversions}%

> **getProcessVersions**: () => `ProcessVersions`

进程版本信息

#### 返回

`ProcessVersions`

### isBuffer %{#isbuffer}%

> **isBuffer**: (`data`) => `boolean`

判断是否为Buffer类型

#### 参数

| 参数 | 类型 | 说明 |
| ------ | ------ | ------ |
| `data` | `object` | 输入数据 |

#### 返回

`boolean`

boolean

### isDirectory %{#isdirectory}%

> **isDirectory**: (`path`) => `boolean`

是否为目录

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `path` | `PathLike` |

#### 返回

`boolean`

### isExistDir %{#isexistdir}%

> **isExistDir**: (`name`, `cwd?`) => `boolean`

目录是否存在

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `name` | `string` |
| `cwd?` | `string` |

#### 返回

`boolean`

### isExistFile %{#isexistfile}%

> **isExistFile**: (`name`, `cwd?`) => `boolean`

是否存在文件

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `name` | `string` |
| `cwd?` | `string` |

#### 返回

`boolean`

### mkdirSync %{#mkdirsync}%

> **mkdirSync**: (`path`) => `void`

创建目录

#### 参数

| 参数 | 类型 | 说明 |
| ------ | ------ | ------ |
| `path` | `PathLike` | 目录路径 |

#### 返回

`void`

### pathDirname %{#pathdirname}%

> **pathDirname**: (`dirPath`) => `string`

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `dirPath` | `string` |

#### 返回

`string`

### pathExtname %{#pathextname}%

> **pathExtname**: (`path`) => `string`

路径扩展名

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `path` | `string` |

#### 返回

`string`

### pathJoin %{#pathjoin}%

> **pathJoin**: (...`paths`) => `string`

路径拼接
- path.join()

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| ...`paths` | `string`[] |

#### 返回

`string`

### pathResolve %{#pathresolve}%

> **pathResolve**: (...`pathSegments`) => `string`

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| ...`pathSegments` | `string`[] |

#### 返回

`string`

### pick %{#pick}%

> **pick**: \<`T`, `K`\>(`obj`, `keys`) => `Pick`\<`T`, `K`\>

#### 类型参数

| 类型参数 |
| ------ |
| `T` |
| `K` *extends* `string` \| `number` \| `symbol` |

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `obj` | `T` |
| `keys` | `K`[] |

#### 返回

`Pick`\<`T`, `K`\>

### printStandardNodeDevEnv %{#printstandardnodedevenv}%

> **printStandardNodeDevEnv**: () => `Promise`\<`void`\>

打印标准的Node开发环境信息

#### 返回

`Promise`\<`void`\>

### readdirSync %{#readdirsync}%

> **readdirSync**: (`path`, `options?`) => `string`[]

读取目录

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `path` | `PathLike` |
| `options?` | `BufferEncoding` \| \{ `encoding`: BufferEncoding \| null; `recursive?`: `boolean`; `withFileTypes?`: `false`; \} \| `null` |

#### 返回

`string`[]

### readFileToStrByUTF8 %{#readfiletostrbyutf8}%

> **readFileToStrByUTF8**: (`filePath`) => `string`

读文件

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `filePath` | `PathLike` |

#### 返回

`string`

### setProcessEnv %{#setprocessenv}%

> **setProcessEnv**: (`key`, `value`) => `void`

设置当前京城环境变量

#### 参数

| 参数 | 类型 | 说明 |
| ------ | ------ | ------ |
| `key` | `string` | 键 |
| `value` | `string` | 值 |

#### 返回

`void`

### writeFileByUTF8 %{#writefilebyutf8}%

> **writeFileByUTF8**: (`filePath`, `data`) => `void`

写文件

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `filePath` | `PathLike` |
| `data` | `string` \| `ArrayBufferView`\<`ArrayBufferLike`\> |

#### 返回

`void`
