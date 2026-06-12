import { describe, expect, it } from 'vitest'
import { getNotifications } from '../notificationService'

describe('notificationService', () => {
  it('resolves with notifications', async () => {
    const result = await getNotifications()
    expect(result.length).toBeGreaterThan(0)
    expect(result[0]).toMatchObject({
      id: expect.any(String),
      title: expect.any(String),
      status: expect.any(String),
    })
  })

  it('returns fresh copies so the fixture is not shared/mutated across calls', async () => {
    const first = await getNotifications()
    const second = await getNotifications()
    expect(first[0]).not.toBe(second[0])
    first[0].status = 'archived'
    expect(second[0].status).not.toBe('archived')
  })
})
