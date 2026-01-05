<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { useUserStore } from '@/stores/user.store'
import MotivationalQuote from '@/components/MotivationalQuote.vue'

const user = useUserStore()

// Buscar dados quando o componente montar
onMounted(() => {
  user.fetchUser()
})

const xpProgress = computed(() => (user.xp % 100) / 100 * 100)
</script>

<template>
  <h1>Dashboard</h1>

  <p v-if="user.loading">Carregando...</p>
  <div v-else>
    <p>Nível: {{ user.level }}</p>
    <p>XP: {{ user.xp }}</p>
    <div class="xp-bar">
      <div class="xp-fill" :style="{ width: xpProgress + '%' }"></div>
    </div>
    <p>{{ user.xp % 100 }}/100 XP para o próximo nível</p>
  </div>

  <MotivationalQuote />
</template>

<style scoped>
.xp-bar {
  width: 100%;
  height: 20px;
  background-color: #e0e0e0;
  border-radius: 10px;
  overflow: hidden;
  margin: 10px 0;
}

.xp-fill {
  height: 100%;
  background-color: #4caf50;
  transition: width 0.3s ease;
}
</style>
