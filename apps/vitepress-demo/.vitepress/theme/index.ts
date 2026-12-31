import defineVipExtendsTheme from '@142vip/vitepress/theme'
import { h } from 'vue'
import { data as projects } from './data/projects.data'

const version = projects.find(project => project.name === '@142vip/vitepress')?.version

export default defineVipExtendsTheme(undefined, {
  layoutSlots: {
    'home-hero-info-before': () => version ? h('small', { class: 'demo-version' }, `使用手册 · v${version}`) : null,
  },
  homePage: {
    tables: [{ title: '工作区项目', data: projects, searchable: true }],
    showTeam: false,
    showOpenSource: false,
  },
})
