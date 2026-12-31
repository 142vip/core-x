const { Service } = require('egg')

class HealthService extends Service {
  hasClient() {
    // 只检查进程内的客户端，不向外部服务发探测请求。
    return typeof this.app.axios.getInstance()?.get === 'function'
  }
}

module.exports = HealthService
