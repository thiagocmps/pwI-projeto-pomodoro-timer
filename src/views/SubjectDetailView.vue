<script setup lang="ts">
import { useRoute } from 'vue-router'
import { ref, onMounted } from 'vue'
import { useSubjectsStore } from '@/stores/subjects.store'

const route = useRoute()
const store = useSubjectsStore()
const subjectId = route.params.id as string

const name = ref('')
const focus = ref(25)
const breakTime = ref(5)
const cycles = ref(4)

onMounted(() => {
  store.fetchSessions()
})

async function createSession() {
  await store.addSession(subjectId, name.value, focus.value, breakTime.value, cycles.value)
  name.value = ''
}

async function deleteSession(id: string) {
  if (confirm('Tem certeza que deseja deletar esta sessão?')) {
    await store.deleteSession(id)
  }
}
</script>

<template>
  <h1>Sessões</h1>

  <div class="form">
    <input v-model="name" placeholder="Nome da sessão" />

    <label>
      Foco (min)
      <input type="number" v-model.number="focus" min="1" />
    </label>

    <label>
      Descanso (min)
      <input type="number" v-model.number="breakTime" min="1" />
    </label>

    <label>
      Ciclos
      <input type="number" v-model.number="cycles" min="1" />
    </label>

    <button @click="createSession">
      Criar sessão
    </button>
  </div>

  <ul>
    <li
      v-for="s in store.sessions.filter(s => s.subjectId === subjectId)"
      :key="s.id"
    >
      <router-link :to="`/pomodoro/${s.id}`">
        {{ s.name }} —
        {{ s.focusMinutes }}m foco /
        {{ s.breakMinutes }}m pausa /
        {{ s.cycles }} ciclos
      </router-link>
      <button @click="deleteSession(s.id)">❌</button>
    </li>
  </ul>
</template>

<style scoped>
.form {
  display: grid;
  gap: 0.5rem;
  max-width: 300px;
}
</style>
