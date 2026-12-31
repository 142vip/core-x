const assert = require('node:assert/strict')
const { randomUUID } = require('node:crypto')
const process = require('node:process')
const { test } = require('node:test')
const mock = require('egg-mock')

test('加载默认客户端并通过健康检查', async () => {
  mock.env('unittest')
  mock(process.env, 'EGG_KEYS', randomUUID())
  // 只测应用和插件，避免文件监听与日志轮转的定时器阻塞测试退出。
  const app = mock.app({
    clean: false,
    plugins: {
      development: false,
      watcher: false,
      logrotator: false,
      schedule: false,
    },
  })
  try {
    await app.ready()
    assert.deepEqual(app.axios.getInstanceNames(), ['default'])
    assert.equal(app.axios.getInstance().defaults.timeout, 3000)
    await app.httpRequest().get('/health').expect({ ready: true })
  }
  finally {
    await app.close()
    await mock.restore()
  }
})
