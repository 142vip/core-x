import { DEFAULT_PAGE_NUM, DEFAULT_PAGE_SIZE } from '@142vip/nest'
import { ApiProperty } from '@nestjs/swagger'
import { Exclude, Expose, Type } from 'class-transformer'
import { IsInt, Max, Min } from 'class-validator'

// API 要求非法页码报错，而不是把它静默替换成首页。
export class NotesQuery {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  pageNum = DEFAULT_PAGE_NUM

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  pageSize = DEFAULT_PAGE_SIZE
}

@Exclude()
export class NoteVo {
  @Expose()
  @ApiProperty()
  id!: number

  @Expose()
  @ApiProperty()
  title!: string
}
