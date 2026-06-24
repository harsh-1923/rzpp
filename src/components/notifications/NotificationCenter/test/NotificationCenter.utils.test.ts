import { describe, expect, it } from 'vitest'
import type { Notification, NotificationFilter } from '@/machines/notificationsMachine'
import { EMPTY_MESSAGE, filterNotifications } from '../NotificationCenter.utils'

const notifications: Notification[] = [
  { id: 'n1', title: 'A', body: '', createdAt: '', status: 'unread' },
  { id: 'n2', title: 'B', body: '', createdAt: '', status: 'read' },
  { id: 'n3', title: 'C', body: '', createdAt: '', status: 'archived' },
  { id: 'n4', title: 'D', body: '', createdAt: '', status: 'unread' },
]

describe('filterNotifications', () => {
  it('returns non-archived items for the "all" filter', () => {
    const result = filterNotifications(notifications, 'all')
    expect(result.map((n) => n.id)).toEqual(['n1', 'n2', 'n4'])
  })

  it('returns only unread items for the "unread" filter', () => {
    const result = filterNotifications(notifications, 'unread')
    expect(result.map((n) => n.id)).toEqual(['n1', 'n4'])
  })

  it('returns only archived items for the "archived" filter', () => {
    const result = filterNotifications(notifications, 'archived')
    expect(result.map((n) => n.id)).toEqual(['n3'])
  })

  it('returns an empty array when no items match the filter', () => {
    const readOnly: Notification[] = [
      { id: 'r1', title: 'R', body: '', createdAt: '', status: 'read' },
    ]
    expect(filterNotifications(readOnly, 'unread')).toEqual([])
    expect(filterNotifications(readOnly, 'archived')).toEqual([])
  })

  it('handles an empty notifications array', () => {
    expect(filterNotifications([], 'all')).toEqual([])
    expect(filterNotifications([], 'unread')).toEqual([])
    expect(filterNotifications([], 'archived')).toEqual([])
  })
})

describe('EMPTY_MESSAGE', () => {
  it('has an entry for every filter', () => {
    const filters: NotificationFilter[] = ['all', 'unread', 'archived']
    for (const filter of filters) {
      expect(EMPTY_MESSAGE[filter]).toBeTruthy()
    }
  })
})
