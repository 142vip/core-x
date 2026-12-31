const { Controller } = require('egg')

class HealthController extends Controller {
  index() {
    this.ctx.body = { ready: this.ctx.service.health.hasClient() }
  }
}

module.exports = HealthController
