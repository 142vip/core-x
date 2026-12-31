import { resolve } from 'node:path'
import process from 'node:process'
import { ROOT_DIR } from 'data-source-demo'

export const PUBLIC_DIR = resolve(ROOT_DIR, 'dist/web')

export const PORT = Number(process.env.DATA_SOURCE_DEMO_PORT ?? 8080)

export const HOST = process.env.DATA_SOURCE_DEMO_HOST ?? '127.0.0.1'
