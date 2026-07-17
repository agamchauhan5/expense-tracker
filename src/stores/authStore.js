import { defineStore } from 'pinia'
import { supabase } from '@/lib/supabase'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    initialized: false,
  }),

  actions: {
    async signup(email, password) {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,

        options: {
          emailRedirectTo: 'http://localhost:5173/dashboard',
        },
      })

      if (error) {
        throw error
      }

      return data
    },

    async login(email, password) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) {
        throw error
      }

      this.user = data.user

      return data
    },

    async logout() {
      await supabase.auth.signOut()

      this.user = null
    },

    async resetPassword(email) {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: 'http://localhost:5173/reset-password',
      })

      if (error) {
        throw error
      }
    },

    async updatePassword(password) {
      const { error } = await supabase.auth.updateUser({
        password,
      })

      if (error) {
        throw error
      }
    },

    async getUser() {
      const { data } = await supabase.auth.getUser()

      this.user = data.user
      this.initialized = true
    },
  },
})
