import type { PaginationParams, PaginationResponse } from '@142vip/nest'
import type { NoteVo } from './notes.dto'
import { Injectable } from '@nestjs/common'

@Injectable()
export class NotesService {
  private readonly notes = [
    { id: 1, title: '条件请求', draft: false },
    { id: 2, title: '强缓存', draft: false },
  ]

  list({ pageNum, pageSize }: PaginationParams): PaginationResponse<NoteVo> {
    const start = (pageNum - 1) * pageSize
    return {
      pageNum,
      pageSize,
      total: this.notes.length,
      records: this.notes.slice(start, start + pageSize),
    }
  }
}
