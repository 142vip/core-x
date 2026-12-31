import { NestAppConfig, NestStarter } from '@142vip/nest-starter'
import { AppModule } from './app.module'
import 'reflect-metadata'

void NestStarter.getInstance().start(AppModule, NestAppConfig)
