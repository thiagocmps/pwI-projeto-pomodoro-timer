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
  }
]

export async function getRandomQuote(): Promise<Quote> {
  try {
    const response = await fetch('https://zenquotes.io/api/random')

    if (!response.ok) {
      throw new Error('Erro na API')
    }

    const data = await response.json()
    
    return {
      content: data[0].q,
      author: data[0].a
    }
  } catch (error) {
    // fallback local (NUNCA quebra o app)
    const random =
      fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)]
    return random
  }
}
