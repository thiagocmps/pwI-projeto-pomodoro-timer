import { describe, it, expect, vi, beforeEach } from 'vitest'
import { getRandomQuote, fallbackQuotes, resetQuotesCache } from '@/api/quotes.service'

global.fetch = vi.fn()

beforeEach(() => {
  resetQuotesCache()
})

describe('quotes.service', () => {
  it('getRandomQuote should return quote from API', async () => {
    const mockQuotes = [{ content: 'Test quote', author: 'Author' }]
    ;(global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockQuotes)
    })

    const quote = await getRandomQuote()

    expect(quote.content).toBe('Test quote')
    expect(quote.author).toBe('Author')
  })

  it('getRandomQuote should return fallback on error', async () => {
    ;(global.fetch as any).mockRejectedValueOnce(new Error('API error'))

    const quote = await getRandomQuote()

    expect(quote).toHaveProperty('content')
    expect(quote).toHaveProperty('author')
  })
})