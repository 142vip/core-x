[API 参考](../../../index.md) / [@142vip/utils](../index.md) / VipDocker

# 变量: VipDocker

> `const` **VipDocker**: `object`

定义于: [packages/utils/src/core/docker.ts:397](https://github.com/142vip/core-x/blob/next/packages/utils/src/core/docker.ts#L397)

docker工具

## 类型声明

### buildImage %{#buildimage}%

> **buildImage**: (`args`) => `Promise`\<`void`\>

构建Docker镜像
- 根据tag标记，推送到远程仓库
- 推送完成后，删除本地镜像

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `args` | `BuildImageDockerOptions` |

#### 返回

`Promise`\<`void`\>

### createContainer %{#createcontainer}%

> **createContainer**: (`args`) => `Promise`\<`void`\>

创建容器

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `args` | `CreateContainerOptions` |

#### 返回

`Promise`\<`void`\>

### createNetwork %{#createnetwork}%

> **createNetwork**: (`options`) => `Promise`\<`boolean`\>

创建网络

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `options` | `CreateNetworkOptions` |

#### 返回

`Promise`\<`boolean`\>

### deleteContainer %{#deletecontainer}%

> **deleteContainer**: (`containerName`) => `Promise`\<`boolean`\>

删除容器

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `containerName` | `string` |

#### 返回

`Promise`\<`boolean`\>

### deleteForceContainer %{#deleteforcecontainer}%

> **deleteForceContainer**: (`containerName`) => `Promise`\<`boolean`\>

强制删除容器，同时删除镜像

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `containerName` | `string` |

#### 返回

`Promise`\<`boolean`\>

### deleteImage %{#deleteimage}%

> **deleteImage**: (`imageName`) => `Promise`\<[`CommandResponse`](../interfaces/CommandResponse.md)\>

删除Docker镜像

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `imageName` | `string` |

#### 返回

`Promise`\<[`CommandResponse`](../interfaces/CommandResponse.md)\>

### deletePruneImages %{#deletepruneimages}%

> **deletePruneImages**: () => `Promise`\<[`CommandResponse`](../interfaces/CommandResponse.md)\>

删除虚悬镜像

#### 返回

`Promise`\<[`CommandResponse`](../interfaces/CommandResponse.md)\>

### getImageAddress %{#getimageaddress}%

> **getImageAddress**: (`containerName`) => `Promise`\<`string` \| `null`\>

基于容器名获取镜像地址

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `containerName` | `string` |

#### 返回

`Promise`\<`string` \| `null`\>

### isExistContainer %{#isexistcontainer}%

> **isExistContainer**: (`containerName`) => `Promise`\<`boolean`\>

判断容器是否存在

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `containerName` | `string` |

#### 返回

`Promise`\<`boolean`\>

### isExistDocker %{#isexistdocker}%

> **isExistDocker**: (`args?`) => `Promise`\<`boolean`\>

是否安装docker

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `args?` | `DockerOptions` |

#### 返回

`Promise`\<`boolean`\>

### isExistDockerCompose %{#isexistdockercompose}%

> **isExistDockerCompose**: (`args?`) => `Promise`\<`boolean`\>

是否安装docker-compose

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `args?` | `DockerOptions` |

#### 返回

`Promise`\<`boolean`\>

### isExistImage %{#isexistimage}%

> **isExistImage**: (`imageName`) => `Promise`\<`boolean`\>

判断是否存在镜像

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `imageName` | `string` |

#### 返回

`Promise`\<`boolean`\>

### isExistNetwork %{#isexistnetwork}%

> **isExistNetwork**: (`networkName`) => `Promise`\<`boolean`\>

判断网络是否存在

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `networkName` | `string` |

#### 返回

`Promise`\<`boolean`\>

### listContainer %{#listcontainer}%

> **listContainer**: () => `Promise`\<`void`\>

查询所有容器

#### 返回

`Promise`\<`void`\>

### listContainerNames %{#listcontainernames}%

> **listContainerNames**: () => `Promise`\<`string`[]\>

列出所有正在运行的容器名称

#### 返回

`Promise`\<`string`[]\>

### listContainerStatus %{#listcontainerstatus}%

> **listContainerStatus**: () => `Promise`\<`object`[]\>

列出所有容器名称、状态

#### 返回

`Promise`\<`object`[]\>

### listNetworkNames %{#listnetworknames}%

> **listNetworkNames**: () => `Promise`\<`string`[]\>

列举出所有的网络名称

#### 返回

`Promise`\<`string`[]\>

### listNoRunningContainerNames %{#listnorunningcontainernames}%

> **listNoRunningContainerNames**: () => `Promise`\<`string`[]\>

列出所有未运行的容器名称

#### 返回

`Promise`\<`string`[]\>

### listPruneImages %{#listpruneimages}%

> **listPruneImages**: () => `Promise`\<`void`\>

列出虚线镜像

#### 返回

`Promise`\<`void`\>

### listRunningContainer %{#listrunningcontainer}%

> **listRunningContainer**: () => `Promise`\<`void`\>

查看正在运行的容器

#### 返回

`Promise`\<`void`\>

### listRunningContainerNames %{#listrunningcontainernames}%

> **listRunningContainerNames**: () => `Promise`\<`string`[]\>

列出所有正在运行的容器名称

#### 返回

`Promise`\<`string`[]\>

### pullImage %{#pullimage}%

> **pullImage**: (`imageAddress`) => `Promise`\<`void`\>

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `imageAddress` | `string` |

#### 返回

`Promise`\<`void`\>

### pushImage %{#pushimage}%

> **pushImage**: (`imageName`) => `Promise`\<`void`\>

推送Docker镜像到指定仓库

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `imageName` | `string` |

#### 返回

`Promise`\<`void`\>

### scriptExecutor %{#scriptexecutor}%

> **scriptExecutor**: (`command`) => `Promise`\<`void`\>

docker命令的通用执行器

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `command` | `string` |

#### 返回

`Promise`\<`void`\>

### userLogin %{#userlogin}%

> **userLogin**: (`args`) => `Promise`\<`void`\>

用户登录

#### 参数

| 参数 | 类型 |
| ------ | ------ |
| `args` | `UserLoginDockerOptions` |

#### 返回

`Promise`\<`void`\>
