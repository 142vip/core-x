module.exports = ({ router, controller }) => {
  router.get('/health', controller.health.index)
}
