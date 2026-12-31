import path from 'node:path'
import process from 'node:process'

/**
 * 引入代码文件时的路径替换。
 * https://vuejs.press/zh/guide/markdown.html#%E5%AF%BC%E5%85%A5%E4%BB%A3%E7%A0%81%E5%9D%97
 *
 * 例如：引入路径中包含 `@code` 时，替换为当前目录下的 `code` 目录。
 *
 * @param pathArray 路径规则，格式为 `[旧路径, 新路径]`
 * @param cwd 基准目录，默认当前工作目录
 * @returns 路径替换函数
 */
export function handleImportCodePath(
  pathArray: Array<[oldPath: string, newPath: string]>,
  cwd?: string,
) {
  return (str: string): string => {
    for (const [oldPath, newPath] of pathArray) {
      if (str.includes(oldPath)) {
        return str.replace(oldPath, path.resolve(cwd ?? process.cwd(), newPath))
      }
    }
    return str
  }
}
