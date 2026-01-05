import { describe, it, expect, vi } from 'vitest'
import { getRandomQuote, fallbackQuotes } from '@/api/quotes.service'

global.fetch = vi.fn()

describe('quotes.service', () => {
  it('getRandomQuote should return quote from API', async () => {
    const mockQuote = [{ q: 'Test quote', a: 'Author' }]
    ;(global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockQuote)
    })

    const quote = await getRandomQuote()

    expect(quote.content).toBe('Test quote')
    expect(quote.author).toBe('Author')
  })

  it('getRandomQuote should return fallback on error', async () => {
    ;(global.fetch as any).mockRejectedValueOnce(new Error('API error'))

    const quote = await getRandomQuote()

    expect(fallbackQuotes).toContainEqual(quote)
  })
})