[API 参考](../../../index.md) / [@142vip/utils](../index.md) / VipDocSite

# 类: VipDocSite

定义于: [packages/utils/src/core/doc-site.ts:14](https://github.com/142vip/core-x/blob/next/packages/utils/src/core/doc-site.ts#L14)

博客站点的工具方法

## 构造函数

### constructor

> **new VipDocSite**(): `VipDocSite`

#### 返回

`VipDocSite`

## 属性

### defaultEnvKey %{#defaultenvkey}%

> `readonly` **defaultEnvKey**: `string` = `'NEED_PROXY'`

定义于: [packages/utils/src/core/doc-site.ts:18](https://github.com/142vip/core-x/blob/next/packages/utils/src/core/doc-site.ts#L18)

默认的环境变量的键

## 方法

### getBase() %{#getbase}%

> **getBase**(`baseName`, `envKey?`): `` `/${string}/` `` \| `"/"`

定义于: [packages/utils/src/core/doc-site.ts:27](https://github.com/142vip/core-x/blob/next/packages/utils/src/core/doc-site.ts#L27)

用于区分base路径，是否nginx代理
- 路径名称
- 默认环境变量 NEED_PROXY

#### 参数

| 参数 | 类型 | 说明 |
| ------ | ------ | ------ |
| `baseName` | `string` | 路径名称 |
| `envKey?` | `string` | 环境变量的键 |

#### 返回

`` `/${string}/` `` \| `"/"`
