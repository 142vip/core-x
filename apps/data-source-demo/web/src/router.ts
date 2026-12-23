import type { RouteRecordRaw } from 'vue-router'
import { createRouter, createWebHashHistory } from 'vue-router'

const SourceListView = () => import('./views/SourceListView.vue')
const SourceFormView = () => import('./views/SourceFormView.vue')
const ConnectionTestView = () => import('./views/ConnectionTestView.vue')
const QueryAnalysisView = () => import('./views/QueryAnalysisView.vue')
const MetadataBrowserView = () => import('./views/MetadataBrowserView.vue')
const LogCenterView = () => import('./views/LogCenterView.vue')
const SourceDetailView = () => import('./views/SourceDetailView.vue')

const routes: RouteRecordRaw[] = [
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
    path: '/new',
    name: 'new',
    component: SourceFormView,
    meta: { menu: '/new' },
  },
  {
    path: '/test',
    name: 'test',
    component: ConnectionTestView,
    meta: { menu: '/test' },
  },
  {
    path: '/query',
    name: 'query',
    component: QueryAnalysisView,
    meta: { menu: '/query' },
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
