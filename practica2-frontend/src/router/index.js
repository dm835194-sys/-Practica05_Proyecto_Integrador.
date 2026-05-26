// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/dashboard'
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/LoginView.vue')
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('../views/RegisterView.vue')
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: () => import('../views/DashboardView.vue'),
      meta: { requiresAuth: true } // Requisito clave para proteger la ruta
    }
  ]
})

// Guard de navegación actualizado
router.beforeEach((to) => {
  const auth = useAuthStore()

  // Verifica si la ruta requiere autenticación y no hay sesión
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return { name: 'login' } // Redirige directamente con un return
  }
})

export default router