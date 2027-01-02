/**
 * 保留公开的 fetchJson / fetchText 接口，调用方可继续传入原生 RequestInit。
 */

/** 非 2xx 响应时抛出，携带 status / url / 响应体摘要 */
export class FairyHttpError extends Error {
  readonly status: number
  readonly url: string

  constructor(status: number, url: string, body?: string) {
    // 网关错误页可能包含 IP、脚本和诊断信息，不能把原文交给终端反复渲染。
    const summary = body?.trim().replace(/\s+/g, ' ').slice(0, 200)
    const detail = summary && !summary.startsWith('<') ? `: ${summary}` : ''
    super(`HTTP ${status} ${url}${detail}`)
    this.name = 'FairyHttpError'
    this.status = status
    this.url = url
  }
}

/** 读取失败响应体；网络异常时回落空串，避免掩盖原始 HTTP 错误 */
async function readErrorBody(response: Response): Promise<string> {
  try {
    if (response.headers?.get('content-type')?.includes('text/html')) {
      await response.body?.cancel()
      return ''
    }
    return await response.text()
  }
  catch {
    return ''
  }
}

/** 发起请求并在非 2xx 时抛出 `FairyHttpError` */
async function request(url: string, init?: RequestInit): Promise<Response> {
  const response = await fetch(url, init)
  if (!response.ok) {
    const body = await readErrorBody(response)
    throw new FairyHttpError(response.status, url, body)
  }
  return response
}

/** 请求并解析 JSON（CNPM 同步等 API） */
export async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await request(url, init)
  return await response.json() as T
}

/** 请求并读取纯文本（同步日志等） */
export async function fetchText(url: string, init?: RequestInit): Promise<string> {
  const response = await request(url, init)
  return await response.text()
}
