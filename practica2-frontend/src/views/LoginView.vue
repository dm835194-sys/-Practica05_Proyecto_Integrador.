<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()

const form = ref({ email: '', password: '' })
const errorMsg = ref('')
const cargando = ref(false)

const handleLogin = async () => {
  errorMsg.value = ''
  cargando.value = true
  try {
    await auth.login(form.value)
    router.push('/admin') // <-- Aquí está el cambio de /dashboard a /admin
  } catch (error) {
    if (error.response?.status === 401) {
      errorMsg.value = error.response.data.message || 'Credenciales incorrectas.'
    } else {
      errorMsg.value = 'Hubo un error al iniciar sesión.'
    }
  } finally {
    cargando.value = false
  }
}
</script>

<template>
  <div style="max-width: 400px; margin: 50px auto; padding: 20px; border: 1px solid #ccc; border-radius: 8px;">
    <h2 style="text-align: center;">Iniciar Sesión</h2>
    <div v-if="errorMsg" style="color: red; margin-bottom: 10px; font-weight: bold;">{{ errorMsg }}</div>
    <form @submit.prevent="handleLogin">
      <div style="margin-bottom: 15px;">
        <label style="display: block; margin-bottom: 5px;">Correo Electrónico:</label>
        <input type="email" v-model="form.email" required style="width: 100%; padding: 8px; box-sizing: border-box;" />
      </div>
      <div style="margin-bottom: 15px;">
        <label style="display: block; margin-bottom: 5px;">Contraseña:</label>
        <input type="password" v-model="form.password" required style="width: 100%; padding: 8px; box-sizing: border-box;" />
      </div>
      <button type="submit" :disabled="cargando" style="width: 100%; padding: 10px; background: #4CAF50; color: white; border: none; cursor: pointer; border-radius: 4px;">
        {{ cargando ? 'Cargando...' : 'Entrar' }}
      </button>
    </form>
  </div>
</template>