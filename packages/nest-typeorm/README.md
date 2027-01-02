# @142vip/nest-typeorm

[![npm version](https://img.shields.io/npm/v/@142vip/nest-typeorm?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/nest-typeorm)

在 NestJS 中连接数据库，并为业务模块注册 TypeORM 实体和仓库。

## 安装

```shell
# npm
npm install @142vip/nest-typeorm @142vip/nest @nestjs/typeorm typeorm pg

# pnpm
pnpm add @142vip/nest-typeorm @142vip/nest @nestjs/typeorm typeorm pg
```

## 快速开始

下面使用 PostgreSQL。先将连接字符串写入环境变量 `DATABASE_URL`，再在根模块注册数据源。

```ts
import process from 'node:process'
import { NestTypeOrmModule } from '@142vip/nest-typeorm'
import { Module } from '@nestjs/common'

@Module({
  imports: [
    NestTypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.DATABASE_URL,
      autoLoadEntities: true,
      synchronize: false,
    }),
  ],
})
export class AppModule {}
```

在业务模块注册已有的 `UserEntity`，再将 `UserModule` 加入根模块的 `imports`。

```ts
import { NestTypeOrmModule } from '@142vip/nest-typeorm'
import { Module } from '@nestjs/common'
import { UserEntity } from './user.entity'

@Module({
  imports: [NestTypeOrmModule.forFeature([UserEntity])],
})
export class UserModule {}
```

## 常用配置

`synchronize: false` 不会自动建表。请在查询前完成数据库迁移。使用异步配置时改用 `forRootAsync`。如果已在 `@142vip/nest-starter` 中配置 `starter.typeorm`，只需在业务模块调用 `forFeature`。

## 参考

- [NestJS TypeORM](https://docs.nestjs.com/techniques/database)
- [TypeORM 文档](https://typeorm.io/)

## 许可证

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
