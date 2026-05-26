<script setup>
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
</script>

<template>
  <div style="max-width: 800px; margin: 40px auto; padding: 20px;">
    <h2>Panel de Control (Dashboard)</h2>
    <p>¡Bienvenido al sistema, <strong>{{ auth.user?.name }}</strong>!</p>
    <p>Tu correo registrado es: {{ auth.user?.email }}</p>
    
    <div style="margin-top: 30px; padding: 15px; background: #e7f3fe; border-left: 6px solid #2196F3;">
      <p style="margin: 0;"><strong>🔐 Estado de Seguridad:</strong> Tienes una sesión activa. Esta ruta está protegida por Laravel Sanctum y el Guard de Vue Router.</p>
    </div>
  </div>
</template>