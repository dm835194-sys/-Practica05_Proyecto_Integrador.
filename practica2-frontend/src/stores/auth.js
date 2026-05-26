// src/stores/auth.js
import { defineStore } from 'pinia'
import axios from 'axios'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: localStorage.getItem('token') || null,
  }),
  getters: {
    isAuthenticated: (state) => !!state.token,
  },
  actions: {
    async register(data) {
      const response = await axios.post('http://localhost:8000/api/register', data)
      this.token = response.data.token
      this.user = response.data.user
      localStorage.setItem('token', response.data.token)
    },
    async login(credentials) {
      const response = await axios.post('http://localhost:8000/api/login', credentials)
      this.token = response.data.token
      this.user = response.data.user
      localStorage.setItem('token', response.data.token)
    },
    async logout() {
      try {
        await axios.post('http://localhost:8000/api/logout', {}, {
          headers: { Authorization: `Bearer ${this.token}` }
        })
      } catch (error) {
        console.error("Error al cerrar sesión", error)
      } finally {
        this.token = null
        this.user = null
        localStorage.removeItem('token')
      }
    },
    async fetchUser() {
      try {
        const response = await axios.get('http://localhost:8000/api/me')
        this.user = response.data
      } catch (error) {
        // Si el token ya expiró o es inválido, limpiamos la sesión
        this.token = null
        this.user = null
        localStorage.removeItem('token')
      }
    }
  }
})