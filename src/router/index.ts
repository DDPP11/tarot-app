import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/HomeView.vue'),
    meta: {
      title: '塔罗智慧',
      hideHeader: false,
      showBack: false
    }
  },
  {
    path: '/draw',
    name: 'Draw',
    component: () => import('@/views/DrawView.vue'),
    meta: {
      title: '开始占卜',
      hideHeader: false,
      showBack: true
    }
  },
  {
    path: '/spread/:id',
    name: 'Spread',
    component: () => import('@/views/SpreadView.vue'),
    meta: {
      title: '牌阵展示',
      hideHeader: false,
      showBack: true
    }
  },
  {
    path: '/interpret/:readingId',
    name: 'Interpret',
    component: () => import('@/views/InterpretView.vue'),
    meta: {
      title: '牌义解读',
      hideHeader: false,
      showBack: true
    }
  },
  {
    path: '/history',
    name: 'History',
    component: () => import('@/views/HistoryView.vue'),
    meta: {
      title: '历史记录',
      hideHeader: false,
      showBack: true
    }
  },
  {
    path: '/spreads',
    name: 'Spreads',
    component: () => import('@/views/SpreadsView.vue'),
    meta: {
      title: '牌阵介绍',
      hideHeader: false,
      showBack: true
    }
  },
  {
    path: '/settings',
    name: 'Settings',
    component: () => import('@/views/SettingsView.vue'),
    meta: {
      title: '设置',
      hideHeader: false,
      showBack: true
    }
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('@/views/AboutView.vue'),
    meta: {
      title: '关于',
      hideHeader: false,
      showBack: true
    }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFoundView.vue'),
    meta: {
      title: '页面未找到',
      hideHeader: false,
      showBack: true
    }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0, behavior: 'smooth' }
    }
  }
})

// 路由守卫
router.beforeEach((to, from, next) => {
  // 设置页面标题
  document.title = `${to.meta.title || '塔罗智慧'} - Tarot App`

  // 可以在这里添加权限检查、登录验证等

  next()
})

router.afterEach((to, from) => {
  // 页面切换后的处理，比如统计
})

export default router
