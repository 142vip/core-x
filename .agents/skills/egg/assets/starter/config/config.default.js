const process = require('node:process')
const { PluginLoader } = require('@142vip/egg')

if (!process.env.EGG_KEYS)
  throw new Error('请通过环境变量设置 EGG_KEYS')

module.exports = {
  keys: process.env.EGG_KEYS,
  axios: {
    loaders: [PluginLoader.APP],
    client: { timeout: 3000 },
  },
}
