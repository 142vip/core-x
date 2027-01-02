import type { AxiosResponse, ResponseType } from 'axios'
import { Buffer } from 'node:buffer'
import { describe, expect, it } from '@jest/globals'
import { AxiosHeaders } from 'axios'
import { axiosResponse } from '../src/core/axios-response.transform'
import { HttpStatus } from '../src/enum/http-status.enum'

function download(data: unknown, responseType: ResponseType, contentType = 'application/json'): AxiosResponse<unknown> {
  return {
    data,
    status: HttpStatus.OK,
    statusText: 'OK',
    headers: { 'content-type': contentType },
    config: { headers: new AxiosHeaders(), responseType },
  }
}

describe('下载接口返回 JSON', () => {
  const json = '{"message":"文件已过期"}'

  it('只解析 Buffer 视图中的字节，支持大小写混合、带参数的响应头', async () => {
    const data = Buffer.from(`[${json}]`).subarray(1, -1)
    const response = download(data, 'arraybuffer')
    response.headers = { 'Content-Type': 'Application/JSON; charset=utf-8' }

    await axiosResponse.transform(response)
    expect(response.data).toEqual({ message: '文件已过期' })
  })

  it('兼容浏览器的 Blob、ArrayBuffer 和已转为文本的响应', async () => {
    const blob = download(new Blob([json]), 'blob')
    blob.headers = { 'content-type': ['application/json', 'charset=utf-8'] }
    for (const response of [
      blob,
      download(new TextEncoder().encode(json).buffer, 'arraybuffer'),
      download(json, 'blob'),
    ]) {
      await axiosResponse.transform(response)
      expect(response.data).toEqual({ message: '文件已过期' })
    }
  })

  it('非 JSON、解析失败或非下载请求保留原始数据', async () => {
    for (const response of [
      download(Buffer.from(json), 'arraybuffer', 'application/octet-stream'),
      download(new Blob(['{']), 'blob'),
      download(Buffer.from(json), 'text'),
    ]) {
      const original = response.data
      await axiosResponse.transform(response)
      expect(response.data).toBe(original)
    }
  })
})
