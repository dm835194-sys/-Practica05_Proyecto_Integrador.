<script setup>
import { useCarritoStore } from '../stores/carrito'
import { useAuthStore } from '../stores/auth' // 1. Importamos el store de autenticación
import { useRouter } from 'vue-router'
import axios from 'axios'

const carrito = useCarritoStore()
const auth = useAuthStore() // 2. Inicializamos la sesión
const router = useRouter()

const confirmarVaciado = () => {
  if (confirm('¿Estás seguro de que deseas vaciar tu carrito?')) {
    carrito.vaciar()
  }
}

const finalizarCompra = async () => {
  try {
    // 3. Enviamos los items y el Token de seguridad en los headers
    await axios.post('http://localhost:8000/api/pedidos', {
      items: carrito.items
    }, {
      headers: {
        Authorization: `Bearer ${auth.token}` // Aquí va tu pase de entrada para Laravel
      }
    })
    
    alert('¡Compra procesada y guardada en la base de datos correctamente!')
    carrito.vaciar() 
    router.push('/pedido-exitoso') 
  } catch (error) {
    console.error(error)
    if (error.response?.status === 401) {
      alert('Debes iniciar sesión para poder finalizar tu compra.')
      router.push('/login')
    } else {
      alert('Hubo un error al procesar tu compra en el servidor.')
    }
  }
}
</script>

<template>
  <div style="padding: 30px; max-width: 800px; margin: 0 auto;">
    <h2>Tu Carrito de Compras</h2>

    <div v-if="carrito.totalItems === 0" style="text-align: center; padding: 50px; background: white; border-radius: 8px; border: 1px dashed #ccc;">
      <h3 style="color: #666;">Tu carrito está vacío 🛒</h3>
      <router-link to="/catalogo" style="display: inline-block; margin-top: 15px; padding: 10px 20px; background: #007bff; color: white; text-decoration: none; border-radius: 4px;">Ir al catálogo</router-link>
    </div>

    <div v-else>
      <div v-for="item in carrito.items" :key="item.id" style="display: flex; justify-content: space-between; align-items: center; padding: 15px; background: white; margin-bottom: 10px; border-radius: 8px; border: 1px solid #eee; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
        <div style="flex: 2;">
          <h4 style="margin: 0 0 5px 0;">{{ item.nombre }}</h4>
          <p style="margin: 0; color: #666;">Precio unitario: ${{ item.precio }}</p>
        </div>
        
        <div style="display: flex; align-items: center; gap: 10px; flex: 1; justify-content: center;">
          <button @click="carrito.cambiarCantidad(item.id, item.cantidad - 1)" style="padding: 5px 10px; cursor: pointer;">-</button>
          <span style="font-weight: bold;">{{ item.cantidad }}</span>
          <button @click="carrito.cambiarCantidad(item.id, item.cantidad + 1)" style="padding: 5px 10px; cursor: pointer;">+</button>
        </div>

        <div style="flex: 1; text-align: right; font-weight: bold;">
          ${{ item.precio * item.cantidad }}
        </div>

        <button @click="carrito.quitar(item.id)" style="margin-left: 15px; background: #ff4d4d; color: white; border: none; padding: 5px 10px; cursor: pointer; border-radius: 4px;">✕</button>
      </div>

      <div style="margin-top: 30px; text-align: right; padding: 20px; background: #eef; border-radius: 8px;">
        <h3 style="margin: 0;">Total general: ${{ carrito.totalPrecio }}</h3>
      </div>

      <div style="display: flex; justify-content: space-between; margin-top: 20px;">
        <button @click="confirmarVaciado" style="padding: 10px 20px; background: #6c757d; color: white; border: none; border-radius: 4px; cursor: pointer;">Vaciar Carrito</button>
        <button @click="finalizarCompra" style="padding: 10px 20px; background: #28a745; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 1.1rem; font-weight: bold;">Finalizar Compra</button>
      </div>
    </div>
  </div>
</template>