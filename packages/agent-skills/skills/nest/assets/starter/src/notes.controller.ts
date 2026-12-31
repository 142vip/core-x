import type { PaginationResponse } from '@142vip/nest'
import { ApiResponsePagination } from '@142vip/nest'
import { Controller, Get, Query } from '@nestjs/common'
import { NotesQuery, NoteVo } from './notes.dto'
import { NotesService } from './notes.service'

@Controller('notes')
export class NotesController {
  constructor(private readonly notes: NotesService) {}

  @Get()
  @ApiResponsePagination(NoteVo)
  list(@Query() query: NotesQuery): PaginationResponse<NoteVo> {
    return this.notes.list(query)
  }
}
