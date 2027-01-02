# @142vip/nest

[![npm version](https://img.shields.io/npm/v/@142vip/nest?labelColor=0b3d52&color=1da469&label=version)](https://www.npmjs.com/package/@142vip/nest)

为 NestJS 接口提供分页参数、Swagger 响应说明、请求上下文和异常处理。

## 安装

```shell
# npm
npm install @142vip/nest

# pnpm
pnpm add @142vip/nest
```

## 快速开始

在已有 NestJS 项目中，给用户列表接口添加分页参数和响应说明。

```ts
import { ApiResponsePagination, PaginationDto } from '@142vip/nest'
import { Controller, Get, Query } from '@nestjs/common'
import { ApiProperty } from '@nestjs/swagger'

class UserVo {
  @ApiProperty()
  name!: string
}

@Controller('users')
export class UserController {
  @Get()
  @ApiResponsePagination(UserVo)
  list(@Query() query: PaginationDto) {
    const { pageNum = 1, pageSize = 10 } = query
    return { records: [], pageNum, pageSize, pageCount: 0, total: 0 }
  }
}
```

将 `UserController` 注册到模块的 `controllers` 中。访问 `GET /users` 时，示例返回第 1 页的空列表。`@ApiResponsePagination` 描述文档中的响应格式，不负责查询数据库。

## 常用配置

需要转换查询参数时，在应用中启用 NestJS 的 `ValidationPipe` 和 `transform`。例如，使用 `@Trim()` 去掉首尾空白：

```ts
import { TransformToBoolean, Trim } from '@142vip/nest'

export class QueryDto {
  @Trim()
  keyword!: string

  @TransformToBoolean()
  active?: boolean
}
```

统一响应和异常处理需要注册 `ResponseInterceptor` 与 `GlobalFilter`。使用 `@142vip/nest-starter` 时由启动器注册。

## 参考

- [@142vip/nest-starter](https://www.npmjs.com/package/@142vip/nest-starter)
- [NestJS 文档](https://docs.nestjs.com/)

## 许可证

[MIT](https://opensource.org/license/MIT)

Copyright (c) 2019-present, @142vip 储凡

**仅供学习参考，商业使用请保留作者版权信息，作者不保证也不承担任何软件的使用风险。**
