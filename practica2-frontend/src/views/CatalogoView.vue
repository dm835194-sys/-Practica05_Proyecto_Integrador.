<script setup>
import { ref, computed, onMounted } from 'vue'
import axios from 'axios'

const productos = ref([])
const busqueda = ref('') // [cite: 175]

// Filtrado reactivo en tiempo real con computed [cite: 174-180]
const productosFiltrados = computed(() => {
  return productos.value.filter(p =>
    p.nombre.toLowerCase().includes(busqueda.value.toLowerCase())
  )
})

onMounted(async () => {
  try {
    const res = await axios.get('http://localhost:8000/api/productos')
    productos.value = res.data
  } catch (error) {
    console.error('Error al cargar el catálogo:', error)
  }
})
</script>

<template>
  <div style="padding: 30px; max-width: 1000px; margin: 0 auto;">
    <h2>Catálogo de Productos</h2>
    <input v-model="busqueda" placeholder="Buscar producto por nombre..." style="padding: 10px; width: 100%; max-width: 400px; margin-bottom: 30px; border: 1px solid #ccc; border-radius: 4px;" />

    <div style="display: flex; flex-wrap: wrap; gap: 20px;">
      <div v-for="producto in productosFiltrados" :key="producto.id" style="border: 1px solid #ddd; padding: 15px; border-radius: 8px; width: 250px; background: white;">
        <h3 style="margin-top: 0;">{{ producto.nombre }}</h3>
        <p style="font-size: 1.2rem; font-weight: bold;">${{ producto.precio }}</p>
        <router-link :to="`/catalogo/${producto.id}`" style="display: inline-block; margin-top: 10px; color: #007bff; text-decoration: none;">Ver detalles →</router-link>
      </div>
      
      <div v-if="productosFiltrados.length === 0" style="color: gray; font-style: italic;">
        No se encontraron productos con esa búsqueda.
      </div>
    </div>
  </div>
</template>