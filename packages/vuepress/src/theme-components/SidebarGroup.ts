/**
 * 分组组件独立入口：供主题别名 `@theme-hope/components/sidebar/SidebarGroup` 指向本文件。
 * 组件实现与 `SidebarLinks` 在同一模块中，避免两个入口相互循环依赖。
 */
export { SidebarGroup as default } from './SidebarLinks'
