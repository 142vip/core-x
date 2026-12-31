import {
  defineVipVuepressConfig,
  getVipHopeTheme,
} from '@142vip/vuepress'

export default defineVipVuepressConfig({
  title: '我的笔记',
  description: '记录开发中的常见问题。',
  theme: getVipHopeTheme({
    navbar: [{ text: '首页', link: '/' }],
    author: '编辑部',
  }, { brand: false }),
})
