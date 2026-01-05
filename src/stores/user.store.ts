import { defineStore } from 'pinia'

const API = 'http://localhost:3000/user'

export const useUserStore = defineStore('user', {
  state: () => ({
    xp: 0,
    level: 1,
    loading: false
  }),

  actions: {
    async fetchUser() {
      this.loading = true
      try {
        const res = await fetch(API)
        if (!res.ok) throw new Error('Erro ao buscar usuário')
        const data = await res.json()
        this.xp = data.xp
        this.level = data.level
      } catch (error) {
        console.error(error)
      } finally {
        this.loading = false
      }
    },

    async updateUser(xp: number, level: number) {
      this.loading = true
      try {
        const res = await fetch(API, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ xp, level })
        })
        if (!res.ok) throw new Error('Erro ao atualizar usuário')
        const data = await res.json()
        this.xp = data.xp
        this.level = data.level
      } catch (error) {
        console.error(error)
      } finally {
        this.loading = false
      }
    },

    async addXp(amount: number) {
      this.xp += amount
      this.level = Math.floor(this.xp / 100) + 1
      await this.updateUser(this.xp, this.level)
    }
  }
})
