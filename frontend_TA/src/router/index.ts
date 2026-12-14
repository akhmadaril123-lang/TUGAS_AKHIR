import {createRouter, createWebHistory} from 'vue-router'
import HomeView from '../views/HomeView.vue'
import FoundView from '../views/FoundView.vue'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import ReportView from '../views/ReportView.vue'
import DashboardView from '../views/DashboardView.vue'

const routes = [
    {
        path: '/',
        component : HomeView
    },
    {
        path: '/',
        component : FoundView
    },
    {
        path: '/',
        component : LoginView
    },
    {
        path: '/',
        component : RegisterView
    },
    {
        path: '/',
        component : ReportView
    },
    {
        path: '/',
        component : DashboardView
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router