<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getRandomQuote, type Quote } from '@/api/quotes.service'

const quote = ref<Quote | null>(null)
const loading = ref(true)
const error = ref(false)

async function loadQuote() {
  try {
    loading.value = true
    error.value = false
    quote.value = await getRandomQuote()
  } catch (err) {
    error.value = true
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadQuote()
})
</script>

<template>
  <div class="quote-card">
    <p v-if="loading">A carregar motivação...</p>

    <p v-else-if="error">
      Não foi possível carregar a frase 😕
    </p>

    <div v-else>
      <blockquote>
        “{{ quote?.content }}”
      </blockquote>
      <span class="author">
        — {{ quote?.author }}
      </span>

      <button @click="loadQuote">
        Nova frase
      </button>
    </div>
  </div>
</template>

<style scoped>
.quote-card {
  padding: 1.5rem;
  margin-top: 32px;
  border-radius: 12px;
  background: var(--card-bg, #2c3e50);
  color: white;
  max-width: 1000%;
}

blockquote {
  font-size: 1.1rem;
  font-style: italic;
}

.author {
  display: block;
  margin-top: 0.5rem;
  opacity: 0.8;
}

button {
  margin-top: 1rem;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  border: none;
  cursor: pointer;
}
</style>
