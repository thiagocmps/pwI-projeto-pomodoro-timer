<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useSubjectsStore } from '@/stores/subjects.store'

const store = useSubjectsStore()
const name = ref('')

onMounted(() => {
  store.fetchSubjects()
  store.fetchSessions()
})

async function deleteSubject(id: string) {
  if (confirm('Tem certeza que deseja deletar esta matéria?')) {
    await store.deleteSubject(id)
  }
}
</script>

<template>
  <h1>Matérias</h1>

  <input v-model="name" placeholder="Nova matéria" />
  <button @click="store.addSubject(name); name = ''">
    Adicionar
  </button>

  <ul>
    <li v-for="s in store.subjects" :key="s.id">
      <router-link :to="`/subjects/${s.id}`">
        {{ s.name }}
      </router-link>
      <button @click="deleteSubject(s.id)">❌</button>
    </li>
  </ul>
</template>
