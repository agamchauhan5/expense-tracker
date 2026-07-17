import LandingPage from '@/views/LandingPage.vue'
import GetStarted from '@/views/GetStarted.vue'
import DashboardPage from '@/views/DashboardPage.vue'
import RegisterPage from '@/views/RegisterPage.vue'
import LoginPage from '@/views/LoginPage.vue'
import ForgotPassword from '@/views/ForgotPassword.vue'
import ResetPassword from '@/views/ResetPassword.vue'

import { useAuthStore } from '@/stores/authStore'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'landingPage',
      component: LandingPage,
    },
    {
      path: '/get-started',
      name: 'getStarted',
      component: GetStarted,
    },
    {
      path: '/dashboard',
      name: 'dashboardPage',
      component: DashboardPage,
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/login',
      component: LoginPage,
    },

    {
      path: '/register',
      name: 'register',
      component: RegisterPage,
    },
    {
      path: '/forgot-password',
      component: ForgotPassword,
    },

    {
      path: '/reset-password',
      component: ResetPassword,
    },
  ],
})
router.beforeEach(async (to) => {
  const auth = useAuthStore()

  if (!auth.initialized) {
    await auth.getUser()
  }

  if (to.meta.requiresAuth && !auth.user) {
    return '/login'
  }
})
export default router
