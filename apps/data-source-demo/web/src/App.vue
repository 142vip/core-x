<script setup lang="ts">
import type { Component } from 'vue'
import { Connection, DataAnalysis, Document, Expand, FolderOpened, Monitor, Plus } from '@element-plus/icons-vue'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { isPreview } from './preview'

interface MenuItem {
  path: string
  label: string
  icon: Component
}

const paths = new Set(useRouter().getRoutes().map(route => route.path))
const MENU_ITEMS: MenuItem[] = [
  { path: '/list', label: '数据源列表', icon: Monitor },
  { path: '/new', label: '新建数据源', icon: Plus },
  { path: '/test', label: '连接测试', icon: Connection },
  { path: '/query', label: '查询分析', icon: DataAnalysis },
  { path: '/metadata', label: '元信息浏览', icon: FolderOpened },
  { path: '/logs', label: '日志中心', icon: Document },
].filter(item => paths.has(item.path))

const route = useRoute()
const drawerVisible = ref(false)
const isMobile = ref(false)

const activeMenu = computed(() => route.meta.menu as string ?? route.path)

let mediaQuery: MediaQueryList | null = null

function syncMobile(event: MediaQueryListEvent | MediaQueryList): void {
  isMobile.value = event.matches
}

onMounted(() => {
  mediaQuery = window.matchMedia('(max-width: 768px)')
  syncMobile(mediaQuery)
  mediaQuery.addEventListener('change', syncMobile)
})

onBeforeUnmount(() => {
  mediaQuery?.removeEventListener('change', syncMobile)
})

watch(() => route.fullPath, () => {
  drawerVisible.value = false
})
</script>

<template>
  <el-container class="app-shell">
    <el-header class="topbar" height="52px">
      <div class="topbar-left">
        <span v-if="isMobile" class="mobile-trigger" @click="drawerVisible = true">
          <el-icon :size="20">
            <Expand />
          </el-icon>
        </span>
        <span class="brand">数据源管理控制台</span>
      </div>
      <a v-if="isPreview" href="../apps/data-source-demo/" title="查看本地启动步骤">只读示例 · 使用说明</a>
      <div v-else class="user-info">
        <span class="avatar">储</span>
        <span class="user-name">储凡</span>
      </div>
    </el-header>

    <el-container class="body-container">
      <el-aside v-if="!isMobile" class="sidebar" width="180px">
        <el-menu :default-active="activeMenu" router>
          <el-menu-item v-for="item in MENU_ITEMS" :key="item.path" :index="item.path">
            <el-icon>
              <component :is="item.icon" />
            </el-icon>
            <span>{{ item.label }}</span>
          </el-menu-item>
        </el-menu>
      </el-aside>

      <el-drawer
        v-model="drawerVisible"
        direction="ltr"
        size="200px"
        :with-header="false"
        class="nav-drawer"
      >
        <el-menu :default-active="activeMenu" router>
          <el-menu-item v-for="item in MENU_ITEMS" :key="item.path" :index="item.path">
            <el-icon>
              <component :is="item.icon" />
            </el-icon>
            <span>{{ item.label }}</span>
          </el-menu-item>
        </el-menu>
      </el-drawer>

      <el-main class="main">
        <router-view v-slot="{ Component: PageComponent }">
          <component :is="PageComponent" :key="route.fullPath" />
        </router-view>
      </el-main>
    </el-container>
  </el-container>
</template>
