import {createRouter, createWebHistory} from 'vue-router'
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
    component: LoginView
  },
  {
    path: '/lost',
    component: LostView
  },
  {
    path: '/found',
    component: FoundView
  },
  {
    path: '/login',
    component: LoginView
  },
  {
    path: '/register',
    component: RegisterView
  },
  {
    path: '/report',
    component: ReportView
  },
  {
    path: '/dashboard',
    component: DashboardView
  }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router