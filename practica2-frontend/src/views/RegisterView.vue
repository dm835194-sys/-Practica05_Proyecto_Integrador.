<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()

const form = ref({ name: '', email: '', password: '', password_confirmation: '' })
const errorMsg = ref('')
const cargando = ref(false)

const handleRegister = async () => {
  errorMsg.value = ''
  if(form.value.password !== form.value.password_confirmation) {
     errorMsg.value = 'Las contraseñas no coinciden.'
     return
  }
  cargando.value = true
  try {
    await auth.register(form.value)
    router.push('/admin') // <-- Aquí está el cambio
  } catch (error) {
    errorMsg.value = 'Hubo un error. Verifica que el correo no esté ya registrado.'
  } finally {
    cargando.value = false
  }
}
</script>

<template>
  <div style="max-width: 400px; margin: 50px auto; padding: 20px; border: 1px solid #ccc; border-radius: 8px;">
    <h2 style="text-align: center;">Crear Cuenta</h2>
    <div v-if="errorMsg" style="color: red; margin-bottom: 10px; font-weight: bold;">{{ errorMsg }}</div>
    <form @submit.prevent="handleRegister">
      <div style="margin-bottom: 15px;">
        <label style="display: block; margin-bottom: 5px;">Nombre Completo:</label>
        <input type="text" v-model="form.name" required style="width: 100%; padding: 8px; box-sizing: border-box;" />
      </div>
      <div style="margin-bottom: 15px;">
        <label style="display: block; margin-bottom: 5px;">Correo Electrónico:</label>
        <input type="email" v-model="form.email" required style="width: 100%; padding: 8px; box-sizing: border-box;" />
      </div>
      <div style="margin-bottom: 15px;">
        <label style="display: block; margin-bottom: 5px;">Contraseña:</label>
        <input type="password" v-model="form.password" required minlength="8" style="width: 100%; padding: 8px; box-sizing: border-box;" />
      </div>
      <div style="margin-bottom: 15px;">
        <label style="display: block; margin-bottom: 5px;">Confirmar Contraseña:</label>
        <input type="password" v-model="form.password_confirmation" required style="width: 100%; padding: 8px; box-sizing: border-box;" />
      </div>
      <button type="submit" :disabled="cargando" style="width: 100%; padding: 10px; background: #008CBA; color: white; border: none; cursor: pointer; border-radius: 4px;">
        {{ cargando ? 'Registrando...' : 'Registrar' }}
      </button>
    </form>
  </div>
</template>