<script setup>
import { useAuthStore } from '../stores/auth'
const auth = useAuthStore()
</script>

<template>
  <div style="display: flex; min-height: 100vh;">
    <aside style="width: 250px; background: #2c3e50; color: white; padding: 20px;">
      <h3>Panel Admin</h3>
      <p>Hola, {{ auth.user?.name }}</p>
      <hr />
      <nav style="display: flex; flex-direction: column; gap: 10px;">
        <router-link to="/admin" style="color: white; text-decoration: none;">Dashboard</router-link>
        <router-link to="/admin/productos" style="color: white; text-decoration: none;">Gestión de Productos</router-link>
        <router-link to="/admin/nuevo" style="color: #4CAF50; font-weight: bold; text-decoration: none;">+ Nuevo Producto</router-link>
      </nav>
    </aside>

    <main style="flex: 1; padding: 30px; background: #f8f9fa;">
      <router-view />
    </main>
  </div>
</template>