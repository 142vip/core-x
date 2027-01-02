import type { AxiosResponse } from 'axios'
import { HttpStatus } from '../enum/http-status.enum'

// 兼容跨窗口的 ArrayBuffer 和 Node.js 的 Buffer。直接解码视图，避免读到切片之外的字节。
function isBufferSource(data: unknown): data is ArrayBuffer | ArrayBufferView {
  return ArrayBuffer.isView(data) || Object.prototype.toString.call(data) === '[object ArrayBuffer]'
}

/** 下载接口有时会用 JSON 返回错误信息，保留正常下载的文件内容。 */
export class AxiosResponseTransform {
  /** HTTP 状态是否视为成功（含 304） */
  public isSuccess(status: number): boolean {
    return (status >= HttpStatus.OK && status < HttpStatus.AMBIGUOUS) || status === HttpStatus.NOT_MODIFIED
  }

  public isJson(response: AxiosResponse): boolean {
    const { responseType } = response.config
    return responseType === 'json' || responseType === undefined
  }

  public async transform(response: AxiosResponse): Promise<void> {
    const responseType = response.config?.responseType
    if (responseType !== 'blob' && responseType !== 'arraybuffer')
      return

    const header = Object.keys(response.headers).find(name => name.toLowerCase() === 'content-type')
    if (!header)
      return
    const contentType = response.headers[header]
    const types = Array.isArray(contentType) ? contentType : [contentType]
    if (!types.some(type => /^application\/json(?:\s*;|$)/i.test(String(type).trim())))
      return

    try {
      const data: unknown = response.data
      let text: string
      if (typeof data === 'string') {
        text = data
      }
      else if (responseType === 'blob' && Object.prototype.toString.call(data) === '[object Blob]') {
        text = await (data as Blob).text()
      }
      else if (responseType === 'arraybuffer' && isBufferSource(data)) {
        text = new TextDecoder().decode(data)
      }
      else {
        return
      }
      response.data = JSON.parse(text)
    }
    catch {
      // 响应头与实际内容不一致时，保留原始数据供调用方处理。
    }
  }
}

export const axiosResponse = new AxiosResponseTransform()
