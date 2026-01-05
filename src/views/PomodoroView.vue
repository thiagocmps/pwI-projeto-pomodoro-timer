<script setup lang="ts">
import { ref, computed, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { useSubjectsStore } from '@/stores/subjects.store'
import { useUserStore } from '@/stores/user.store'
import MotivationalQuote from '@/components/MotivationalQuote.vue'

const route = useRoute()
const subjectsStore = useSubjectsStore()
const userStore = useUserStore()

const sessionId = route.params.sessionId as string
const session = subjectsStore.sessions.find(s => s.id === sessionId)!

const isFocus = ref(true)
const currentCycle = ref(1)
const timeLeft = ref(session.focusMinutes * 60)
const running = ref(false)

let timer: ReturnType<typeof setInterval> | null = null

const minutes = computed(() =>
  String(Math.floor(timeLeft.value / 60)).padStart(2, '0')
)
const seconds = computed(() =>
  String(timeLeft.value % 60).padStart(2, '0')
)

function start() {
  if (running.value) return
  running.value = true

  timer = setInterval(() => {
    timeLeft.value--

    if (timeLeft.value <= 0) {
      switchPhase()
    }
  }, 1000)
}

function pause() {
  running.value = false
  if (timer !== null) {
    clearInterval(timer)
    timer = null
  }
}

function switchPhase() {
  pause()

  if (isFocus.value) {
    // fim do foco → descanso
    isFocus.value = false
    timeLeft.value = session.breakMinutes * 60
  } else {
    // fim do descanso → próximo ciclo
    isFocus.value = true
    currentCycle.value++

    if (currentCycle.value > session.cycles) {
      finishSession()
      return
    }

    timeLeft.value = session.focusMinutes * 60
  }

  start()
}

function finishSession() {
  pause()
  userStore.addXp(session.cycles * 25)
  alert('Sessão concluída! 🎉')
}

onUnmounted(pause)
</script>

<template>
  <h1>{{ session.name }}</h1>

  <h2>
    {{ isFocus ? 'Foco' : 'Descanso' }} —
    Ciclo {{ currentCycle }} / {{ session.cycles }}
  </h2>

  <div class="timer">
    {{ minutes }}:{{ seconds }}
  </div>

  <div class="controls">
    <button @click="start">Iniciar</button>
    <button @click="pause">Pausar</button>
  </div>

  <MotivationalQuote v-if="!running && currentCycle > session.cycles" />
</template>

<style scoped>
.timer {
  font-size: 3rem;
  margin: 1rem 0;
}

.controls {
  display: flex;
  gap: 1rem;
}
</style>
