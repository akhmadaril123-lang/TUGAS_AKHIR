import {createRouter, createWebHistory} from 'vue-router'
import HomeView from '../views/HomeView.vue'
import FoundView from '../views/FoundView.vue'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import ReportView from '../views/ReportView.vue'
import DashboardView from '../views/DashboardView.vue'

const routes = [
    {
        path: '/H',
        component : HomeView
    },
    {
        path: '/F',
        component : FoundView
    },
    {
        path: '/L',
        component : LoginView
    },
    {
        path: '/R',
        component : RegisterView
    },
    {
        path: '/Report',
        component : ReportView
    },
    {
        path: '/Dashboard',
        component : DashboardView
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router