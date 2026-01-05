import { describe, it, expect, vi, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useSubjectsStore } from '@/stores/subjects.store'

global.fetch = vi.fn()

describe('useSubjectsStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  it('fetchSubjects should set subjects', async () => {
    const mockSubjects = [{ id: '1', name: 'Math' }]
    ;(global.fetch as any).mockResolvedValueOnce({
      json: () => Promise.resolve(mockSubjects)
    })

    const store = useSubjectsStore()
    await store.fetchSubjects()

    expect(store.subjects).toEqual(mockSubjects)
  })

  it('addSubject should add subject', async () => {
    const newSubject = { id: '2', name: 'Science' }
    ;(global.fetch as any).mockResolvedValueOnce({
      json: () => Promise.resolve(newSubject)
    })

    const store = useSubjectsStore()
    await store.addSubject('Science')

    expect(store.subjects).toHaveLength(1)
    expect(store.subjects[0]).toEqual(newSubject)
  })

  it('deleteSubject should remove subject', async () => {
    const store = useSubjectsStore()
    store.subjects = [{ id: '1', name: 'Math' }]
    ;(global.fetch as any).mockResolvedValueOnce({})

    await store.deleteSubject('1')

    expect(store.subjects).toEqual([])
  })
})