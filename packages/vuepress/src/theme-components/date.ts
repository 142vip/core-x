import { h } from 'vue'

// 文章与 Git 日志共用日历日期，避免 CI 与读者所在时区不同造成跨日。
export const dateFormat = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' })

export function renderDate(time: number | Date) {
  const date = dateFormat.format(time)
  return h('time', { datetime: date }, date)
}
