import type { RouteRecordRaw } from 'vue-router'
import { createRouter, createWebHashHistory } from 'vue-router'
import { isPreview } from './preview'

const SourceListView = () => import('./views/SourceListView.vue')
const MetadataBrowserView = () => import('./views/MetadataBrowserView.vue')
const LogCenterView = () => import('./views/LogCenterView.vue')
const SourceDetailView = () => import('./views/SourceDetailView.vue')

// 在构建期排除需要 Node 服务的页面，静态站也不会生成这些页面的脚本。
const serverRoutes: RouteRecordRaw[] = isPreview
  ? []
  : [
      {
        path: '/new',
        name: 'new',
        component: () => import('./views/SourceFormView.vue'),
        meta: { menu: '/new' },
      },
      {
        path: '/test',
        name: 'test',
        component: () => import('./views/ConnectionTestView.vue'),
        meta: { menu: '/test' },
      },
      {
        path: '/query',
        name: 'query',
        component: () => import('./views/QueryAnalysisView.vue'),
        meta: { menu: '/query' },
      },
    ]

const routes: RouteRecordRaw[] = [
  ...serverRoutes,
  {
    path: '/',
    redirect: '/list',
  },
  {
    path: '/list',
    name: 'list',
    component: SourceListView,
    meta: { menu: '/list' },
  },
  {
    path: '/metadata',
    name: 'metadata',
    component: MetadataBrowserView,
    meta: { menu: '/metadata' },
  },
  {
    path: '/logs',
    name: 'logs',
    component: LogCenterView,
    meta: { menu: '/logs' },
  },
  {
    path: '/detail/:id',
    name: 'detail',
    component: SourceDetailView,
    meta: { menu: '/list' },
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/list',
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

export default router
