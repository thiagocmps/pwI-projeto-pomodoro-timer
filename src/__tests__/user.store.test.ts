import { describe, it, expect, vi, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useUserStore } from '@/stores/user.store'

global.fetch = vi.fn()

describe('useUserStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  it('fetchUser should set xp and level', async () => {
    const mockUser = { xp: 150, level: 2 }
    ;(global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockUser)
    })

    const store = useUserStore()
    await store.fetchUser()

    expect(store.xp).toBe(150)
    expect(store.level).toBe(2)
  })

  it('addXp should increase xp and level', async () => {
    const store = useUserStore()
    store.xp = 50
    store.level = 1
    ;(global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ xp: 75, level: 1 })
    })

    await store.addXp(25)

    expect(store.xp).toBe(75)
    expect(store.level).toBe(1)
  })
})