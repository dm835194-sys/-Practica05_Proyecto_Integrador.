import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth' // Asegúrate de que la ruta sea correcta

const routes = [
  { path: '/', component: () => import('../views/HomeView.vue') },
  { path: '/catalogo', component: () => import('../views/CatalogoView.vue') },
  { path: '/carrito', name: 'carrito', component: () => import('../views/CartView.vue') }, // <-- Aquí se agregó la nueva ruta
  { path: '/pedido-exitoso', component: () => import('../views/PedidoExitoso.vue') }, // <-- Aquí agregamos tu nueva ruta
  { 
    path: '/catalogo/:id', 
    component: () => import('../views/ProductoDetalle.vue'),
    props: true  // Pasa el :id como prop al componente
  },
  { path: '/login', name: 'login', component: () => import('../views/LoginView.vue') },
  { path: '/register', name: 'register', component: () => import('../views/RegisterView.vue') },
  {
    path: '/admin',
    component: () => import('../layouts/AdminLayout.vue'),
    meta: { requiresAuth: true }, // Protege esta ruta y sus hijas
    children: [
      { path: '', component: () => import('../views/admin/Dashboard.vue') },
      { path: 'productos', component: () => import('../views/admin/Productos.vue') }
    ]
  },
  { 
    path: '/:pathMatch(.*)*', 
    name: 'NotFound',
    component: () => import('../views/NotFound.vue') 
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

// Guard global de navegación
router.beforeEach(async (to) => {
  const auth = useAuthStore()

  // Inicializar usuario si hay token guardado
  if (auth.token && !auth.user) {
    await auth.fetchUser() 
  }

  // Si la ruta requiere auth y no hay sesión, manda al login con redirección
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return { path: '/login', query: { redirect: to.fullPath } }
  }
})

export default router