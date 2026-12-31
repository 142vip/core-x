import { createServer } from 'node:http'
import process from 'node:process'
import { vipLogger } from '@142vip/utils'
import { createApp } from './app.js'
import { HOST, PORT } from './config.js'

const server = createServer(createApp())

server.listen(PORT, HOST, () => {
  vipLogger.log(`数据源管理控制台已启动：http://${HOST}:${PORT}`)
})

function shutdown(): void {
  server.close(() => {
    process.exit(0)
  })
  // 关闭空闲的长连接，避免 keep-alive 阻塞进程退出
  server.closeAllConnections()
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
