# @142vip/typeorm

[![npm version](https://img.shields.io/npm/v/@142vip/typeorm?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/typeorm)

给 TypeORM 实体添加自增主键、创建时间和更新时间。

## 安装

```shell
# npm
npm install @142vip/typeorm typeorm

# pnpm
pnpm add @142vip/typeorm typeorm
```

## 快速开始

在已启用装饰器的 TypeORM 项目中创建 `user.entity.ts`，再把 `User` 加入数据源的 `entities`。

```ts
import { BaseEntityWithDeleted } from '@142vip/typeorm'
import { Column, Entity } from 'typeorm'

@Entity()
export class User extends BaseEntityWithDeleted {
  @Column()
  name!: string
}
```

`BaseEntityWithDeleted` 额外提供默认值为 `false` 的布尔字段 `deleted`。不需要这个字段时，继承 `BaseEntity` 即可。

## 常用配置

`deleted` 只是标记，不会自动过滤查询，也不是 TypeORM 的 `@DeleteDateColumn`。例如，查询未删除的用户时要显式指定条件：

```ts
import type { DataSource } from 'typeorm'
import { User } from './user.entity'

export async function findActiveUsers(dataSource: DataSource) {
  return await dataSource.getRepository(User).findBy({ deleted: false })
}
```

## 参考

- [TypeORM 文档](https://typeorm.io/)
- [@142vip/nest-typeorm](https://www.npmjs.com/package/@142vip/nest-typeorm)

## 许可证

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
