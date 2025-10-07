import { createRouter, createWebHistory } from 'vue-router'
import Layout from '@/components/Layout/index.vue'
import type { RouteRecordRaw } from 'vue-router'
import Home from '@/views/Home/index.vue'
const route: RouteRecordRaw[] = [
  // {
  //   path: '/',
  //   redirect: '/login'
  // },
  {
    path: '/',
    redirect: '/home'
  },
  {
    path: '/home',
    component: Home
  },
  {
    path: '/room/:id',
    component: Layout,
    children: [
      {
        path: '',
        component: () => import('@/views/Room/index.vue'),
        name: 'Room',
        meta: { title: '房间', affix: true }
      }
    ]
  },
  {
    path: '/login',
    component: () => import('@/views/Login/index.vue'),
    name: 'Login',
    meta: { title: '登录', affix: true }
  }
]
const router = createRouter({
  history: createWebHistory(import.meta.env.VITE_APP_PUBLIC_PATH),
  routes: route as RouteRecordRaw[],
  scrollBehavior: (to, from, savedPosition) => {
    console.log(to, from)
    return savedPosition ? savedPosition : { top: 0, left: 0 }
  }
})

export default router
