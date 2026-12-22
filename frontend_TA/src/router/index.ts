import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import FoundView from '../views/FoundView.vue'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import ReportView from '../views/ReportView.vue'
import DashboardView from '../views/DashboardView.vue'
import LostView from '@/views/LostView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/lost',
    name: 'lost',
    component: LostView
  },
  {
    path: '/found',
    name: 'found',
    component: FoundView
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView,
    meta: { guestOnly: true }
  },
  {
    path: '/register',
    name: 'register',
    component: RegisterView,
    meta: { guestOnly: true }
  },
  {
    path: '/report',
    name: 'report',
    component: ReportView
  },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: DashboardView,
    meta: { requiresAuth: true }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: { name: 'home' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

function isAuthenticated(): boolean {
  return Boolean(
    localStorage.getItem('findit_user') ||
    sessionStorage.getItem('findit_user')
  )
}

router.beforeEach((to) => {
  if (to.name === 'home' && !isAuthenticated()) {
    return {
      name: 'login',
      query: { redirect: to.fullPath }
    }
  }

  if (to.meta.requiresAuth && !isAuthenticated()) {
    return {
      name: 'login',
      query: { redirect: to.fullPath }
    }
  }

  if (to.meta.guestOnly && isAuthenticated()) {
    return { name: 'dashboard' }
  }
})

export default router