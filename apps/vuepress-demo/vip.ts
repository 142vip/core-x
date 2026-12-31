import type { VipVuepressThemeBehaviorOptions } from '@142vip/vuepress'
import { OPEN_SOURCE_ADDRESS } from '@142vip/open-source'

/** 本站显式启用品牌入口。投放内容仅作排版示例，不代表真实合作。 */
export const vipOptions = {
  dock: {
    contact: true,
    columns: true,
    links: [{
      text: '主题源码',
      link: `${OPEN_SOURCE_ADDRESS.HOME_PAGE_GITHUB_VIP}/core-x/tree/next/packages/vuepress`,
      icon: 'lucide:code-xml',
    }],
  },
  business: {
    confirmExternal: true,
    ads: {
      reading: {
        name: '图解计算机网络',
        description: '从一次网页请求读懂分层与封装',
        logo: '/network.svg',
        link: 'https://example.org/network',
      },
    },
    sponsors: [
      { name: '示例工作室', logo: '/network.svg', link: 'https://example.org/', description: '技术图解与排版示例' },
      { name: '示例书店', link: 'https://example.com/', description: '计算机读物与课程示例' },
    ],
  },
} satisfies VipVuepressThemeBehaviorOptions
