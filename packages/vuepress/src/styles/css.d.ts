/** unbuild 将构建期引用的 CSS 打包成字符串，不需要下游解析工作区路径。 */
declare module '*.css' {
  const css: string
  export default css
}
