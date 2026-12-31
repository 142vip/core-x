/** 共享 SFC 由 mkdist 编译，实际加载交给站点的 Vue 插件。 */
declare module '*.vue' {
  import type { Component } from 'vue'

  const component: Component
  export default component
}
