const process = require('node:process')

module.exports = {
  starter: {
    port: Number(process.env.PORT ?? 3100),
    enableLogger: false,
    enableSwagger: false,
  },
}
