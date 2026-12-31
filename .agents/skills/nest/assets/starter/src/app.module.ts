import { Module, ValidationPipe } from '@nestjs/common'
import { APP_PIPE } from '@nestjs/core'
import { NotesController } from './notes.controller'
import { NotesService } from './notes.service'

@Module({
  controllers: [NotesController],
  providers: [
    NotesService,
    // 启动器提供响应拦截器，查询参数转换与校验由应用开启。
    { provide: APP_PIPE, useValue: new ValidationPipe({ transform: true, whitelist: true }) },
  ],
})
export class AppModule {}
