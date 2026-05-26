import { defineStore } from 'pinia'

export const useCarritoStore = defineStore('carrito', {
  state: () => ({
    items: JSON.parse(localStorage.getItem('carrito') || '[]')
  }),

  getters: {
    totalItems: (state) => state.items.reduce((sum, item) => sum + item.cantidad, 0),
    totalPrecio: (state) => state.items.reduce((sum, item) => sum + (item.precio * item.cantidad), 0),
    cantidadDeProducto: (state) => (id) => state.items.find(i => i.id === id)?.cantidad || 0,
  },

  actions: {
    agregar(producto) {
      const itemExistente = this.items.find(i => i.id === producto.id)
      if (itemExistente) {
        itemExistente.cantidad++ 
      } else {
        this.items.push({ ...producto, cantidad: 1 })
      }
      this.guardarEnLocal()
    },

    quitar(id) {
      this.items = this.items.filter(i => i.id !== id)
      this.guardarEnLocal()
    },

    cambiarCantidad(id, cantidad) {
      const item = this.items.find(i => i.id === id)
      if (item) {
        item.cantidad = cantidad
        if (item.cantidad <= 0) {
          this.quitar(id)
        }
      }
      this.guardarEnLocal()
    },

    vaciar() {
      this.items = []
      this.guardarEnLocal()
    },

    guardarEnLocal() {
      localStorage.setItem('carrito', JSON.stringify(this.items))
    }
  }
})