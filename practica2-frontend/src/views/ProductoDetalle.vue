<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

// Recibe el :id de la URL automáticamente 
const props = defineProps(['id']) 
const router = useRouter()
const producto = ref(null)

onMounted(async () => {
  try {
    const res = await axios.get(`http://localhost:8000/api/productos/${props.id}`) // 
    producto.value = res.data
  } catch (error) {
    console.error('Error al cargar el producto:', error)
  }
})
</script>

<template>
  <div style="padding: 30px; max-width: 600px; margin: 0 auto;">
    <button @click="router.back()" style="margin-bottom: 20px; padding: 8px 15px; cursor: pointer; border: 1px solid #ccc; background: #f8f9fa; border-radius: 4px;">← Volver al catálogo</button>

    <div v-if="producto" style="border: 1px solid #ccc; padding: 30px; border-radius: 8px; background: white;">
      <h2 style="margin-top: 0;">{{ producto.nombre }}</h2> <p style="font-size: 1.1rem; line-height: 1.6;"><strong>Descripción:</strong> {{ producto.descripcion }}</p> <p style="font-size: 1.3rem; color: #28a745;"><strong>Precio:</strong> ${{ producto.precio }}</p> <p style="display: inline-block; padding: 5px 10px; background: #e2e3e5; border-radius: 4px;"><strong>Stock disponible:</strong> {{ producto.stock }} unidades</p> </div>
    <div v-else style="text-align: center; padding: 50px;">
      <p>Cargando información del producto...</p>
    </div>
  </div>
</template>