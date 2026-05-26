<script setup>
import { ref, computed, onMounted } from 'vue'
import axios from 'axios'
import { useCarritoStore } from '../stores/carrito' // Importamos el carrito

const productos = ref([])
const busqueda = ref('')
const carrito = useCarritoStore() // Activamos el carrito

const productosFiltrados = computed(() => {
  return productos.value.filter(p =>
    p.nombre.toLowerCase().includes(busqueda.value.toLowerCase())
  )
})

// Variables matemáticas para la paginación
const paginaActual = ref(1)
const itemsPorPagina = 10

// Filtramos por búsqueda y luego recortamos por página
const productosPaginados = computed(() => {
  const inicio = (paginaActual.value - 1) * itemsPorPagina
  const fin = inicio + itemsPorPagina
  return productosFiltrados.value.slice(inicio, fin)
})

const totalPaginas = computed(() => {
  return Math.ceil(productosFiltrados.value.length / itemsPorPagina)
})

onMounted(async () => {
  try {
    const res = await axios.get('http://localhost:8000/api/productos')
    // Laravel ahora devuelve un objeto con "data" cuando usas Resources
    productos.value = res.data.data || res.data 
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
      
      <div v-for="producto in productosPaginados" :key="producto.id" style="border: 1px solid #ddd; padding: 15px; border-radius: 8px; width: 250px; background: white; display: flex; flex-direction: column;">
        
        <div style="height: 150px; display: flex; justify-content: center; align-items: center; overflow: hidden; margin-bottom: 15px; border-radius: 4px; background: #f8f9fa;">
          <img 
            v-if="producto.imagen_url"
            :src="producto.imagen_url" 
            :alt="producto.nombre" 
            style="max-width: 100%; max-height: 100%; object-fit: contain;"
            @error="e => { e.target.onerror = null; e.target.style.display = 'none'; e.target.nextElementSibling.style.display = 'block'; }" 
          />
          <span v-if="producto.imagen_url" style="display: none; color: #999;">Imagen no disponible</span>
          
          <span v-else style="color: #999; font-weight: bold;">Sin Imagen</span>
        </div>

        <h3 style="margin-top: 0;">{{ producto.nombre }}</h3>
        <p style="font-size: 1.2rem; font-weight: bold;">${{ producto.precio }}</p>
        <router-link :to="`/catalogo/${producto.id}`" style="display: block; margin-bottom: 15px; color: #007bff; text-decoration: none;">Ver detalles →</router-link>
        
        <button @click="carrito.agregar(producto)" style="width: 100%; padding: 10px; background: #28a745; color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: bold; margin-top: auto;">
          <template v-if="carrito.cantidadDeProducto(producto.id) > 0">
            En carrito ({{ carrito.cantidadDeProducto(producto.id) }})
          </template>
          <template v-else>
            Agregar al carrito
          </template>
        </button>
      </div>
      
      <div v-if="productosFiltrados.length === 0" style="color: gray; font-style: italic;">
        No se encontraron productos con esa búsqueda.
      </div>
    </div>

    <div style="display: flex; justify-content: center; align-items: center; gap: 15px; margin-top: 30px;" v-if="totalPaginas > 1">
      <button :disabled="paginaActual === 1" @click="paginaActual--" style="padding: 8px 15px; cursor: pointer; border-radius: 4px; border: 1px solid #ccc;">Anterior</button>
      <span style="font-weight: bold;">Página {{ paginaActual }} de {{ totalPaginas }}</span>
      <button :disabled="paginaActual === totalPaginas" @click="paginaActual++" style="padding: 8px 15px; cursor: pointer; border-radius: 4px; border: 1px solid #ccc;">Siguiente</button>
    </div>
    
  </div>
</template>