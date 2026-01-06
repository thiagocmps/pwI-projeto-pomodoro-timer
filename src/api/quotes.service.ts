export interface Quote {
  content: string
  author: string
}

const fallbackQuotes: Quote[] = [
  {
    content: 'A disciplina vence a motivação.',
    author: 'Desconhecido'
  },
  {
    content: 'Estudar um pouco todos os dias é melhor do que estudar tudo de uma vez.',
    author: 'FocusQuest'
  },
  {
    content: 'O progresso é feito de pequenas vitórias.',
    author: 'FocusQuest'
  },
  {
    content: 'A persistência é o caminho do êxito.',
    author: 'Charles Chaplin'
  },
  {
    content: 'O sucesso é a soma de pequenos esforços repetidos dia após dia.',
    author: 'Robert Collier'
  },
  {
    content: 'Não espere por oportunidades extraordinárias. Agarre as oportunidades comuns e as torne extraordinárias.',
    author: 'Orison Swett Marden'
  },
  {
    content: 'A única maneira de fazer um excelente trabalho é amar o que você faz.',
    author: 'Steve Jobs'
  },
  {
    content: 'O futuro pertence àqueles que acreditam na beleza de seus sonhos.',
    author: 'Eleanor Roosevelt'
  },
  {
    content: 'Acredite que você pode e você já está no meio do caminho.',
    author: 'Theodore Roosevelt'
  },
  {
    content: 'O fracasso é apenas a oportunidade de recomeçar de novo com mais inteligência.',
    author: 'Henry Ford'
  },
  {
    content: 'A jornada de mil milhas começa com um único passo.',
    author: 'Lao Tzu'
  },
  {
    content: 'Seja a mudança que você deseja ver no mundo.',
    author: 'Mahatma Gandhi'
  }
]

let quotesCache: Quote[] = []

async function fetchQuotesFromAPI(): Promise<Quote[]> {
  try {
    const response = await fetch('https://api.quotable.io/quotes/random?limit=10')

    if (!response.ok) {
      throw new Error('Erro na API')
    }

    const data = await response.json()

    return data.map((item: any) => ({
      content: item.content,
      author: item.author
    }))
  } catch (error) {
    throw error
  }
}

export function resetQuotesCache() {
  quotesCache = []
}

export async function getRandomQuote(): Promise<Quote> {
  try {
    if (quotesCache.length === 0) {
      quotesCache = await fetchQuotesFromAPI()
    }

    const randomIndex = Math.floor(Math.random() * quotesCache.length)
    return quotesCache[randomIndex]
  } catch (error) {
    // fallback local (NUNCA quebra o app)
    const randomIndex = Math.floor(Math.random() * fallbackQuotes.length)
    return fallbackQuotes[randomIndex]
  }
}
