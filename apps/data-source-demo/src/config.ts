import { dirname, resolve } from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'

const currentDir = dirname(fileURLToPath(import.meta.url))

/**
 * data-source-demo 根目录（src 源码与 lib 构建产物均位于包根目录下一级）
 */
export const ROOT_DIR = resolve(currentDir, '..')

export const DATA_DIR = resolve(ROOT_DIR, 'data')

/**
 * 元信息本地缓存时长，默认 5 分钟
 */
export const METADATA_CACHE_TTL_MS = Number(process.env.DATA_SOURCE_DEMO_METADATA_TTL_MS ?? 5 * 60 * 1000)

/**
 * 连接测试与示例数据使用的默认配置
 */
export const DEFAULT_HTTP_PROBE_TIMEOUT_MS = 10_000
