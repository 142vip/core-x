import { HttpStatus } from '@142vip/utils'

/**
 * 路由层可直接识别的 HTTP 错误
 */
export class HttpError extends Error {
  public readonly statusCode: number

  constructor(message: string, statusCode: number = HttpStatus.BAD_REQUEST) {
    super(message)
    this.name = 'HttpError'
    this.statusCode = statusCode
  }
}
