<script setup>
import { useCarritoStore } from '../stores/carrito'
const carrito = useCarritoStore()
</script>

<template>
  <router-link to="/carrito" style="text-decoration: none; position: relative; display: inline-block; margin-right: 20px;">
    <span style="font-size: 1.5rem; color: white;">🛒</span>
    
    <span v-if="carrito.totalItems > 0" 
          style="position: absolute; top: -5px; right: -10px; background: red; color: white; border-radius: 50%; padding: 2px 6px; font-size: 0.8rem; font-weight: bold;">
      {{ carrito.totalItems }}
    </span>
  </router-link>
</template>