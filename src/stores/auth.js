import { defineStore } from 'pinia'
import { LocalStorage } from 'quasar'
import { api, addBererToken } from 'src/boot/axios'

export const useAuth = defineStore({
  id: 'auth',

  state: () => ({
    credentials: {
      username: '',
      password: ''
    },
    user: import.meta.env.QUASAR_DEV ? LocalStorage.getItem('user') : null,
    token: import.meta.env.QUASAR_DEV ? LocalStorage.getItem('token') : null,
    loading: false
  }),

  getters: {
    isLogged() {
      return this.user !== null
    }
  },

  actions: {
    async login() {
      try {
        this.loading = true

        const { data } = await api.post(`${this.$id}/login`, this.credentials)

        console.log()

        this.user = data.user
        this.token = data.token

        if (import.meta.env.QUASAR_DEV) {
          LocalStorage.set('user', this.user)
          LocalStorage.set('token', this.token)
        }

        addBererToken(this.token)
      } catch (error) {
        throw error
      } finally {
        this.loading = false
      }
    },
    logout() {
      this.user = null
      this.token = null

      if (import.meta.env.QUASAR_DEV) {
        LocalStorage.remove('username')
        LocalStorage.remove('token')
      }
    }
  }
})
