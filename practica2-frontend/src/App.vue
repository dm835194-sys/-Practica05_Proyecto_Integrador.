<script setup>
import { RouterView } from 'vue-router'
import NavBar from './components/NavBar.vue'
</script>

<template>
  <div style="font-family: Arial, sans-serif;">
    <NavBar />
    
    <main>
      <RouterView />
    </main>
  </div>
</template>

<style>
/* Reseteo básico de márgenes del navegador */
body {
  margin: 0;
  padding: 0;
  background-color: #f9f9f9;
}
</style>