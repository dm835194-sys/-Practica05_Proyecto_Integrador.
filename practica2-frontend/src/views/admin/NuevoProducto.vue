<script setup>
import { ref, reactive } from 'vue'
import axios from 'axios'
import { useAuthStore } from '../../stores/auth'

const auth = useAuthStore()

// Estado del formulario [cite: 272]
const form = reactive({ nombre: '', precio: '', descripcion: '', stock: '' })
const imagen = ref(null) // [cite: 273]
const preview = ref(null) // [cite: 274]

// Requerimientos adicionales de la rúbrica
const loading = ref(false) // Para el spinner [cite: 304]
const mensaje = ref({ texto: '', tipo: '' }) // Mensajes de éxito/error [cite: 305]

// Función para mostrar mensajes que se cierran solos [cite: 305]
const mostrarMensaje = (texto, tipo) => {
  mensaje.value = { texto, tipo }
  setTimeout(() => { mensaje.value = { texto: '', tipo: '' } }, 3000)
}

// Genera la vista previa de la imagen al seleccionarla [cite: 275-280]
const onImageChange = (e) => {
  const file = e.target.files[0]
  if (!file) return
  imagen.value = file
  preview.value = URL.createObjectURL(file)
}

const guardar = async () => {
  // 1. Validación en el frontend antes de enviar [cite: 303]
  if (!form.nombre || !form.precio || !form.descripcion || !form.stock) {
    mostrarMensaje('Por favor, completa todos los campos de texto.', 'error')
    return
  }

  loading.value = true // Activamos el estado de carga [cite: 304]

  // 2. Preparamos el FormData con los datos y la imagen [cite: 281-285]
  const fd = new FormData()
  fd.append('nombre', form.nombre)
  fd.append('precio', form.precio)
  fd.append('descripcion', form.descripcion)
  fd.append('stock', form.stock)
  if (imagen.value) fd.append('imagen', imagen.value)

  try {
    // 3. Enviamos la petición con el header multipart y el token [cite: 286-289]
    await axios.post('http://localhost:8000/api/productos', fd, {
      headers: { 
        'Content-Type': 'multipart/form-data',
        Authorization: `Bearer ${auth.token}`
      }
    })
    
    mostrarMensaje('¡Producto guardado exitosamente con su imagen!', 'exito')
    
    // Limpiamos el formulario
    form.nombre = ''; form.precio = ''; form.descripcion = ''; form.stock = '';
    imagen.value = null; preview.value = null;
    document.getElementById('fileInput').value = ''; // Limpia el input de archivo
    
  } catch (error) {
    console.error(error)
    mostrarMensaje('Error al guardar el producto.', 'error')
  } finally {
    loading.value = false // Apagamos el estado de carga [cite: 304]
  }
}
</script>

<template>
  <div style="max-width: 600px; padding: 20px; background: white; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
    <h2>Agregar Nuevo Producto</h2>

    <div v-if="mensaje.texto" :style="{ padding: '10px', marginBottom: '15px', borderRadius: '4px', color: 'white', background: mensaje.tipo === 'error' ? '#ff4d4d' : '#28a745' }">
      {{ mensaje.texto }}
    </div>

    <form @submit.prevent="guardar" style="display: flex; flex-direction: column; gap: 15px;">
      
      <input v-model="form.nombre" placeholder="Nombre del producto" style="padding: 10px; border: 1px solid #ccc; border-radius: 4px;" />
      <textarea v-model="form.descripcion" placeholder="Descripción" rows="3" style="padding: 10px; border: 1px solid #ccc; border-radius: 4px;"></textarea>
      
      <div style="display: flex; gap: 10px;">
        <input v-model="form.precio" type="number" step="0.01" placeholder="Precio ($)" style="padding: 10px; border: 1px solid #ccc; border-radius: 4px; flex: 1;" />
        <input v-model="form.stock" type="number" placeholder="Stock" style="padding: 10px; border: 1px solid #ccc; border-radius: 4px; flex: 1;" />
      </div>

      <div style="border: 1px dashed #ccc; padding: 15px; border-radius: 4px; text-align: center;">
        <label style="display: block; margin-bottom: 10px; font-weight: bold;">Imagen de Portada</label>
        <input type="file" id="fileInput" accept="image/png, image/jpeg, image/webp" @change="onImageChange" />
      </div>

      <div v-if="preview" style="text-align: center; margin-top: 10px;">
        <p style="margin: 0 0 5px 0; font-size: 0.9em; color: #666;">Vista previa:</p>
        <img :src="preview" alt="Preview" style="max-width: 200px; border-radius: 8px; border: 1px solid #ddd;" />
      </div>

      <button type="submit" :disabled="loading" style="padding: 12px; background: #007bff; color: white; border: none; border-radius: 4px; font-weight: bold; cursor: pointer; display: flex; justify-content: center; align-items: center; gap: 10px;">
        <span v-if="loading">⏳ Subiendo datos e imagen...</span>
        <span v-else>💾 Guardar producto</span>
      </button>

    </form>
  </div>
</template>